const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const { body, validationResult } = require('express-validator');

// ✅ Validation rules
const signupValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('patientId').trim().notEmpty().isAlphanumeric().withMessage('Patient ID must be letters and numbers only'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginValidation = [
  body('patientId').trim().notEmpty().withMessage('Patient ID required'),
  body('password').notEmpty().withMessage('Password required'),
];

// SIGNUP
router.post('/signup', signupValidation, async (req, res) => {
  try {
    // ✅ validation check INSIDE route
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ msg: errors.array()[0].msg });
    }

    const { name, patientId, password } = req.body;

    const existing = await User.findOne({ patientId });
    if (existing)
      return res.status(400).json({ msg: 'Patient ID already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const initials = name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const user = await User.create({
      name,
      patientId,
      password: hashed,
      initials
    });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        patientId: user.patientId,
        initials: user.initials
      }
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// LOGIN
router.post('/login', loginValidation, async (req, res) => {
  try {
    // ✅ validation check INSIDE route
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ msg: errors.array()[0].msg });
    }

    const { patientId, password } = req.body;

    const user = await User.findOne({ patientId });
    if (!user)
      return res.status(400).json({ msg: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ msg: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        patientId: user.patientId,
        initials: user.initials
      }
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;