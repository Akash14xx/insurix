const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getAllClaims,
  getDashboardStats,
  updateClaimStatus,
  deleteUser,
  setupAdmin,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public route for admin setup (run once)
router.post('/setup', setupAdmin);

// All routes below require admin authentication
router.use(protect, admin);

router.get('/users', getAllUsers);
router.get('/claims', getAllClaims);
router.get('/stats', getDashboardStats);
router.put('/claims/:id/status', updateClaimStatus);
router.delete('/users/:id', deleteUser);

module.exports = router;