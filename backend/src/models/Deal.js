// src/models/Deal.js
const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Deal title is required'],
      trim: true,
      index: true
    },
    description: {
      type: String,
      required: [true, 'Deal description is required']
    },
    category: {
      type: String,
      enum: ['cloud-services', 'marketing', 'analytics', 'productivity', 'other'],
      default: 'other',
      index: true
    },
    partner: {
      name: {
        type: String,
        required: true
      },
      logo: {
        type: String,
        default: ''
      },
      website: {
        type: String,
        default: ''
      }
    },
    discount: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    value: {
      type: String,
      default: 'Custom' // e.g., "Up to $5000", "6 months free", etc.
    },
    accessLevel: {
      type: String,
      enum: ['public', 'verified-only'],
      default: 'public',
      index: true
    },
    eligibilityRequirements: {
      type: String,
      default: ''
    },
    terms: {
      type: String,
      default: ''
    },
    claimUrl: {
      type: String,
      required: true
    },
    totalClaims: {
      type: Number,
      default: 0,
      index: true
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Index for common queries
dealSchema.index({ isActive: 1, accessLevel: 1 });
dealSchema.index({ category: 1, isActive: 1 });

module.exports = mongoose.model('Deal', dealSchema);
