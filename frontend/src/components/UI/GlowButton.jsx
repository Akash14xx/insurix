import React from 'react';

const GlowButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  type = 'button',
  size = 'md'
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-neon to-cyan-500 text-white hover:shadow-md hover:shadow-neon/30', // Reduced glow
    secondary: 'bg-white/10 border border-neon/30 text-neon hover:bg-white/20',
    outline: 'border-2 border-neon text-neon hover:bg-neon/10',
    danger: 'bg-gradient-to-r from-red-500 to-pink-500 text-white hover:shadow-md hover:shadow-red-500/30',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        rounded-xl font-semibold
        transition-all duration-300
        transform hover:scale-105 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default GlowButton;