// src/controllers/dealController.js
const Deal = require('../models/Deal');

// Get all deals with filters
const getAllDeals = async (req, res) => {
  try {
    const { category, accessLevel, search, isActive = true } = req.query;

    // Build filter
    const filter = { isActive: isActive === 'true' };

    if (category) {
      filter.category = category;
    }

    if (accessLevel) {
      filter.accessLevel = accessLevel;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'partner.name': { $regex: search, $options: 'i' } }
      ];
    }

    // Fetch deals
    const deals = await Deal.find(filter)
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      count: deals.length,
      deals
    });
  } catch (error) {
    console.error('Get deals error:', error);
    res.status(500).json({ error: 'Failed to retrieve deals' });
  }
};

// Get single deal by ID
const getDealById = async (req, res) => {
  try {
    const { id } = req.params;

    const deal = await Deal.findById(id);

    if (!deal) {
      return res.status(404).json({ error: 'Deal not found' });
    }

    res.json(deal);
  } catch (error) {
    console.error('Get deal error:', error);
    res.status(500).json({ error: 'Failed to retrieve deal' });
  }
};

module.exports = {
  getAllDeals,
  getDealById
};
