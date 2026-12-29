const express = require('express');
const router = express.Router();
const c = require('../controllers/profileController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', protect, c.getMyProfile);
router.put('/', protect, c.updateMyProfile);

module.exports = router;