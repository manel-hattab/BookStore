const express = require('express');
const router = express.Router();
const c = require('../controllers/orderController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

router.post('/', protect, c.createOrder);
router.get('/my', protect, c.getMyOrders);
router.get('/', protect, adminOnly, c.getAllOrders);
router.put('/:id/status', protect, adminOnly, c.updateOrderStatus);

module.exports = router;