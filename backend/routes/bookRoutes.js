const express = require('express');
const router = express.Router();
const c = require('../controllers/bookController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.get('/', c.getAllBooks);
router.get('/:id', c.getBookById);
router.post('/', protect, adminOnly, c.createBook);
router.put('/:id', protect, adminOnly, c.updateBook);
router.delete('/:id', protect, adminOnly, c.deleteBook);

module.exports = router;