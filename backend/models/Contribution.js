const mongoose = require('mongoose');

const ContributionSchema = new mongoose.Schema({
  project: {
    type: String,
    required: true,
    trim: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['feature', 'bugfix', 'documentation', 'refactor', 'other'],
    default: 'other'
  },
  prUrl: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['merged', 'open', 'closed'],
    default: 'open'
  },
  linesAdded: {
    type: Number,
    default: 0
  },
  linesDeleted: {
    type: Number,
    default: 0
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Contribution', ContributionSchema);
