// models/Document.js  ←  REPLACE your existing file with this
const mongoose = require('mongoose');

const DocumentSchema = new mongoose.Schema({
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:       { type: String, required: true },
  type:       { type: String },   // 'uploaded-image' | 'uploaded-file' | 'photo' | 'voice-note'
  folder:     { type: String },   // 'pathology' | 'xray' | 'prescriptions' | 'reports' | 'insurance' | 'vaccination'

  // ── File data (base64) ──────────────────────────────────────────────────
  fileData:   { type: String },   // base64 string of the actual file
  fileName:   { type: String },   // original file name e.g. "bloodtest.pdf"
  fileType:   { type: String },   // MIME type e.g. "application/pdf"
  fileSize:   { type: Number },   // size in bytes

  // ── fileMeta: icon/badge/colour info for the UI ─────────────────────────
  fileMeta: {
    label: { type: String },      // e.g. "PDF", "JPEG"
    icon:  { type: String },      // icon name used in the UI
    badge: { type: String },      // CSS class e.g. "badge-red"
    color: { type: String },      // hex colour e.g. "#dc2626"
  },

  // ── Voice notes ─────────────────────────────────────────────────────────
  content:    { type: String },   // transcribed text
  doctorName: { type: String },   // label entered by user

  // ── Flags ────────────────────────────────────────────────────────────────
  isXray:     { type: Boolean, default: false },
  date:       { type: String },

}, { timestamps: true });

module.exports = mongoose.model('Document', DocumentSchema);