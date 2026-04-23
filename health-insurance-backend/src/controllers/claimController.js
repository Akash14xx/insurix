const Claim = require('../models/Claim');
const User = require('../models/User');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|pdf/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images and PDF files are allowed'));
    }
  },
});

// @desc    Submit a new claim
// @route   POST /api/claims
// @access  Private
const submitClaim = async (req, res) => {
  try {
    const { policyNumber, hospitalName, treatmentDate, diagnosis, claimAmount, description } = req.body;
    
    const claim = await Claim.create({
      user: req.user._id,
      policyNumber,
      hospitalName,
      treatmentDate,
      diagnosis,
      claimAmount,
      description,
      status: 'submitted',
    });
    
    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload documents for a claim
// @route   POST /api/claims/:id/documents
// @access  Private
const uploadDocuments = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);
    
    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }
    
    if (claim.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    const documents = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
    }));
    
    claim.documents.push(...documents);
    await claim.save();
    
    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all claims for logged in user
// @route   GET /api/claims/myclaims
// @access  Private
const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single claim by ID
// @route   GET /api/claims/:id
// @access  Private
const getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id).populate('user', 'name email');
    
    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }
    
    if (claim.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }
    
    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitClaim, uploadDocuments, getMyClaims, getClaimById, upload };