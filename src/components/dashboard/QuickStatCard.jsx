import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';

const QuickStatCard = ({ stat, darkMode }) => (
  <Card
    sx={{
      background: darkMode ? 'rgba(30,30,40,0.95)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
      transition: '0.3s',
      '&:hover': { transform: 'translateY(-4px)' }
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Avatar sx={{ bgcolor: 'transparent', border: `2px solid ${stat.color}`, mr: 2 }}>{stat.icon}</Avatar>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {stat.title}
        </Typography>
      </Box>
      <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color, mb: 1 }}>
        {stat.value}
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.7 }}>
        {stat.trend}
      </Typography>
    </CardContent>
  </Card>
);

export default QuickStatCard;
