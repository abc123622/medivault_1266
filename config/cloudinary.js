const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => ({
    folder:    `medivault/${req.user.id}`,   // each user gets their own folder
    resource_type: 'auto',                   // handles images, PDFs, videos
    public_id: `${Date.now()}-${file.originalname.replace(/\s/g, '_')}`,
    access_mode: 'authenticated',            // files are private, not public
  }),
});

const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } }); // 50MB max

module.exports = { cloudinary, upload };