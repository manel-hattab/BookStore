const Category = require('../models/categoryModel');
const Book = require('../models/bookModel');
const handleError = require('../utils/handleError');

const getAllCategories = async (req, res) => {
  try {
    return res.status(200).json(await Category.find());
  } catch (err) {
    return handleError(res, err);
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body || {};
    const category = await Category.create({ name, description });
    return res.status(201).json(category);
  } catch (err) {
    return handleError(res, err);
  }
};

const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Catégorie introuvable' });

    const { name, description } = req.body || {};
    if (name !== undefined) category.name = name;
    if (description !== undefined) category.description = description;

    return res.status(200).json(await category.save());
  } catch (err) {
    return handleError(res, err);
  }
};

const deleteCategory = async (req, res) => {
  try {
    if (await Book.exists({ category: req.params.id })) {
      return res.status(400).json({ message: 'Cette catégorie contient des livres' });
    }
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: 'Catégorie introuvable' });

    return res.status(200).json({ message: 'Catégorie supprimée' });
  } catch (err) {
    return handleError(res, err);
  }
};

module.exports = { getAllCategories, createCategory, updateCategory, deleteCategory };