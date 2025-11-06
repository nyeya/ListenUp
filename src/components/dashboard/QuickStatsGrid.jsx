import React, {useState} from 'react';
import { Grid } from '@mui/material';
import { motion } from 'framer-motion';
import QuickStatCard from './QuickStatCard';
import {
  Psychology,
  Favorite,
  TrendingUp,
  EmojiEmotions,
  SelfImprovement,
  Timeline,
  Today,
  Insights,
  LocalFlorist,
  WbSunny,
  Nightlight,
  CloudQueue
} from '@mui/icons-material';


const QuickStatsGrid = ({ darkMode, moodStreak, weeklyProgress }) => {
  const quickStats = [
    {
      title: 'Mood Streak',
      value: `${moodStreak} days`,
      icon: <EmojiEmotions sx={{ color: '#10b981' }} />,
      color: 'var(--serene-green)',
      trend: '+2 from last week'
    },
    {
      title: 'Weekly Progress',
      value: `${weeklyProgress}%`,
      icon: <TrendingUp sx={{ color: '#6366f1' }} />,
      color: 'var(--calm-blue)',
      trend: 'On track'
    },
    {
      title: 'Sessions Completed',
      value: '12',
      icon: <Psychology sx={{ color: '#ec4899' }} />,
      color: 'var(--soft-pink)',
      trend: '3 this week'
    },
    {
      title: 'Mindful Minutes',
      value: '180',
      icon: <SelfImprovement sx={{ color: '#f59e0b' }} />,
      color: 'var(--warm-orange)',
      trend: 'Personal best!'
    }
  ];
  return (
  <Grid container spacing={3} sx={{ mb: 4 }}>
    {quickStats.map((quickStats, index) => (
      <Grid item xs={12} sm={6} md={3} key={quickStats.title}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
          <QuickStatCard stat={quickStats} darkMode={darkMode} />
        </motion.div>
      </Grid>
    ))}
  </Grid>
)}

export default QuickStatsGrid;
