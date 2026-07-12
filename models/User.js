const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  patientId: { type: String, required: true, unique: true },
  password:  { type: String, required: true },
  initials:  { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);