const router   = require('express').Router();
const auth     = require('../middleware/auth');
const Reminder = require('../models/Reminder');

// GET all reminders
router.get('/', auth, async (req, res) => {
  try {
    const reminders = await Reminder.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(reminders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// POST add reminder
router.post('/', auth, async (req, res) => {
  try {
    const { text, date } = req.body;
    if (!text || !date)
      return res.status(400).json({ msg: 'Text and date are required' });
    const reminder = await Reminder.create({ text, date, userId: req.user.id });
    res.status(201).json(reminder);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// DELETE reminder
router.delete('/:id', auth, async (req, res) => {
  try {
    await Reminder.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ msg: 'Reminder deleted' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;