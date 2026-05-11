const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    trim: true
  },
  amount: {
    type: Number,
    required: [true, 'Please add an amount']
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Please specify income or expense']
  },
  category: {
    type: String,
    enum: ['Housing', 'Food', 'Transport', 'Utilities', 'Healthcare', 'Entertainment', 'Salary', 'Other'],
    default: 'Other'
  },
  date: {
    type: Date,
    default: Date.now
  },
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurringDay: {
    type: Number, // day of month e.g. 1 for 1st of every month
    min: 1,
    max: 31
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);