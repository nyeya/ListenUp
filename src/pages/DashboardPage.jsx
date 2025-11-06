import React, { useState, useEffect } from 'react';
import { Box, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import WelcomeHeader from '../components/dashboard/WelcomeHeader';
import QuickStatsGrid from '../components/dashboard/QuickStatsGrid';
import TodayActivities from '../components/dashboard/TodayActivities';
import MoodTimeline from '../components/dashboard/MoodTimeline';


const DashboardPage = ({ darkMode }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [moodStreak, setMoodStreak] = useState(7);
  const [weeklyProgress, setWeeklyProgress] = useState(68);
  
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const todayActivities = [
    { name: 'Morning Meditation', completed: true, time: '08:00 AM' },
    { name: 'Mood Check-in', completed: true, time: '12:00 PM' },
    { name: 'Breathing Exercise', completed: false, time: '03:00 PM' },
    { name: 'Evening Reflection', completed: false, time: '08:00 PM' }
  ];

  const recentMoods = [
    { day: 'Mon', color: '#10b981' },
    { day: 'Tue', color: '#6366f1' },
    { day: 'Wed', color: '#f59e0b' },
    { day: 'Thu', color: '#8b5cf6' },
    { day: 'Fri', color: '#ec4899' },
    { day: 'Sat', color: '#10b981' },
    { day: 'Sun', color: '#6366f1' }
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: 1200, mx: 'auto', p: 3, minHeight: '100vh' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <WelcomeHeader darkMode={darkMode} currentTime={currentTime} moodStreak={moodStreak} />
      </motion.div>

      <QuickStatsGrid darkMode={darkMode} moodStreak={moodStreak} weeklyProgress={weeklyProgress} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <TodayActivities darkMode={darkMode} activities={todayActivities} />
        </Grid>
        <Grid item xs={12} md={6}>
          <MoodTimeline darkMode={darkMode} moods={recentMoods} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;

