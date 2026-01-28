// src/controllers/claimController.js
const Claim = require('../models/Claim');
const Deal = require('../models/Deal');
const User = require('../models/User');

// Claim a deal for user
const claimDeal = async (req, res) => {
  try {
    const { dealId } = req.body;
    const userId = req.userId;

    if (!dealId) {
      return res.status(400).json({ error: 'Deal ID is required' });
    }

    // Check if deal exists and is active
    const deal = await Deal.findById(dealId);
    if (!deal) {
      return res.status(404).json({ error: 'Deal not found' });
    }

    if (!deal.isActive) {
      return res.status(400).json({ error: 'This deal is no longer active' });
    }

    // Check if deal requires verification
    if (deal.accessLevel === 'verified-only') {
      const user = await User.findById(userId);
      if (!user || !user.isVerified) {
        return res.status(403).json({ 
          error: 'This deal requires account verification',
          requiresVerification: true 
        });
      }
    }

    // Check if user already claimed this deal
    const existingClaim = await Claim.findOne({ userId, dealId });
    if (existingClaim) {
      return res.status(409).json({ error: 'You have already claimed this deal' });
    }

    // Create claim
    const claim = new Claim({
      userId,
      dealId,
      status: 'pending'
    });

    await claim.save();

    // Increment total claims on deal
    await Deal.findByIdAndUpdate(dealId, { $inc: { totalClaims: 1 } });

    res.status(201).json({
      message: 'Deal claimed successfully',
      claim: {
        _id: claim._id,
        status: claim.status,
        claimedAt: claim.claimedAt,
        expiresAt: claim.expiresAt
      }
    });
  } catch (error) {
    console.error('Claim deal error:', error);
    res.status(500).json({ error: 'Failed to claim deal' });
  }
};

// Get user's claimed deals
const getUserClaims = async (req, res) => {
  try {
    const userId = req.userId;
    const { status } = req.query;

    // Build filter
    const filter = { userId };
    if (status) {
      filter.status = status;
    }

    // Fetch claims with deal information
    const claims = await Claim.find(filter)
      .populate('dealId', 'title category partner discount value')
      .sort({ claimedAt: -1 });

    res.json({
      count: claims.length,
      claims
    });
  } catch (error) {
    console.error('Get user claims error:', error);
    res.status(500).json({ error: 'Failed to retrieve claims' });
  }
};

// Get claim by ID
const getClaimById = async (req, res) => {
  try {
    const { claimId } = req.params;
    const userId = req.userId;

    const claim = await Claim.findById(claimId)
      .populate('dealId');

    if (!claim) {
      return res.status(404).json({ error: 'Claim not found' });
    }

    // Ensure user can only access their own claim
    if (claim.userId.toString() !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    res.json(claim);
  } catch (error) {
    console.error('Get claim error:', error);
    res.status(500).json({ error: 'Failed to retrieve claim' });
  }
};

module.exports = {
  claimDeal,
  getUserClaims,
  getClaimById
};
