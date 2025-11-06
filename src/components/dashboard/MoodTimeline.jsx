import React from 'react';
import { Card, CardContent, Typography, Box, Button } from '@mui/material';
import { Timeline, EmojiEmotions, Insights } from '@mui/icons-material';

const MoodTimeline = ({ darkMode, moods }) => (
  <Card
    sx={{
      background: darkMode ? 'rgba(30,30,40,0.95)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)'
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Timeline sx={{ mr: 2, color: 'var(--gentle-purple)' }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          This Week's Mood
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        {moods.map((mood) => (
          <Box key={mood.day} sx={{ textAlign: 'center' }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                bgcolor: mood.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1
              }}
            >
              <EmojiEmotions sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.7, fontSize: '0.75rem' }}>
              {mood.day}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="body1" sx={{ mb: 2, fontWeight: 500 }}>
          You're maintaining a positive mood pattern! 🌟
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Insights />}
          sx={{
            borderColor: 'var(--primary-500)',
            color: 'var(--primary-500)',
            '&:hover': {
              borderColor: 'var(--primary-600)',
              bgcolor: 'var(--primary-50)'
            }
          }}
        >
          View Detailed Insights
        </Button>
      </Box>
    </CardContent>
  </Card>
);

export default MoodTimeline;
