const router   = require('express').Router();
const auth     = require('../middleware/auth');
const Document = require('../models/Document');

// GET all documents (optionally filter by folder)
router.get('/', auth, async (req, res) => {
  try {
    const filter = { userId: req.user.id };
    if (req.query.folder) filter.folder = req.query.folder;
    const docs = await Document.find(filter).sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// POST save a new document
router.post('/', auth, async (req, res) => {
  try {
    const doc = await Document.create({ ...req.body, userId: req.user.id });
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// DELETE a document
router.delete('/:id', auth, async (req, res) => {
  try {
    const doc = await Document.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    if (!doc) return res.status(404).json({ msg: 'Document not found' });
    res.json({ msg: 'Document deleted successfully' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;