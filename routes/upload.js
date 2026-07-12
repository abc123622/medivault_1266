const router     = require('express').Router();
const auth       = require('../middleware/auth');
const { cloudinary, upload } = require('../config/cloudinary');
const Document   = require('../models/Document');

// POST /api/upload — accepts a real file (not base64)
router.post('/', auth, upload.single('file'), async (req, res) => {
  try {
    const { folder, isXray, date, name } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ msg: 'No file uploaded' });

    const isImage = file.mimetype.startsWith('image/');

    const doc = await Document.create({
      userId:       req.user.id,
      name:         name || file.originalname,
      type:         isImage ? 'uploaded-image' : 'uploaded-file',
      folder:       folder || 'reports',
      isXray:       isXray === 'true',
      fileUrl:      file.path,           // Cloudinary URL
      publicId:     file.filename,       // needed to delete from Cloudinary later
      fileName:     file.originalname,
      fileType:     file.mimetype,
      fileSize:     file.size,
      date:         date || new Date().toLocaleDateString('en-IN'),
    });

    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// DELETE /api/upload/:id — deletes from both Cloudinary and MongoDB
router.delete('/:id', auth, async (req, res) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, userId: req.user.id });
    if (!doc) return res.status(404).json({ msg: 'Not found' });

    // Delete from Cloudinary
    if (doc.publicId) {
      await cloudinary.uploader.destroy(doc.publicId, { resource_type: 'auto' });
    }

    await doc.deleteOne();
    res.json({ msg: 'Deleted from storage and database' });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;