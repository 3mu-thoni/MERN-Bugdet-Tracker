const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Housing', 'Food', 'Transport', 'Utilities', 'Healthcare', 'Entertainment', 'Salary', 'Other']
  },
  limit: {
    type: Number,
    required: true
  },
  month: {
    type: String, // format: "2026-05"
    required: true
  }
}, { timestamps: true });

// One goal per category per month per user
GoalSchema.index({ user: 1, category: 1, month: 1 }, { unique: true });

module.exports = mongoose.model('Goal', GoalSchema);