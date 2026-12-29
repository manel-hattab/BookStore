const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, adminOnly, customerOnly } = require('../middlewares/authMiddleware');

router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.get('/me', protect, userController.getMe);
router.get('/', protect, adminOnly, userController.getAllUsers);
router.put('/:id/role', protect, adminOnly, userController.updateUserRole);
router.delete('/me', protect, customerOnly, userController.deleteMyAccount);
router.delete('/:id', protect, adminOnly, userController.deleteUser);

module.exports = router;
