// src/routes/claims.js
const express = require('express');
const { claimDeal, getUserClaims, getClaimById } = require('../controllers/claimController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/', claimDeal);
router.get('/', getUserClaims);
router.get('/:claimId', getClaimById);

module.exports = router;
