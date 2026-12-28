const Book = require('../models/bookModel');
const Category = require('../models/categoryModel');
const Order = require('../models/orderModel');
const handleError = require('../utils/handleError');

const fields = ['title', 'author', 'description', 'price', 'stock', 'image', 'category'];

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find().populate('category', 'name');
    return res.status(200).json(books);
  } catch (err) {
    return handleError(res, err);
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('category', 'name');
    if (!book) return res.status(404).json({ message: 'Livre introuvable' });
    return res.status(200).json(book);
  } catch (err) {
    return handleError(res, err);
  }
};

// Sert à la création et à la modification
const saveBook = async (req, res, book, status) => {
  const body = req.body || {};
  fields.forEach((field) => {
    if (body[field] !== undefined) book[field] = body[field];
  });

  if (book.category && !(await Category.exists({ _id: book.category }))) {
    return res.status(400).json({ message: 'Catégorie inexistante' });
  }

  await book.save();
  await book.populate('category', 'name');
  return res.status(status).json(book);
};

const createBook = async (req, res) => {
  try {
    return await saveBook(req, res, new Book(), 201);
  } catch (err) {
    return handleError(res, err);
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livre introuvable' });
    return await saveBook(req, res, book, 200);
  } catch (err) {
    return handleError(res, err);
  }
};

const deleteBook = async (req, res) => {
  try {
    if (await Order.exists({ 'items.book': req.params.id })) {
      return res.status(400).json({ message: 'Ce livre figure dans des commandes' });
    }
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Livre introuvable' });

    return res.status(200).json({ message: 'Livre supprimé' });
  } catch (err) {
    return handleError(res, err);
  }
};

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };