import React from 'react';

const GlassCard = ({ children, className = '', hover = true, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`
        glass-effect p-6
        ${hover ? 'glow-hover cursor-pointer' : ''}
        animate-fade-in
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;