import React, { useState } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useResponsive } from '../hooks/useResponsive';
import { spacing } from '../styles/spacing';
import Icon from './ui/Icon';
import Button from './ui/Button';
import Dashboard from './Dashboard';
import Navigation from './Navigation';

const App = () => {
  const { isDark, toggleTheme, colors } = useTheme();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.textPrimary,
        minHeight: '100vh',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: spacing.lg,
          backgroundColor: colors.surface,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
          <span style={{ fontSize: '24px' }}>🐢</span>
          <div>
            <h1 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: colors.textPrimary }}>Bhairava OS</h1>
            <p style={{ margin: 0, fontSize: '11px', color: colors.textSecondary }}>Fitness, Study & Life Tracker</p>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '20px',
            padding: spacing.md,
          }}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>

      {/* Navigation */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        {activeTab === 'dashboard' && <Dashboard />}
        {/* Other tabs will be added here */}
      </div>

      {/* Footer Info */}
      <div
        style={{
          padding: spacing.lg,
          textAlign: 'center',
          fontSize: '11px',
          color: colors.textSecondary,
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <p style={{ margin: 0 }}>Bhairava Master App v1.0 • Offline First</p>
      </div>
    </div>
  );
};

export default App;