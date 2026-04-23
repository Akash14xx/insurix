const express = require('express');
const router = express.Router();
const { 
  submitClaim, 
  uploadDocuments, 
  getMyClaims, 
  getClaimById,
  upload 
} = require('../controllers/claimController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/', submitClaim);
router.get('/myclaims', getMyClaims);
router.get('/:id', getClaimById);
router.post('/:id/documents', upload.array('documents', 5), uploadDocuments);

module.exports = router;