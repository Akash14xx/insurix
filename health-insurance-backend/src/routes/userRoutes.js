const express = require('express');
const router = express.Router();
const { updateUserProfile, getUserClaims } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.put('/profile', updateUserProfile);
router.get('/claims', getUserClaims);

module.exports = router;