import React, { useState } from 'react';
import GlassCard from '../UI/GlassCard';
import GlowButton from '../UI/GlowButton';
import InputField from '../UI/InputField';
import { Search, CheckCircle, Clock, XCircle, FileText, DollarSign, AlertCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const ClaimStatus = () => {
  const [claimId, setClaimId] = useState('');
  const [claim, setClaim] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const statusConfig = {
    submitted: {
      icon: <Clock className="w-8 h-8 text-yellow-500" />,
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10',
      steps: [
        { name: 'Claim Submitted', completed: true, time: '2024-03-15 10:30 AM' },
        { name: 'Document Verification', completed: false, time: 'Pending' },
        { name: 'Policy Validation', completed: false, time: 'Pending' },
        { name: 'Final Approval', completed: false, time: 'Pending' },
      ]
    },
    under_review: {
      icon: <RefreshCw className="w-8 h-8 text-blue-500 animate-spin" />,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      steps: [
        { name: 'Claim Submitted', completed: true, time: '2024-03-15 10:30 AM' },
        { name: 'Document Verification', completed: true, time: '2024-03-15 02:15 PM' },
        { name: 'Policy Validation', completed: true, time: '2024-03-16 09:45 AM' },
        { name: 'Final Approval', completed: false, time: 'In Progress' },
      ]
    },
    approved: {
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      color: 'text-green-500',
      bg: 'bg-green-500/10',
      steps: [
        { name: 'Claim Submitted', completed: true, time: '2024-03-15 10:30 AM' },
        { name: 'Document Verification', completed: true, time: '2024-03-15 02:15 PM' },
        { name: 'Policy Validation', completed: true, time: '2024-03-16 09:45 AM' },
        { name: 'Final Approval', completed: true, time: '2024-03-17 11:20 AM' },
      ]
    },
    rejected: {
      icon: <XCircle className="w-8 h-8 text-red-500" />,
      color: 'text-red-500',
      bg: 'bg-red-500/10',
      steps: [
        { name: 'Claim Submitted', completed: true, time: '2024-03-15 10:30 AM' },
        { name: 'Document Verification', completed: true, time: '2024-03-15 02:15 PM' },
        { name: 'Policy Validation', completed: false, time: 'Failed - Policy Expired' },
        { name: 'Final Approval', completed: false, time: 'Rejected' },
      ]
    }
  };

  const mockClaims = {
    'CLM001': {
      id: 'CLM001',
      status: 'approved',
      amount: 2500,
      hospital: 'City Hospital',
      date: '2024-03-15',
      policyNumber: 'POL-12345',
      diagnosis: 'Emergency Room Visit',
      approvedAmount: 2500,
      paymentDate: '2024-03-20',
      reason: null
    },
    'CLM002': {
      id: 'CLM002',
      status: 'under_review',
      amount: 1800,
      hospital: 'Medical Center',
      date: '2024-03-10',
      policyNumber: 'POL-12345',
      diagnosis: 'Consultation & Tests',
      approvedAmount: null,
      paymentDate: null,
      reason: null
    },
    'CLM003': {
      id: 'CLM003',
      status: 'rejected',
      amount: 950,
      hospital: 'Community Clinic',
      date: '2024-02-28',
      policyNumber: 'POL-12345',
      diagnosis: 'Prescription Refill',
      approvedAmount: null,
      paymentDate: null,
      reason: 'Policy coverage expired at time of service'
    },
    'CLM004': {
      id: 'CLM004',
      status: 'submitted',
      amount: 3200,
      hospital: 'St. Mary\'s Hospital',
      date: '2024-03-16',
      policyNumber: 'POL-12345',
      diagnosis: 'Surgical Procedure',
      approvedAmount: null,
      paymentDate: null,
      reason: null
    }
  };

  const handleSearch = () => {
    if (!claimId.trim()) {
      toast.error('Please enter a claim ID');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      const foundClaim = mockClaims[claimId.toUpperCase()];
      if (foundClaim) {
        setClaim(foundClaim);
        toast.success('Claim found!');
      } else {
        setClaim(null);
        toast.error('Claim not found. Please check the claim ID.');
      }
      setSearched(true);
      setLoading(false);
    }, 1000);
  };

  const getStatusDisplay = (status) => {
    const config = statusConfig[status] || statusConfig.submitted;
    return config;
  };

  return (
    <div className="relative z-10">
      {/* Search Section */}
      <GlassCard className="p-6 mb-6 animate-fade-in">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          <Search className="text-neon" />
          Track Your Claim
        </h2>
        <div className="flex gap-4">
          <div className="flex-1">
            <InputField
              label="Claim ID"
              name="claimId"
              value={claimId}
              onChange={(e) => setClaimId(e.target.value)}
              placeholder="Enter your claim ID (e.g., CLM001)"
              icon={<FileText className="w-4 h-4" />}
            />
          </div>
          <div className="flex items-end">
            <GlowButton onClick={handleSearch} disabled={loading}>
              {loading ? 'Searching...' : 'Track Claim'}
            </GlowButton>
          </div>
        </div>
      </GlassCard>

      {/* Claim Details */}
      {searched && claim && (
        <div className="animate-fade-in">
          {/* Status Header */}
          <GlassCard className="p-6 mb-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-full ${getStatusDisplay(claim.status).bg}`}>
                  {getStatusDisplay(claim.status).icon}
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Claim ID</p>
                  <p className="text-2xl font-bold">{claim.id}</p>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div>
                  <p className="text-gray-400 text-sm">Status</p>
                  <p className={`text-xl font-semibold ${getStatusDisplay(claim.status).color}`}>
                    {claim.status.toUpperCase().replace('_', ' ')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Claim Amount</p>
                <p className="text-2xl font-bold text-white">${claim.amount.toLocaleString()}</p>
              </div>
            </div>
          </GlassCard>

          {/* Claim Information */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <GlassCard className="p-6 animate-fade-in-left">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FileText className="text-neon" />
                Claim Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Policy Number</span>
                  <span>{claim.policyNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Hospital</span>
                  <span>{claim.hospital}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Treatment Date</span>
                  <span>{claim.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Diagnosis</span>
                  <span>{claim.diagnosis}</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6 animate-fade-in-right">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <DollarSign className="text-neon" />
                Payment Information
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Claimed Amount</span>
                  <span>${claim.amount.toLocaleString()}</span>
                </div>
                {claim.approvedAmount && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Approved Amount</span>
                    <span className="text-green-500">${claim.approvedAmount.toLocaleString()}</span>
                  </div>
                )}
                {claim.paymentDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Payment Date</span>
                    <span>{claim.paymentDate}</span>
                  </div>
                )}
                {claim.reason && (
                  <div className="mt-4 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                      <div>
                        <p className="text-red-500 text-sm font-semibold">Rejection Reason</p>
                        <p className="text-sm text-gray-300">{claim.reason}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Progress Steps */}
          <GlassCard className="p-6 animate-fade-in">
            <h3 className="text-lg font-semibold mb-6">Claim Progress</h3>
            <div className="space-y-4">
              {getStatusDisplay(claim.status).steps.map((step, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="relative">
                    {step.completed ? (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    ) : (
                      <Clock className="w-6 h-6 text-gray-500" />
                    )}
                    {index < getStatusDisplay(claim.status).steps.length - 1 && (
                      <div className={`absolute top-6 left-2.5 w-px h-12 ${step.completed ? 'bg-green-500' : 'bg-gray-600'}`} />
                    )}
                  </div>
                  <div className="flex-1 pb-6">
                    <p className={`font-semibold ${step.completed ? 'text-white' : 'text-gray-500'}`}>
                      {step.name}
                    </p>
                    <p className="text-sm text-gray-400">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {searched && !claim && (
        <GlassCard className="p-12 text-center animate-fade-in">
          <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Claim Not Found</h3>
          <p className="text-gray-400">No claim found with ID: {claimId}</p>
          <p className="text-gray-500 text-sm mt-2">Please check the claim ID and try again</p>
        </GlassCard>
      )}
    </div>
  );
};

export default ClaimStatus;