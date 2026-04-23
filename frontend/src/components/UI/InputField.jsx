import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  icon,
  error,
  rows,
  className = '',
}) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
          {required && <span className="text-neon ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        {type === 'textarea' ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows || 4}
            className={`
              w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
              text-white placeholder-gray-500
              focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/50
              transition-all duration-300
              ${icon ? 'pl-10' : ''}
            `}
          />
        ) : (
          <input
            type={inputType}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`
              w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3
              text-white placeholder-gray-500
              focus:outline-none focus:border-neon/50 focus:ring-1 focus:ring-neon/50
              transition-all duration-300
              ${icon ? 'pl-10' : ''}
              ${type === 'password' ? 'pr-10' : ''}
            `}
          />
        )}
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-neon transition"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
};

export default InputField;