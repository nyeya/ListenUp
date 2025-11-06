import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress } from '@mui/material';
import { Today } from '@mui/icons-material';

const TodayActivities = ({ darkMode, activities }) => (
  <Card
    sx={{
      background: darkMode ? 'rgba(30,30,40,0.95)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)'
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Today sx={{ mr: 2, color: 'var(--primary-500)' }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Today's Activities
        </Typography>
      </Box>

      <Typography variant="body2" sx={{ mb: 1, opacity: 0.7 }}>
        Daily Progress
      </Typography>
      <LinearProgress variant="determinate" value={50} sx={{ height: 8, borderRadius: 4, mb: 3 }} />

      {activities.map((activity, index) => (
        <Box
          key={activity.name}
          sx={{
            display: 'flex',
            alignItems: 'center',
            py: 2,
            borderBottom:
              index < activities.length - 1
                ? `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}`
                : 'none'
          }}
        >
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              bgcolor: activity.completed ? 'var(--success)' : 'transparent',
              border: activity.completed
                ? 'none'
                : `2px solid ${darkMode ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)'}`,
              mr: 2
            }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="body1"
              sx={{
                textDecoration: activity.completed ? 'line-through' : 'none',
                opacity: activity.completed ? 0.7 : 1
              }}
            >
              {activity.name}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.6 }}>
              {activity.time}
            </Typography>
          </Box>
        </Box>
      ))}
    </CardContent>
  </Card>
);

export default TodayActivities;
