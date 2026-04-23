import React from 'react';
import ClaimStatus from '../components/Claims/ClaimStatus';

const ClaimStatusPage = () => {
  return (
    <div className="relative z-10 min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-4">Track Your Claim</h1>
          <p className="text-gray-400">Enter your claim ID to check the current status</p>
        </div>
        <ClaimStatus />
      </div>
    </div>
  );
};

export default ClaimStatusPage;