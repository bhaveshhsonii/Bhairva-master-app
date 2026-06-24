import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useResponsive } from '../hooks/useResponsive';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import Icon from './ui/Icon';
import Button from './ui/Button';
import Card from './ui/Card';

const Navigation = ({ activeTab, setActiveTab }) => {
  const { isDark, colors } = useTheme();
  const { isMobile } = useResponsive();

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: 'chart' },
    { id: 'schedule', label: 'Schedule', icon: 'calendar' },
    { id: 'workout', label: 'Workout', icon: 'dumbbell' },
    { id: 'study', label: 'Study', icon: 'book' },
    { id: 'alarms', label: 'Alarms', icon: 'bell' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        gap: spacing.md,
        padding: spacing.lg,
        backgroundColor: colors.surface,
        borderBottom: `1px solid ${colors.border}`,
        overflowX: 'auto',
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: spacing.xs,
            padding: spacing.md,
            color: activeTab === tab.id ? colors.primary : colors.textSecondary,
            transition: 'color 150ms ease-out',
            fontSize: '12px',
            fontWeight: activeTab === tab.id ? 700 : 500,
            borderBottom: activeTab === tab.id ? `2px solid ${colors.primary}` : 'none',
          }}
        >
          <Icon name={tab.icon} size={20} color={activeTab === tab.id ? colors.primary : colors.textSecondary} />
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default Navigation;