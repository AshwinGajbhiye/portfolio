const mongoose = require('mongoose');

const AchievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  organization: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  icon: {
    type: String,
    default: ''
  },
  link: {
    type: String,
    trim: true
  },
  category: {
    type: String,
    enum: ['hackathon', 'competition', 'certification', 'award', 'other'],
    default: 'other'
  }
});

module.exports = mongoose.model('Achievement', AchievementSchema);
