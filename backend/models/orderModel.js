const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    books: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Book' }],
    items: {
      type: [
        {
          book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
          quantity: { type: Number, required: true, min: 1 },
          price: { type: Number, required: true, min: 0 }
        }
      ],
      validate: [(items) => items.length > 0, 'La commande est vide']
    },
    totalPrice: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'],
      default: 'en_attente'
    },
    deliveryAddress: { type: String, required: [true, "L'adresse est obligatoire"] }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);