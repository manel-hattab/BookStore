const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    phone: { type: String, match: [/^\d{8}$/, 'Numéro de 8 chiffres requis'] },
    address: { type: String, trim: true },
    image: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);