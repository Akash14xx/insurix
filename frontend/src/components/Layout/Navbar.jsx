import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [claimsDropdown, setClaimsDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { 
      label: 'Claims',
      dropdown: true,
      items: [
        { path: '/submit-claim', label: 'Submit Claim' },
        { path: '/claim-status', label: 'Claim Status' },
        { path: '/claim-history', label: 'Claim History' },
      ]
    },
    { path: '/admin', label: 'Admin' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-neon animate-glow-pulse" />
              <div className="absolute inset-0 bg-neon/20 blur-xl rounded-full group-hover:scale-150 transition-transform" />
            </div>
            <div className="ml-2">
              <h1 className="text-xl font-bold gradient-text">HealthClaim</h1>
              <p className="text-xs text-gray-400 hidden md:block">Insurance Verification</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => setClaimsDropdown(!claimsDropdown)}
                    className="px-4 py-2 rounded-lg transition-all duration-300 relative group text-gray-300 hover:text-white flex items-center gap-1"
                  >
                    {link.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {claimsDropdown && (
                    <div className="absolute top-full left-0 mt-2 w-48 glass-effect overflow-hidden animate-fade-in">
                      {link.items.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setClaimsDropdown(false)}
                          className={`block px-4 py-2 transition-colors ${
                            isActive(item.path)
                              ? 'bg-neon/20 text-neon'
                              : 'hover:bg-white/10 text-gray-300'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 relative group ${
                    isActive(link.path)
                      ? 'text-neon'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-neon rounded-full" />
                  )}
                  <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              )
            ))}
            
            <div className="w-px h-6 bg-white/20 mx-2" />
            
            <Link to="/login">
              <button className="px-5 py-2 rounded-lg border border-neon/50 text-neon hover:bg-neon/10 transition-all duration-300">
                Login
              </button>
            </Link>
            <Link to="/register">
              <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-neon to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-neon/50 transition-all duration-300">
                Sign Up
              </button>
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg glass-effect"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10 animate-slide-down">
            {navLinks.map((link) => (
              link.dropdown ? (
                <div key={link.label}>
                  <div className="px-4 py-3 text-gray-300 font-semibold">{link.label}</div>
                  {link.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block px-8 py-2 rounded-lg transition-all ${
                        isActive(item.path)
                          ? 'bg-neon/10 text-neon'
                          : 'text-gray-400 hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-lg transition-all ${
                    isActive(link.path)
                      ? 'bg-neon/10 text-neon'
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              )
            ))}
            <div className="pt-4 mt-2 border-t border-white/10">
              <Link to="/login" onClick={() => setIsOpen(false)}>
                <button className="w-full px-4 py-2 rounded-lg border border-neon/50 text-neon mb-2">
                  Login
                </button>
              </Link>
              <Link to="/register" onClick={() => setIsOpen(false)}>
                <button className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-neon to-cyan-500 text-white font-semibold">
                  Sign Up
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

