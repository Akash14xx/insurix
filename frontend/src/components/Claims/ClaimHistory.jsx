import React, { useState } from 'react';
import GlassCard from '../UI/GlassCard';
import GlowButton from '../UI/GlowButton';
import { FileText, Download, Eye, CheckCircle, Clock, XCircle, DollarSign, Search, ChevronLeft, ChevronRight, XCircle as XIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const ClaimHistory = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const itemsPerPage = 5;

  const claimsHistory = [
    {
      id: 'CLM001',
      date: '2024-03-15',
      amount: 2500,
      status: 'approved',
      hospital: 'City Hospital',
      diagnosis: 'Emergency Room Visit',
      policyNumber: 'POL-12345',
      approvedAmount: 2500,
      paymentDate: '2024-03-20',
      documents: ['bill.pdf', 'prescription.jpg'],
      notes: 'Claim approved - All documents verified'
    },
    {
      id: 'CLM002',
      date: '2024-03-10',
      amount: 1800,
      status: 'pending',
      hospital: 'Medical Center',
      diagnosis: 'Consultation & Tests',
      policyNumber: 'POL-12345',
      approvedAmount: null,
      paymentDate: null,
      documents: ['invoice.pdf'],
      notes: 'Under review by verification team'
    },
    {
      id: 'CLM003',
      date: '2024-03-05',
      amount: 3200,
      status: 'approved',
      hospital: 'St. Mary\'s Hospital',
      diagnosis: 'Surgical Procedure',
      policyNumber: 'POL-12345',
      approvedAmount: 3200,
      paymentDate: '2024-03-12',
      documents: ['surgery_report.pdf', 'discharge_summary.pdf', 'bill.pdf'],
      notes: 'Claim approved - Full amount covered'
    },
    {
      id: 'CLM004',
      date: '2024-02-28',
      amount: 950,
      status: 'rejected',
      hospital: 'Community Clinic',
      diagnosis: 'Prescription Refill',
      policyNumber: 'POL-12345',
      approvedAmount: null,
      paymentDate: null,
      documents: ['prescription.pdf'],
      notes: 'Rejected: Policy coverage expired'
    },
    {
      id: 'CLM005',
      date: '2024-02-20',
      amount: 4500,
      status: 'approved',
      hospital: 'University Hospital',
      diagnosis: 'MRI Scan',
      policyNumber: 'POL-12345',
      approvedAmount: 4250,
      paymentDate: '2024-02-27',
      documents: ['mri_report.pdf', 'referral.pdf', 'bill.pdf'],
      notes: 'Claim approved - Partial coverage applied'
    },
    {
      id: 'CLM006',
      date: '2024-02-15',
      amount: 1200,
      status: 'pending',
      hospital: 'Wellness Center',
      diagnosis: 'Annual Checkup',
      policyNumber: 'POL-12345',
      approvedAmount: null,
      paymentDate: null,
      documents: ['checkup_report.pdf'],
      notes: 'Awaiting document verification'
    }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return 'text-green-500 bg-green-500/10';
      case 'pending': return 'text-yellow-500 bg-yellow-500/10';
      case 'rejected': return 'text-red-500 bg-red-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
    }
  };

  const filteredClaims = claimsHistory.filter(claim => {
    const matchesFilter = filter === 'all' || claim.status === filter;
    const matchesSearch = searchTerm === '' || 
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.hospital.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalPages = Math.ceil(filteredClaims.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedClaims = filteredClaims.slice(startIndex, startIndex + itemsPerPage);

  const exportToCSV = () => {
    const headers = ['Claim ID', 'Date', 'Hospital', 'Amount', 'Status', 'Approved Amount', 'Payment Date'];
    const csvData = filteredClaims.map(claim => [
      claim.id,
      claim.date,
      claim.hospital,
      claim.amount,
      claim.status,
      claim.approvedAmount || 'N/A',
      claim.paymentDate || 'N/A'
    ]);
    
    const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'claim_history.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Claims exported successfully!');
  };

  const getTotalStats = () => {
    const totalAmount = filteredClaims.reduce((sum, claim) => sum + claim.amount, 0);
    const approvedAmount = filteredClaims
      .filter(claim => claim.status === 'approved')
      .reduce((sum, claim) => sum + (claim.approvedAmount || claim.amount), 0);
    return { totalAmount, approvedAmount };
  };

  const { totalAmount, approvedAmount } = getTotalStats();

  return (
    <div className="relative z-10">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <GlassCard className="p-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Claims</p>
              <p className="text-2xl font-bold text-white">{filteredClaims.length}</p>
            </div>
            <FileText className="w-8 h-8 text-neon/50" />
          </div>
        </GlassCard>
        <GlassCard className="p-4 animate-fade-in-delay-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Total Claimed</p>
              <p className="text-2xl font-bold text-white">${totalAmount.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-neon/50" />
          </div>
        </GlassCard>
        <GlassCard className="p-4 animate-fade-in-delay-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Approved Amount</p>
              <p className="text-2xl font-bold text-green-500">${approvedAmount.toLocaleString()}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500/50" />
          </div>
        </GlassCard>
      </div>

      {/* Filters */}
      <GlassCard className="p-6 mb-6 animate-fade-in">
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'all' ? 'bg-neon/20 border border-neon text-neon' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'approved' ? 'bg-green-500/20 border border-green-500 text-green-500' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'pending' ? 'bg-yellow-500/20 border border-yellow-500 text-yellow-500' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded-lg transition ${filter === 'rejected' ? 'bg-red-500/20 border border-red-500 text-red-500' : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
            >
              Rejected
            </button>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by ID or Hospital..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-neon/50"
              />
            </div>
            <GlowButton variant="outline" size="sm" onClick={exportToCSV}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </GlowButton>
          </div>
        </div>
      </GlassCard>

      {/* Claims Table */}
      <GlassCard className="p-6 animate-fade-in">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 text-gray-400 font-medium">Claim ID</th>
                <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                <th className="text-left py-3 text-gray-400 font-medium">Hospital</th>
                <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                <th className="text-left py-3 text-gray-400 font-medium">Actions</th>
               </tr>
            </thead>
            <tbody>
              {paginatedClaims.map((claim, index) => (
                <tr key={claim.id} className="border-b border-white/5 hover:bg-white/5 transition" style={{ animation: 'fadeIn 0.5s ease-out forwards', animationDelay: `${index * 0.05}s`, opacity: 0 }}>
                  <td className="py-3 font-mono text-sm">{claim.id}</td>
                  <td className="py-3 text-gray-400">{claim.date}</td>
                  <td className="py-3">{claim.hospital}</td>
                  <td className="py-3">${claim.amount.toLocaleString()}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                      {getStatusIcon(claim.status)}
                      {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => setSelectedClaim(claim)}
                      className="p-1 hover:bg-neon/20 rounded transition"
                    >
                      <Eye className="w-5 h-5 text-neon" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg bg-white/5 disabled:opacity-50 hover:bg-white/10 transition"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 rounded-lg transition ${
                  currentPage === i + 1
                    ? 'bg-neon text-white'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg bg-white/5 disabled:opacity-50 hover:bg-white/10 transition"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </GlassCard>

      {/* Claim Details Modal */}
      {selectedClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative max-w-2xl w-full">
            <GlassCard className="p-6 max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold gradient-text">Claim Details</h2>
                <button
                  onClick={() => setSelectedClaim(null)}
                  className="p-1 hover:bg-white/10 rounded-lg transition"
                >
                  <XIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Claim ID</p>
                    <p className="font-mono">{selectedClaim.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedClaim.status)}`}>
                      {getStatusIcon(selectedClaim.status)}
                      {selectedClaim.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Date</p>
                    <p>{selectedClaim.date}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Policy Number</p>
                    <p>{selectedClaim.policyNumber}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Hospital</p>
                    <p>{selectedClaim.hospital}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Diagnosis</p>
                    <p>{selectedClaim.diagnosis}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Claimed Amount</p>
                    <p className="text-xl font-bold">${selectedClaim.amount.toLocaleString()}</p>
                  </div>
                  {selectedClaim.approvedAmount && (
                    <div>
                      <p className="text-gray-400 text-sm">Approved Amount</p>
                      <p className="text-xl font-bold text-green-500">${selectedClaim.approvedAmount.toLocaleString()}</p>
                    </div>
                  )}
                  {selectedClaim.paymentDate && (
                    <div>
                      <p className="text-gray-400 text-sm">Payment Date</p>
                      <p>{selectedClaim.paymentDate}</p>
                    </div>
                  )}
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-2">Documents</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedClaim.documents.map((doc, i) => (
                      <span key={i} className="px-3 py-1 bg-white/5 rounded-lg text-sm flex items-center gap-1">
                        <FileText className="w-3 h-3" />
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-gray-400 text-sm mb-2">Notes</p>
                  <p className="text-sm bg-white/5 p-3 rounded-lg">{selectedClaim.notes}</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClaimHistory;