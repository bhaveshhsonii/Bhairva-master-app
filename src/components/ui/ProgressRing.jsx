import React from 'react';

const ProgressRing = ({
  percentage = 0,
  size = 80,
  strokeWidth = 6,
  color = '#a8d5ba',
  backgroundColor = '#e5dfd5',
  isDark = false,
  label = '',
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  const bgColor = isDark ? '#3a3530' : backgroundColor;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 300ms ease-out',
          }}
        />
      </svg>
      {label && (
        <div
          style={{
            fontSize: '20px',
            fontWeight: 700,
            color: color,
            textAlign: 'center',
          }}
        >
          {percentage}%
        </div>
      )}
    </div>
  );
};

export default ProgressRing;