import React, { useState } from 'react';
import GlassCard from '../components/UI/GlassCard';
import GlowButton from '../components/UI/GlowButton';
import { Users, FileCheck, AlertTriangle, TrendingUp, Filter, Download, Eye, CheckCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const AdminPanel = () => {
  const [claims, setClaims] = useState([
    { id: 'CLM001', user: 'John Doe', date: '2024-03-15', amount: 2500, status: 'pending', risk: 'low', hospital: 'City Hospital' },
    { id: 'CLM002', user: 'Jane Smith', date: '2024-03-14', amount: 18000, status: 'pending', risk: 'high', hospital: 'Medical Center' },
    { id: 'CLM003', user: 'Bob Johnson', date: '2024-03-13', amount: 3200, status: 'pending', risk: 'medium', hospital: 'St. Mary\'s Hospital' },
    { id: 'CLM004', user: 'Alice Brown', date: '2024-03-12', amount: 4500, status: 'pending', risk: 'low', hospital: 'Community Clinic' },
    { id: 'CLM005', user: 'Charlie Wilson', date: '2024-03-11', amount: 25000, status: 'pending', risk: 'critical', hospital: 'University Hospital' },
  ]);

  const fraudStats = [
    { name: 'Low Risk', value: 45, color: '#10b981' },
    { name: 'Medium Risk', value: 30, color: '#f59e0b' },
    { name: 'High Risk', value: 15, color: '#ef4444' },
    { name: 'Critical', value: 10, color: '#8b5cf6' },
  ];

  const weeklyData = [
    { day: 'Mon', claims: 12, fraud: 2 },
    { day: 'Tue', claims: 18, fraud: 3 },
    { day: 'Wed', claims: 15, fraud: 1 },
    { day: 'Thu', claims: 22, fraud: 4 },
    { day: 'Fri', claims: 20, fraud: 3 },
    { day: 'Sat', claims: 8, fraud: 1 },
    { day: 'Sun', claims: 5, fraud: 0 },
  ];

  const handleApprove = (id) => {
    setClaims(claims.map(claim => 
      claim.id === id ? { ...claim, status: 'approved' } : claim
    ));
  };

  const handleReject = (id) => {
    setClaims(claims.map(claim => 
      claim.id === id ? { ...claim, status: 'rejected' } : claim
    ));
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'low': return 'text-green-500 bg-green-500/10';
      case 'medium': return 'text-yellow-500 bg-yellow-500/10';
      case 'high': return 'text-orange-500 bg-orange-500/10';
      case 'critical': return 'text-red-500 bg-red-500/10';
      default: return 'text-gray-500 bg-gray-500/10';
    }
  };

  return (
    <div className="relative z-10 min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold gradient-text">Admin Dashboard</h1>
            <p className="text-gray-400 mt-2">Manage and monitor insurance claims</p>
          </div>
          <div className="flex gap-3">
            <GlowButton variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </GlowButton>
            <GlowButton variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </GlowButton>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Claims</p>
                <p className="text-3xl font-bold text-white mt-1">147</p>
                <p className="text-green-500 text-sm mt-2">+12% this week</p>
              </div>
              <FileCheck className="w-10 h-10 text-neon/50" />
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Pending Review</p>
                <p className="text-3xl font-bold text-yellow-500 mt-1">23</p>
                <p className="text-gray-400 text-sm mt-2">Requires attention</p>
              </div>
              <Eye className="w-10 h-10 text-yellow-500/50" />
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Fraud Alerts</p>
                <p className="text-3xl font-bold text-red-500 mt-1">8</p>
                <p className="text-red-400 text-sm mt-2">High risk detected</p>
              </div>
              <AlertTriangle className="w-10 h-10 text-red-500/50" />
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-white mt-1">1,234</p>
                <p className="text-green-500 text-sm mt-2">+45 this month</p>
              </div>
              <Users className="w-10 h-10 text-neon/50" />
            </div>
          </GlassCard>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Claims Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 15, 31, 0.95)', 
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="claims" fill="#06b6d4" />
                <Bar dataKey="fraud" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Risk Distribution</h3>
            <div className="space-y-4">
              {fraudStats.map((stat, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-400">{stat.name}</span>
                    <span className="text-white">{stat.value}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ width: `${stat.value}%`, backgroundColor: stat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Pending Claims Table */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Claims Pending Review</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 text-gray-400 font-medium">Claim ID</th>
                  <th className="text-left py-3 text-gray-400 font-medium">User</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Hospital</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Risk Level</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((claim) => (
                  <tr key={claim.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="py-3">{claim.id}</td>
                    <td className="py-3">{claim.user}</td>
                    <td className="py-3 text-gray-400">{claim.date}</td>
                    <td className="py-3">{claim.hospital}</td>
                    <td className="py-3">${claim.amount.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(claim.risk)}`}>
                        {claim.risk.toUpperCase()} RISK
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleApprove(claim.id)}
                          className="p-1 hover:bg-green-500/20 rounded transition"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        </button>
                        <button 
                          onClick={() => handleReject(claim.id)}
                          className="p-1 hover:bg-red-500/20 rounded transition"
                        >
                          <XCircle className="w-5 h-5 text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default AdminPanel;