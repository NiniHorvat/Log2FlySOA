const mongoose = require('mongoose');

const LicenseSchema = new mongoose.Schema({
  pilotId: { type: String, required: true },
  licenseType: { type: String, required: true },
  validUntil: { type: Date, required: true },
  archived: { type: Boolean, default: false },
});

module.exports = mongoose.model('License', LicenseSchema);
