import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../components/UI/GlassCard';
import GlowButton from '../components/UI/GlowButton';
import InputField from '../components/UI/InputField';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Login successful! Redirecting...');
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-4 max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-2">Welcome Back</h1>
          <p className="text-gray-400">Sign in to access your account</p>
        </div>

        <GlassCard className="p-8 animate-slide-up">
          <form onSubmit={handleSubmit}>
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              icon={<Mail className="w-4 h-4" />}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              icon={<Lock className="w-4 h-4" />}
            />
            
            <div className="flex justify-end mb-6">
              <Link to="/forgot-password" className="text-sm text-neon hover:text-cyan-400 transition">
                Forgot Password?
              </Link>
            </div>

            <GlowButton
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </GlowButton>

            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Don't have an account?{' '}
                <Link to="/register" className="text-neon hover:text-cyan-400 transition font-semibold">
                  Sign up
                </Link>
              </p>
            </div>
          </form>
        </GlassCard>

        {/* Demo Credentials */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Demo: user@example.com / password123
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;