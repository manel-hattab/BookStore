const express = require('express');
const router = express.Router();
const c = require('../controllers/orderController');
const { protect, adminOnly, customerOnly } = require('../middlewares/authMiddleware');

router.post('/', protect, customerOnly, c.createOrder);
router.get('/my', protect, customerOnly, c.getMyOrders);
router.get('/', protect, adminOnly, c.getAllOrders);
router.put('/:id/status', protect, adminOnly, c.updateOrderStatus);
router.put('/:id/cancel', protect, customerOnly, c.cancelMyOrder);

module.exports = router;
