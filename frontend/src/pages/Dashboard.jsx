import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/UI/GlassCard';
import GlowButton from '../components/UI/GlowButton';
import { FileText, CheckCircle, Clock, XCircle, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalClaims: 12,
    approved: 8,
    pending: 3,
    rejected: 1,
  });

  const recentClaims = [
    { id: 'CLM001', date: '2024-03-15', amount: 2500, status: 'approved', hospital: 'City Hospital' },
    { id: 'CLM002', date: '2024-03-10', amount: 1800, status: 'pending', hospital: 'Medical Center' },
    { id: 'CLM003', date: '2024-03-05', amount: 3200, status: 'approved', hospital: 'St. Mary\'s Hospital' },
    { id: 'CLM004', date: '2024-02-28', amount: 950, status: 'rejected', hospital: 'Community Clinic' },
  ];

  const monthlyData = [
    { month: 'Jan', claims: 4, amount: 8500 },
    { month: 'Feb', claims: 6, amount: 12400 },
    { month: 'Mar', claims: 8, amount: 18600 },
    { month: 'Apr', claims: 5, amount: 10200 },
    { month: 'May', claims: 7, amount: 14900 },
    { month: 'Jun', claims: 9, amount: 21300 },
  ];

  const statusData = [
    { name: 'Approved', value: stats.approved, color: '#06b6d4' },
    { name: 'Pending', value: stats.pending, color: '#f59e0b' },
    { name: 'Rejected', value: stats.rejected, color: '#ef4444' },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'approved': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending': return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'rejected': return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <FileText className="w-5 h-5 text-gray-500" />;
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

  return (
    <div className="relative z-10 min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold gradient-text">Dashboard</h1>
            <p className="text-gray-400 mt-2">Welcome back, John Doe</p>
          </div>
          <Link to="/submit-claim">
            <GlowButton variant="primary" size="sm">
              + New Claim
            </GlowButton>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Claims</p>
                <p className="text-3xl font-bold text-white mt-1">{stats.totalClaims}</p>
              </div>
              <FileText className="w-10 h-10 text-neon/50" />
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Approved</p>
                <p className="text-3xl font-bold text-green-500 mt-1">{stats.approved}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-500/50" />
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Pending</p>
                <p className="text-3xl font-bold text-yellow-500 mt-1">{stats.pending}</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-500/50" />
            </div>
          </GlassCard>
          
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Rejected</p>
                <p className="text-3xl font-bold text-red-500 mt-1">{stats.rejected}</p>
              </div>
              <XCircle className="w-10 h-10 text-red-500/50" />
            </div>
          </GlassCard>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Claim Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 15, 31, 0.95)', 
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Line type="monotone" dataKey="claims" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
              </LineChart>
            </ResponsiveContainer>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Claim Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(10, 15, 31, 0.95)', 
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              {statusData.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                  <span className="text-sm text-gray-400">{item.name} ({item.value})</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Recent Claims */}
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Claims</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 text-gray-400 font-medium">Claim ID</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Date</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Hospital</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Amount</th>
                  <th className="text-left py-3 text-gray-400 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentClaims.map((claim) => (
                  <tr key={claim.id} className="border-b border-white/5 hover:bg-white/5 transition">
                    <td className="py-3">{claim.id}</td>
                    <td className="py-3 text-gray-400">{claim.date}</td>
                    <td className="py-3">{claim.hospital}</td>
                    <td className="py-3">${claim.amount.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                        {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                      </span>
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

export default Dashboard;