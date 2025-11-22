import React from 'react';
import './Button.css';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  fullWidth = false,
  loading = false,
  type = 'button'
}) => {
  const className = `btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full-width' : ''} ${loading ? 'btn--loading' : ''}`;
  
  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <span className="btn__spinner"></span>
      ) : children}
    </button>
  );
};

export default Button;
