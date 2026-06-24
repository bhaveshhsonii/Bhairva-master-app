import React from 'react';
import { shadows, borderRadius, spacing } from '../../styles/spacing';

const Card = ({
  children,
  isDark,
  borderColor,
  padding = 'lg',
  shadow = 'medium',
  onClick,
  style = {},
  className = '',
}) => {
  const colors = isDark
    ? { bg: '#1a1815', border: '#3a3530', text: '#f5f1e8' }
    : { bg: '#ffffff', border: '#e5dfd5', text: '#2d2520' };

  const cardStyle = {
    backgroundColor: colors.bg,
    borderRadius: borderRadius.lg,
    border: `1px solid ${borderColor || colors.border}`,
    padding: spacing[padding],
    boxShadow: shadow ? shadows[shadow] : 'none',
    cursor: onClick ? 'pointer' : 'default',
    transition: 'all 150ms ease-out',
    ...style,
  };

  return (
    <div style={cardStyle} onClick={onClick} className={className}>
      {children}
    </div>
  );
};

export default Card;