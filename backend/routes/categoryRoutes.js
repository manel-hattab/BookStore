const express = require('express');
const router = express.Router();
const c = require('../controllers/categoryController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', c.getAllCategories);
router.post('/', protect, adminOnly, c.createCategory);
router.put('/:id', protect, adminOnly, c.updateCategory);
router.delete('/:id', protect, adminOnly, c.deleteCategory);

module.exports = router;