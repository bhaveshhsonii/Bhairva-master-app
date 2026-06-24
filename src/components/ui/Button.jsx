import React from 'react';
import { spacing, borderRadius, transitions } from '../../styles/spacing';

const Button = ({
  children,
  variant = 'outline', // 'outline' | 'solid' | 'ghost'
  color = '#a8d5ba',    // default: sage green
  size = 'md',           // 'sm' | 'md' | 'lg'
  isDark,
  onClick,
  disabled = false,
  fullWidth = false,
  style = {},
  className = '',
}) => {
  const sizes = {
    sm: { padding: '6px 12px', fontSize: '12px' },
    md: { padding: '10px 16px', fontSize: '13px' },
    lg: { padding: '14px 20px', fontSize: '15px' },
  };

  const variants = {
    outline: {
      bg: 'transparent',
      border: `1.5px solid ${color}`,
      text: color,
      hover: isDark ? `${color}15` : `${color}10`,
    },
    solid: {
      bg: color,
      border: 'none',
      text: isDark ? '#0f0d0b' : '#ffffff',
      hover: isDark ? `${color}dd` : `${color}dd`,
    },
    ghost: {
      bg: 'transparent',
      border: 'none',
      text: color,
      hover: isDark ? '#2a2520' : '#f5f1e8',
    },
  };

  const variantStyle = variants[variant];

  const buttonStyle = {
    ...sizes[size],
    backgroundColor: variantStyle.bg,
    border: variantStyle.border,
    color: variantStyle.text,
    borderRadius: borderRadius.md,
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 600,
    transition: transitions.fast,
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.5 : 1,
    ...style,
  };

  return (
    <button
      style={buttonStyle}
      onClick={onClick}
      disabled={disabled}
      className={className}
      onMouseEnter={(e) => {
        if (!disabled) e.target.style.backgroundColor = variantStyle.hover;
      }}
      onMouseLeave={(e) => {
        e.target.style.backgroundColor = variantStyle.bg;
      }}
    >
      {children}
    </button>
  );
};

export default Button;