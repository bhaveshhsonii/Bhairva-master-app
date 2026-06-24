import React, { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useResponsive } from '../hooks/useResponsive';
import { spacing, borderRadius, shadows } from '../styles/spacing';
import Icon from './ui/Icon';
import Button from './ui/Button';
import Card from './ui/Card';

const Dashboard = () => {
  const { isDark, colors } = useTheme();
  const { isMobile, isTablet } = useResponsive();
  const [dayNum, setDayNum] = useState(45);
  const [cycleDay, setCycleDay] = useState(3);
  const [completedToday, setCompletedToday] = useState(8);
  const [totalToday] = useState(14);

  const progressPercent = Math.round((completedToday / totalToday) * 100);

  const stats = [
    { label: 'Workout', percent: 45, color: colors.primary },
    { label: 'Study', percent: 60, color: colors.secondary },
    { label: 'Sleep', percent: 80, color: colors.accent },
    { label: 'Health', percent: 70, color: colors.tertiary },
  ];

  const upcomingTasks = [
    { time: '08:00', title: 'Wake & Hydrate', duration: 5, emoji: '💧' },
    { time: '08:30', title: 'Morning Walk', duration: 20, emoji: '🌅' },
    { time: '09:00', title: 'Workout', duration: 45, emoji: '💪' },
    { time: '10:00', title: 'Breakfast', duration: 20, emoji: '🥣' },
    { time: '15:00', title: 'Study Block 1', duration: 60, emoji: '📚' },
  ];

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.textPrimary,
        minHeight: '100vh',
        padding: spacing.lg,
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: spacing.xl,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
          <div>
            <p style={{ margin: 0, fontSize: '11px', color: colors.textSecondary, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Good morning, Bhairava 🙏</p>
            <h1 style={{ margin: `${spacing.sm} 0 0`, fontSize: '28px', fontWeight: 800, color: colors.textPrimary }}>Dashboard</h1>
            <p style={{ margin: `${spacing.sm} 0 0`, fontSize: '13px', color: colors.textSecondary }}>
              Day {dayNum} • Cycle Day {cycleDay}/7
            </p>
          </div>
          <div
            style={{
              background: colors.primary + '20',
              border: `1px solid ${colors.primary}60`,
              borderRadius: borderRadius.lg,
              padding: spacing.md,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 900, color: colors.primary }}>{dayNum}</div>
            <div style={{ fontSize: '9px', color: colors.textSecondary, marginTop: spacing.xs, fontWeight: 700 }}>Day</div>
          </div>
        </div>
      </div>

      {/* Progress Ring */}
      <Card isDark={isDark} padding="lg" shadow="medium" style={{ marginBottom: spacing.xl }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: spacing.lg }}>n          <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
            <circle cx="40" cy="40" r="34" fill="none" stroke={colors.border} strokeWidth="6" />
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke={colors.primary}
              strokeWidth="6"
              strokeDasharray={`${(progressPercent / 100) * 214} 214`}
              strokeLinecap="round"
            />
          </svg>
          <div>
            <p style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: colors.textPrimary }}>Today's Progress</p>
            <p style={{ margin: `${spacing.sm} 0 0`, fontSize: '13px', color: colors.textSecondary }}>
              {completedToday}/{totalToday} tasks completed
            </p>
            <div style={{ marginTop: spacing.md, height: 4, background: colors.border, borderRadius: borderRadius.full, width: 140 }}>
              <div
                style={{
                  height: 4,
                  background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`,
                  borderRadius: borderRadius.full,
                  width: `${progressPercent}%`,
                  transition: 'width 300ms ease-out',
                }}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
          gap: spacing.md,
          marginBottom: spacing.xl,
        }}
      >
        {stats.map((stat, i) => (
          <Card key={i} isDark={isDark} padding="md" shadow="light" borderColor={stat.color + '40'}>
            <p style={{ margin: 0, fontSize: '11px', color: colors.textSecondary, fontWeight: 700, marginBottom: spacing.md }}>
              {stat.label}
            </p>
            <div style={{ fontSize: '24px', fontWeight: 900, color: stat.color }}>{stat.percent}%</div>
          </Card>
        ))}
      </div>

      {/* Upcoming Tasks */}
      <h2 style={{ fontSize: '17px', fontWeight: 700, color: colors.textPrimary, marginBottom: spacing.md }}>Today's Upcoming</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.sm, marginBottom: spacing.xl }}>
        {upcomingTasks.map((task, i) => (
          <Card key={i} isDark={isDark} padding="md" shadow="light">
            <div style={{ display: 'flex', alignItems: 'center', gap: spacing.md }}>
              <span style={{ fontSize: '18px' }}>{task.emoji}</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: colors.textPrimary }}>{task.title}</p>
                <p style={{ margin: 0, fontSize: '11px', color: colors.primary, fontWeight: 700 }}>{task.time}</p>
              </div>
              <span style={{ fontSize: '11px', color: colors.textSecondary, fontWeight: 700 }}>{task.duration}m</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;