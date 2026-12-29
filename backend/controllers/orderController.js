const Order = require('../models/orderModel');
const Book = require('../models/bookModel');
const handleError = require('../utils/handleError');

const badRequest = (message) => Object.assign(new Error(message), { status: 400 });

const restoreStock = (items) =>
  Promise.all(items.map((i) =>
    Book.updateOne({ _id: i.book }, { $inc: { stock: i.quantity } })));

const createOrder = async (req, res) => {
  const reserved = []; // livres dont le stock est déjà diminué
  try {
    const { items, deliveryAddress } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) throw badRequest('La commande est vide');

    for (const item of items) {
      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) throw badRequest('Quantité invalide');

      // Diminue le stock seulement s'il est suffisant
      const book = await Book.findOneAndUpdate(
        { _id: item.book, stock: { $gte: quantity } },
        { $inc: { stock: -quantity } }
      );
      if (!book) throw badRequest('Livre introuvable ou stock insuffisant');

      reserved.push({ book: book._id, quantity, price: book.price });
    }

    const totalPrice = reserved.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const order = await Order.create({
      books: reserved.map((i) => i.book),
      user: req.user._id, items: reserved, totalPrice, deliveryAddress
    });
    return res.status(201).json(order);
  } catch (err) {
    await restoreStock(reserved); // annule les réservations
    return handleError(res, err);
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('books', 'title author')
      .populate('items.book', 'title author');
    return res.status(200).json(orders);
  } catch (err) {
    return handleError(res, err);
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('books', 'title author')
      .populate('items.book', 'title author');
    return res.status(200).json(orders);
  } catch (err) {
    return handleError(res, err);
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Commande introuvable' });
    if (order.status === 'annulee') throw badRequest('Commande déjà annulée');

    order.status = req.body?.status;
    await order.validate();
    await order.save();
    if (order.status === 'annulee') await restoreStock(order.items);

    return res.status(200).json(order);
  } catch (err) {
    return handleError(res, err);
  }
};
const cancelMyOrder = async (req, res) => {
  try {
    // Modifie seulement si la commande est à moi ET encore en attente
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id, status: 'en_attente' },
      { status: 'annulee' }
    );
    if (!order) throw badRequest('Cette commande ne peut plus être annulée');

    await restoreStock(order.items);
    return res.status(200).json({ message: 'Commande annulée' });
  } catch (err) {
    return handleError(res, err);
  }
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus, cancelMyOrder };