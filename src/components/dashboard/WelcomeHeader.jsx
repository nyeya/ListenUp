import React from 'react';
import { Box, Typography, Paper, Chip } from '@mui/material';
import { LocalFlorist, Favorite, WbSunny, Nightlight } from '@mui/icons-material';

const WelcomeHeader = ({ darkMode, currentTime, moodStreak }) => {
  const hour = currentTime.getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const isDay = hour >= 6 && hour < 18;

  return (
    <Paper
      sx={{
        p: 4,
        mb: 4,
        background: darkMode
          ? 'linear-gradient(135deg, rgba(30,30,40,0.95), rgba(15,23,42,0.95))'
          : 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))',
        backdropFilter: 'blur(20px)',
        border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
        borderRadius: 3
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, var(--primary-500), var(--gentle-purple))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            {greeting}!
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.8 }}>
            Welcome back to your wellness journey
          </Typography>
        </Box>

        <Box sx={{ textAlign: 'center' }}>
          {isDay ? <WbSunny sx={{ color: '#f59e0b', fontSize: 32 }} /> : <Nightlight sx={{ color: '#8b5cf6', fontSize: 32 }} />}
          <Typography variant="body2" sx={{ opacity: 0.7, mt: 1 }}>
            {currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Chip icon={<LocalFlorist />} label="Feeling grateful today" sx={{ background: 'var(--serene-green)', color: 'white' }} />
        <Chip icon={<Favorite />} label={`${moodStreak} day streak`} sx={{ background: 'var(--soft-pink)', color: 'white' }} />
      </Box>
    </Paper>
  );
};

export default WelcomeHeader;
