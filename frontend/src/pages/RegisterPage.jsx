import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import GlassCard from '../components/UI/GlassCard';
import GlowButton from '../components/UI/GlowButton';
import InputField from '../components/UI/InputField';
import { Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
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
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Account created successfully! Please login.');
      setLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="relative z-10 min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-4 max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold gradient-text mb-2">Create Account</h1>
          <p className="text-gray-400">Join the future of health insurance claims</p>
        </div>

        <GlassCard className="p-8 animate-slide-up">
          <form onSubmit={handleSubmit}>
            <InputField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
              icon={<User className="w-4 h-4" />}
            />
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
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              icon={<Phone className="w-4 h-4" />}
            />
            <InputField
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              required
              icon={<Lock className="w-4 h-4" />}
            />
            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              required
              icon={<Lock className="w-4 h-4" />}
            />

            <GlowButton
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full mt-4"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </GlowButton>

            <div className="mt-6 text-center">
              <p className="text-gray-400">
                Already have an account?{' '}
                <Link to="/login" className="text-neon hover:text-cyan-400 transition font-semibold">
                  Sign in
                </Link>
              </p>
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};

export default RegisterPage;