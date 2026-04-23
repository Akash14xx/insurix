import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative z-10 bg-black/40 backdrop-blur-xl border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-neon" />
              <span className="text-xl font-bold gradient-text">HealthClaim</span>
            </div>
            <p className="text-gray-400 text-sm">
              Automating health insurance claim verification with AI-powered technology for faster, accurate, and secure processing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-neon transition">Home</Link></li>
              <li><Link to="/dashboard" className="text-gray-400 hover:text-neon transition">Dashboard</Link></li>
              <li><Link to="/submit-claim" className="text-gray-400 hover:text-neon transition">Submit Claim</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-neon transition">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon transition">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-neon transition">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4" />
                <span>support@healthclaim.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>123 Tech Street, Silicon Valley</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-neon transition"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-neon transition"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-neon transition"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 HealthClaim. All rights reserved. | Automated Health Insurance Claim Verification System
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;