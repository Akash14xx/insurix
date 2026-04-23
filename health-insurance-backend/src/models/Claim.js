const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    claimId: {
      type: String,
      unique: true,
      required: true,
    },
    policyNumber: {
      type: String,
      required: [true, 'Please add policy number'],
    },
    hospitalName: {
      type: String,
      required: [true, 'Please add hospital name'],
    },
    treatmentDate: {
      type: Date,
      required: true,
    },
    diagnosis: {
      type: String,
      required: true,
    },
    claimAmount: {
      type: Number,
      required: true,
    },
    approvedAmount: {
      type: Number,
      default: null,
    },
    description: {
      type: String,
      default: '',
    },
    documents: [
      {
        filename: String,
        originalName: String,
        path: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    status: {
      type: String,
      enum: ['pending', 'under_review', 'approved', 'rejected', 'submitted'],
      default: 'pending',
    },
    riskScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
    riskLevel: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'low',
    },
    rejectionReason: {
      type: String,
      default: null,
    },
    paymentDate: {
      type: Date,
      default: null,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Generate unique claim ID before saving
claimSchema.pre('save', async function (next) {
  if (!this.claimId) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const count = await mongoose.model('Claim').countDocuments();
    this.claimId = `CLM${year}${month}${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Claim', claimSchema);