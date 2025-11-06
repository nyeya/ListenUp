import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Grid,
  Stack,
  Paper,
  Avatar,
  LinearProgress,
  Chip,
  Tabs,
  Tab,
  Divider
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Insights,
  TrendingUp,
  TrendingDown,
  Remove,
  EmojiEmotions,
  LocalFlorist,
  SelfImprovement,
  Psychology,
  Favorite,
  CalendarToday,
  Timeline,
  BarChart,
  ShowChart
} from '@mui/icons-material';

const MyProgressPage = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState(0);

  const overallStats = [
    {
      title: 'Overall Wellness Score',
      value: 78,
      change: '+12%',
      trend: 'up',
      color: '#6366f1',
      icon: <Insights />
    },
    {
      title: 'Mood Average',
      value: 7.2,
      max: 10,
      change: '+0.8',
      trend: 'up',
      color: '#10b981',
      icon: <EmojiEmotions />
    },
    {
      title: 'Consistency Score',
      value: 85,
      change: '+5%',
      trend: 'up',
      color: '#ec4899',
      icon: <TrendingUp />
    },
    {
      title: 'Active Days',
      value: 45,
      change: '+7',
      trend: 'up',
      color: '#f59e0b',
      icon: <CalendarToday />
    }
  ];

  const moodTrends = [
    { day: 'Mon', mood: 8, color: '#10b981' },
    { day: 'Tue', mood: 7, color: '#6366f1' },
    { day: 'Wed', mood: 6, color: '#f59e0b' },
    { day: 'Thu', mood: 8, color: '#10b981' },
    { day: 'Fri', mood: 9, color: '#22c55e' },
    { day: 'Sat', mood: 7, color: '#6366f1' },
    { day: 'Sun', mood: 8, color: '#10b981' }
  ];

  const activityBreakdown = [
    { name: 'Mood Tracking', count: 38, total: 45, color: '#10b981', icon: <EmojiEmotions /> },
    { name: 'Journal Entries', count: 27, total: 45, color: '#ec4899', icon: <LocalFlorist /> },
    { name: 'Exercises', count: 52, total: 60, color: '#f59e0b', icon: <SelfImprovement /> },
    { name: 'AI Conversations', count: 15, total: 20, color: '#6366f1', icon: <Psychology /> }
  ];

  const weeklyInsights = [
    {
      title: 'Most Common Mood',
      value: 'Happy',
      emoji: '😊',
      color: '#10b981',
      description: 'You felt happy 5 out of 7 days this week'
    },
    {
      title: 'Peak Wellness Time',
      value: 'Morning',
      emoji: '🌅',
      color: '#f59e0b',
      description: 'You tend to feel best between 8-11 AM'
    },
    {
      title: 'Favorite Exercise',
      value: 'Box Breathing',
      emoji: '🧘',
      color: '#8b5cf6',
      description: 'Completed 12 times this month'
    },
    {
      title: 'Journaling Streak',
      value: '7 Days',
      emoji: '📝',
      color: '#ec4899',
      description: 'Keep up the great work!'
    }
  ];

  const milestones = [
    { title: 'First Week Complete', date: '2 weeks ago', achieved: true },
    { title: '10 Journal Entries', date: '1 week ago', achieved: true },
    { title: '30-Day Streak', date: 'In 15 days', achieved: false },
    { title: '50 Exercises', date: 'Yesterday', achieved: true },
    { title: '100 Mood Entries', date: 'In 62 days', achieved: false }
  ];

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <TrendingUp sx={{ fontSize: 20 }} />;
    if (trend === 'down') return <TrendingDown sx={{ fontSize: 20 }} />;
    return <Remove sx={{ fontSize: 20 }} />;
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return '#10b981';
    if (trend === 'down') return '#ef4444';
    return '#94a3b8';
  };

  return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: 1200, 
      mx: 'auto', 
      p: 3,
      minHeight: '100vh'
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Paper
          sx={{
            p: 4,
            mb: 4,
            background: darkMode 
              ? 'linear-gradient(135deg, rgba(30,30,40,0.95) 0%, rgba(15,23,42,0.95) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%)',
            backdropFilter: 'blur(20px)',
            border: darkMode 
              ? '1px solid rgba(255,255,255,0.1)' 
              : '1px solid rgba(0,0,0,0.05)',
            borderRadius: 3
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Box>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, var(--primary-500), var(--gentle-purple))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  mb: 1
                }}
              >
                My Progress
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                Track your wellness journey and celebrate your growth
              </Typography>
            </Box>
            <Insights sx={{ fontSize: 64, color: 'var(--primary-500)', opacity: 0.7 }} />
          </Box>
        </Paper>
      </motion.div>

      {/* Overall Stats */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Overall Statistics
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {overallStats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
            >
              <Card
                sx={{
                  height: '100%',
                  background: darkMode 
                    ? 'rgba(30,30,40,0.95)' 
                    : 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${stat.color}40`,
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    border: `2px solid ${stat.color}60`,
                    boxShadow: `0 12px 30px ${stat.color}30`
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        background: `${stat.color}20`,
                        color: stat.color
                      }}
                    >
                      {stat.icon}
                    </Avatar>
                    <Chip
                      icon={getTrendIcon(stat.trend)}
                      label={stat.change}
                      size="small"
                      sx={{
                        background: `${getTrendColor(stat.trend)}20`,
                        color: getTrendColor(stat.trend),
                        fontWeight: 600,
                        '& .MuiChip-icon': {
                          color: getTrendColor(stat.trend)
                        }
                      }}
                    />
                  </Stack>
                  
                  <Typography variant="h3" sx={{ fontWeight: 700, color: stat.color, mb: 1 }}>
                    {stat.value}{stat.max ? `/${stat.max}` : '%'}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {stat.title}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Mood Trend Chart */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        This Week's Mood Trend
      </Typography>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Card
          sx={{
            mb: 5,
            background: darkMode 
              ? 'rgba(30,30,40,0.95)' 
              : 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)',
            border: darkMode 
              ? '1px solid rgba(255,255,255,0.1)' 
              : '1px solid rgba(0,0,0,0.05)',
            borderRadius: 3
          }}
        >
          <CardContent sx={{ p: 4 }}>
            <Stack direction="row" spacing={2} sx={{ height: 200, alignItems: 'flex-end', justifyContent: 'space-around' }}>
              {moodTrends.map((day, index) => (
                <Box key={index} sx={{ flex: 1, textAlign: 'center' }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${day.mood * 10}%` }}
                    transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  >
                    <Box
                      sx={{
                        background: `linear-gradient(180deg, ${day.color}, ${day.color}80)`,
                        borderRadius: '8px 8px 0 0',
                        height: '100%',
                        minHeight: 40,
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'center',
                        pt: 1,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          filter: 'brightness(1.1)',
                          transform: 'scaleY(1.05)'
                        }
                      }}
                    >
                      <Typography variant="h6" sx={{ color: 'white', fontWeight: 700 }}>
                        {day.mood}
                      </Typography>
                    </Box>
                  </motion.div>
                  <Typography variant="body2" sx={{ mt: 1, fontWeight: 600 }}>
                    {day.day}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </motion.div>

      {/* Activity Breakdown */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Activity Breakdown
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {activityBreakdown.map((activity, index) => (
          <Grid item xs={12} sm={6} key={index}>
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
            >
              <Card
                sx={{
                  background: darkMode 
                    ? 'rgba(30,30,40,0.95)' 
                    : 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: darkMode 
                    ? '1px solid rgba(255,255,255,0.1)' 
                    : '1px solid rgba(0,0,0,0.05)',
                  borderRadius: 3
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        background: `${activity.color}20`,
                        color: activity.color
                      }}
                    >
                      {activity.icon}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {activity.name}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.7 }}>
                        {activity.count} of {activity.total} completed
                      </Typography>
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: activity.color }}>
                      {Math.round((activity.count / activity.total) * 100)}%
                    </Typography>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={(activity.count / activity.total) * 100}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': {
                        background: activity.color,
                        borderRadius: 4
                      }
                    }}
                  />
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Weekly Insights */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Weekly Insights
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {weeklyInsights.map((insight, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
            >
              <Card
                sx={{
                  height: '100%',
                  background: darkMode 
                    ? 'rgba(30,30,40,0.95)' 
                    : 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${insight.color}40`,
                  borderRadius: 3,
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 12px 30px ${insight.color}30`
                  }
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h2" sx={{ mb: 2 }}>
                    {insight.emoji}
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: insight.color, mb: 1 }}>
                    {insight.value}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                    {insight.title}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    {insight.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Milestones */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Milestones
      </Typography>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
      >
        <Card
          sx={{
            background: darkMode 
              ? 'rgba(30,30,40,0.95)' 
              : 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)',
            border: darkMode 
              ? '1px solid rgba(255,255,255,0.1)' 
              : '1px solid rgba(0,0,0,0.05)',
            borderRadius: 3
          }}
        >
          <CardContent sx={{ p: 3 }}>
            <Stack spacing={2}>
              {milestones.map((milestone, index) => (
                <Box key={index}>
                  {index > 0 && <Divider sx={{ my: 2 }} />}
                  <Stack direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        background: milestone.achieved 
                          ? 'linear-gradient(135deg, #10b981, #22c55e)' 
                          : 'rgba(148, 163, 184, 0.2)',
                        color: 'white'
                      }}
                    >
                      {milestone.achieved ? '✓' : '○'}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          fontWeight: 600,
                          textDecoration: milestone.achieved ? 'none' : 'none',
                          opacity: milestone.achieved ? 1 : 0.7
                        }}
                      >
                        {milestone.title}
                      </Typography>
                      <Typography variant="caption" sx={{ opacity: 0.7 }}>
                        {milestone.date}
                      </Typography>
                    </Box>
                    {milestone.achieved && (
                      <Chip
                        label="Achieved"
                        size="small"
                        sx={{
                          background: 'rgba(16, 185, 129, 0.1)',
                          color: '#10b981',
                          fontWeight: 600
                        }}
                      />
                    )}
                  </Stack>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default MyProgressPage;
