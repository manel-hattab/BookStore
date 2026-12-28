const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    author: { type: String, required: [true, "L'auteur est obligatoire"], trim: true },
    description: { type: String },
    price: { type: Number, required: [true, 'Le prix est obligatoire'], min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    image: { type: String },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);