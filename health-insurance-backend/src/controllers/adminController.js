const User = require('../models/User');
const Claim = require('../models/Claim');

// @desc    Get all users (admin only)
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all claims (admin only)
// @route   GET /api/admin/claims
// @access  Private/Admin
const getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard stats (admin only)
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalClaims = await Claim.countDocuments();
    const pendingClaims = await Claim.countDocuments({ status: 'pending' });
    const approvedClaims = await Claim.countDocuments({ status: 'approved' });
    const rejectedClaims = await Claim.countDocuments({ status: 'rejected' });
    
    const totalClaimAmount = await Claim.aggregate([
      { $group: { _id: null, total: { $sum: '$claimAmount' } } }
    ]);
    
    const recentClaims = await Claim.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(10);
    
    res.json({
      totalUsers,
      totalClaims,
      pendingClaims,
      approvedClaims,
      rejectedClaims,
      totalClaimAmount: totalClaimAmount[0]?.total || 0,
      recentClaims,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update claim status (admin only)
// @route   PUT /api/admin/claims/:id/status
// @access  Private/Admin
const updateClaimStatus = async (req, res) => {
  try {
    const { status, approvedAmount, rejectionReason } = req.body;
    const claim = await Claim.findById(req.params.id);
    
    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }
    
    claim.status = status;
    claim.reviewedBy = req.user._id;
    claim.reviewedAt = Date.now();
    
    if (status === 'approved' && approvedAmount) {
      claim.approvedAmount = approvedAmount;
      claim.paymentDate = Date.now();
    }
    
    if (status === 'rejected' && rejectionReason) {
      claim.rejectionReason = rejectionReason;
    }
    
    await claim.save();
    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user (admin only)
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create admin user (for setup)
// @route   POST /api/admin/setup
// @access  Public (run once)
const setupAdmin = async (req, res) => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    
    if (adminExists) {
      return res.json({ message: 'Admin already exists' });
    }
    
    const admin = await User.create({
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@healthclaim.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      phone: '9999999999',
      role: 'admin',
    });
    
    res.json({ message: 'Admin created successfully', admin: { email: admin.email } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllUsers,
  getAllClaims,
  getDashboardStats,
  updateClaimStatus,
  deleteUser,
  setupAdmin,
};