const express = require('express');
const router = express.Router();
const Contribution = require('../models/Contribution');

// Get all contributions
router.get('/', async (req, res) => {
  try {
    const contributions = await Contribution.find().sort({ date: -1 });
    res.json(contributions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get contributions by project
router.get('/project/:project', async (req, res) => {
  try {
    const contributions = await Contribution.find({ 
      project: req.params.project 
    }).sort({ date: -1 });
    res.json(contributions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get contribution by ID
router.get('/:id', async (req, res) => {
  try {
    const contribution = await Contribution.findById(req.params.id);
    if (!contribution) {
      return res.status(404).json({ message: 'Contribution not found' });
    }
    res.json(contribution);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new contribution
router.post('/', async (req, res) => {
  const contribution = new Contribution(req.body);
  try {
    const newContribution = await contribution.save();
    res.status(201).json(newContribution);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update contribution
router.patch('/:id', async (req, res) => {
  try {
    const contribution = await Contribution.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(contribution);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete contribution
router.delete('/:id', async (req, res) => {
  try {
    await Contribution.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contribution deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
