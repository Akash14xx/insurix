import React from 'react';
import ClaimHistory from '../components/Claims/ClaimHistory';

const ClaimHistoryPage = () => {
  return (
    <div className="relative z-10 min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">Claim History</h1>
          <p className="text-gray-400">View and manage all your past insurance claims</p>
        </div>
        <ClaimHistory />
      </div>
    </div>
  );
};

export default ClaimHistoryPage;