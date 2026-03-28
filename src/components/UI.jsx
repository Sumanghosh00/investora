import React from 'react';

// Button Component
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  icon: Icon,
  ...props
}) => {
  const baseStyles = 'btn-base font-medium rounded-lg transition-all duration-250 inline-flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-primary-900 hover:bg-primary-950 text-white shadow-md hover:shadow-lg disabled:opacity-50',
    secondary: 'bg-gray-100 hover:bg-gray-200 text-neutral-dark disabled:opacity-50',
    outline: 'border-2 border-primary-900 text-primary-900 hover:bg-primary-50 disabled:opacity-50',
    ghost: 'text-neutral-dark hover:bg-gray-100 disabled:opacity-50',
    danger: 'bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg disabled:opacity-50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
};

// Card Component
export const Card = ({
  children,
  variant = 'default',
  clickable = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'bg-white rounded-2xl shadow-md transition-all duration-250';
  
  const variants = {
    default: 'hover:shadow-lg',
    elevated: 'hover:scale-105 hover:shadow-premium',
    border: 'border border-gray-200 shadow-sm hover:shadow-md',
  };

  return (
    <div
      className={`${baseStyles} ${variants[variant]} ${clickable ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Badge Component
export const Badge = ({ children, variant = 'primary', icon: Icon, className = '' }) => {
  const variants = {
    primary: 'bg-primary-50 text-primary-900',
    success: 'bg-green-50 text-green-700',
    warning: 'bg-yellow-50 text-yellow-700',
    error: 'bg-red-50 text-red-700',
    secondary: 'bg-gray-100 text-gray-700',
  };

  return (
    <span className={`badge ${variants[variant]} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
};

// Input Component
export const Input = ({
  isEror = false,
  errorMessage = '',
  label = '',
  icon: Icon,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="label mb-2 block">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-2.5 text-gray-400">
            <Icon className="w-5 h-5" />
          </div>
        )}
        <input
          className={`input-base ${Icon ? 'pl-10' : ''} ${isEror ? 'border-red-500' : ''} ${className}`}
          {...props}
        />
      </div>
      {isEror && errorMessage && (
        <p className="text-red-600 text-sm mt-1">{errorMessage}</p>
      )}
    </div>
  );
};

// Select Component
export const Select = ({
  label = '',
  options = [],
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="label mb-2 block">
          {label}
        </label>
      )}
      <select
        className={`input-base ${className}`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// Textarea Component
export const Textarea = ({
  label = '',
  className = '',
  rows = 4,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="label mb-2 block">
          {label}
        </label>
      )}
      <textarea
        className={`input-base resize-none ${className}`}
        rows={rows}
        {...props}
      />
    </div>
  );
};

// Modal Component
export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  actions,
  className = '',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black opacity-50"
        onClick={onClose}
      />
      <div className={`relative bg-white rounded-2xl shadow-premium p-6 md:p-8 max-w-md w-full mx-4 ${className}`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="heading-3">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-neutral-dark"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mb-6">
          {children}
        </div>

        {actions && (
          <div className="flex gap-3 justify-end">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

// Avatar Component
export const Avatar = ({
  src,
  name,
  size = 'md',
  className = '',
}) => {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg',
  };

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return src ? (
    <img
      src={src}
      alt={name}
      className={`${sizes[size]} rounded-full object-cover ${className}`}
    />
  ) : (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-primary-900 to-primary-700 text-white flex items-center justify-center font-semibold ${className}`}
    >
      {initials}
    </div>
  );
};

// Loading Spinner Component
export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`${sizes[size]} ${className}`}>
      <div className="animate-spin rounded-full h-full w-full border-4 border-gray-200 border-t-primary-900" />
    </div>
  );
};

// Toast Component
export const Toast = ({
  message,
  type = 'info',
  onClose,
}) => {
  const types = {
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200',
  };

  React.useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`border rounded-lg p-4 ${types[type]}`}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">{message}</p>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-700"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Tabs Component
export const Tabs = ({ tabs, defaultTab = 0, onChange }) => {
  const [activeTab, setActiveTab] = React.useState(defaultTab);

  const handleTabChange = (index) => {
    setActiveTab(index);
    onChange?.(index);
  };

  return (
    <div>
      <div className="border-b border-gray-200 flex gap-8">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => handleTabChange(index)}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-250 ${
              activeTab === index
                ? 'border-primary-900 text-primary-900'
                : 'border-transparent text-gray-600 hover:text-neutral-dark'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tabs[activeTab]?.content}
      </div>
    </div>
  );
};

// Progress Bar Component
export const ProgressBar = ({ progress, variant = 'primary' }) => {
  const variants = {
    primary: 'bg-primary-900',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
  };

  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div
        className={`${variants[variant]} h-2 rounded-full transition-all duration-300`}
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default Button;
