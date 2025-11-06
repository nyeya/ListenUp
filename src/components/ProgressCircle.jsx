import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper, 
  useMediaQuery, 
  Button, 
  TextField, 
  IconButton, 
  Tooltip,
  Chip,
  Divider,
  Avatar,
  Badge,
  CircularProgress
} from '@mui/material';
import { 
  LightMode, 
  DarkMode, 
  TipsAndUpdates, 
  Favorite,
  Refresh,
  Bookmark,
  AccessTime,
  CheckCircle,
  ExpandMore,
  ExpandLess
} from '@mui/icons-material';
import BreathingExercise from '../components/Exercises/BreathExercise';
import MoodTracker from '../components/MoodTracker/MoodTracker';

const gratitudeTips = [
  'List three things you are grateful for today.',
  'Recall a recent act of kindness you received or gave.',
  'Think of a challenge you overcame and what you learned.',
  'Appreciate something small around you right now.',
];

const quickTips = [
  'Take a deep breath and stretch for 1 minute.',
  'Drink a glass of water and notice how it feels.',
  'Step outside and observe your surroundings for 2 minutes.',
  'Write down one positive thing about yourself.',
];

const exercises = [
  { 
    title: '5-4-3-2-1 Grounding', 
    description: 'Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you taste.',
    duration: '3 min',
    category: 'Anxiety Relief'
  },
  { 
    title: 'Body Scan', 
    description: 'Gradually bring awareness to each part of your body from head to toe.',
    duration: '5 min',
    category: 'Relaxation'
  },
  { 
    title: 'Positive Affirmations', 
    description: 'Repeat positive statements about yourself to build self-esteem.',
    duration: '2 min',
    category: 'Self-Care'
  },
  { 
    title: 'Visualization', 
    description: 'Imagine yourself in a peaceful place using all your senses.',
    duration: '4 min',
    category: 'Stress Relief'
  }
];

const ExercisesPage = () => {
  const { darkMode, toggleTheme } = useTheme();
  const isMobile = useMediaQuery('(max-width:600px)');
  const [gratitude, setGratitude] = useState('');
  const [gratitudeList, setGratitudeList] = useState([]);
  const [tipIndex, setTipIndex] = useState(0);
  const [expandedExercise, setExpandedExercise] = useState(null);
  const [completedExercises, setCompletedExercises] = useState([]);

  const handleAddGratitude = () => {
    if (gratitude.trim()) {
      setGratitudeList([{ text: gratitude, date: new Date().toLocaleString() }, ...gratitudeList]);
      setGratitude('');
    }
  };

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % quickTips.length);
  };

  const toggleExercise = (index) => {
    setExpandedExercise(expandedExercise === index ? null : index);
  };

  const markExerciseComplete = (index) => {
    if (!completedExercises.includes(index)) {
      setCompletedExercises([...completedExercises, index]);
    }
  };

  // Calculate completion percentage
  const completionPercentage = Math.round((completedExercises.length / exercises.length) * 100);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: darkMode
          ? 'linear-gradient(135deg, #121212 0%, #1a1a2e 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
        color: darkMode ? 'text.primary' : 'text.primary',
        p: { xs: 2, sm: 4 },
        transition: 'background 0.3s ease',
      }}
      aria-label="Exercises Page"
    >
      <Box sx={{ 
        maxWidth: 1400, 
        mx: 'auto',
        mb: 4
      }}>
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4
        }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 700,
              letterSpacing: -0.5,
              color: darkMode ? 'primary.light' : 'primary.main'
            }}
          >
            Wellness Toolkit
          </Typography>
          <Tooltip title={darkMode ? 'Light mode' : 'Dark mode'}>
            <IconButton onClick={toggleTheme}>
              {darkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Tooltip>
        </Box>

        <Typography 
          variant="subtitle1" 
          color="text.secondary" 
          sx={{ 
            mb: 4, 
            maxWidth: 800,
            fontSize: '1.1rem'
          }}
        >
          Evidence-based practices to enhance your mental wellbeing, reduce stress, and cultivate mindfulness.
        </Typography>

        <Grid container spacing={3}>
          {/* Breathing Exercise */}
          <Grid item xs={12} md={6} lg={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                height: '100%',
                background: darkMode ? 'rgba(30,30,40,0.9)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(12px)',
                border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: darkMode ? '0 6px 12px rgba(0,0,0,0.3)' : '0 6px 12px rgba(0,0,100,0.1)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: darkMode ? 'primary.dark' : 'primary.light',
                  mr: 2,
                  width: 40,
                  height: 40
                }}>
                  <AccessTime />
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Breathing Exercise
                </Typography>
              </Box>
              <BreathingExercise darkMode={darkMode} />
            </Paper>
          </Grid>

          {/* Mood Tracker */}
          <Grid item xs={12} md={6} lg={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                height: '100%',
                background: darkMode ? 'rgba(30,30,40,0.9)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(12px)',
                border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: darkMode ? '0 6px 12px rgba(0,0,0,0.3)' : '0 6px 12px rgba(0,0,100,0.1)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: darkMode ? 'secondary.dark' : 'secondary.light',
                  mr: 2,
                  width: 40,
                  height: 40
                }}>
                  <Bookmark />
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Mood Tracker
                </Typography>
              </Box>
              <MoodTracker darkMode={darkMode} />
            </Paper>
          </Grid>

          {/* Quick Tip */}
          <Grid item xs={12} md={6} lg={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                height: '100%',
                background: darkMode ? 'rgba(30,30,40,0.9)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(12px)',
                border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: darkMode ? '0 6px 12px rgba(0,0,0,0.3)' : '0 6px 12px rgba(0,0,100,0.1)'
                },
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: darkMode ? 'info.dark' : 'info.light',
                  mr: 2,
                  width: 40,
                  height: 40
                }}>
                  <TipsAndUpdates />
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Daily Tip
                </Typography>
              </Box>
              <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Typography variant="body1" sx={{ mb: 3, textAlign: 'center', fontStyle: 'italic' }}>
                  "{quickTips[tipIndex]}"
                </Typography>
                <Button 
                  variant="outlined" 
                  onClick={handleNextTip} 
                  endIcon={<Refresh />}
                  sx={{ alignSelf: 'center' }}
                >
                  New Tip
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Gratitude Journal */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                height: '100%',
                background: darkMode ? 'rgba(30,30,40,0.9)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(12px)',
                border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: darkMode ? '0 6px 12px rgba(0,0,0,0.3)' : '0 6px 12px rgba(0,0,100,0.1)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: darkMode ? 'error.dark' : 'error.light',
                  mr: 2,
                  width: 40,
                  height: 40
                }}>
                  <Favorite />
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Gratitude Journal
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {gratitudeTips[Math.floor(Math.random() * gratitudeTips.length)]}
              </Typography>
              <TextField
                label="What are you grateful for today?"
                variant="outlined"
                multiline
                minRows={3}
                fullWidth
                value={gratitude}
                onChange={e => setGratitude(e.target.value)}
                sx={{ mb: 2 }}
              />
              <Button 
                variant="contained" 
                onClick={handleAddGratitude} 
                disabled={!gratitude.trim()}
                fullWidth
                sx={{ mb: 2 }}
              >
                Add to Journal
              </Button>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Recent Entries
              </Typography>
              <Box sx={{ maxHeight: 200, overflowY: 'auto', pr: 1 }}>
                {gratitudeList.length === 0 ? (
                  <Typography color="text.secondary" align="center" sx={{ py: 2 }}>
                    Your gratitude entries will appear here
                  </Typography>
                ) : (
                  gratitudeList.map((item, idx) => (
                    <Box key={idx} sx={{ mb: 2, p: 1.5, borderRadius: 2, bgcolor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }}>
                      <Typography variant="body2">{item.text}</Typography>
                      <Typography variant="caption" color="text.secondary">{item.date}</Typography>
                    </Box>
                  ))
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Exercise Library */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                height: '100%',
                background: darkMode ? 'rgba(30,30,40,0.9)' : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(12px)',
                border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: darkMode ? '0 6px 12px rgba(0,0,0,0.3)' : '0 6px 12px rgba(0,0,100,0.1)'
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ 
                  bgcolor: darkMode ? 'success.dark' : 'success.light',
                  mr: 2,
                  width: 40,
                  height: 40
                }}>
                  <CheckCircle />
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Exercise Library
                </Typography>
              </Box>
              
              {/* Progress indicator using CircularProgress */}
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                mb: 3,
                gap: 2
              }}>
                <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                  <CircularProgress 
                    variant="determinate" 
                    value={completionPercentage} 
                    size={60}
                    thickness={4}
                    sx={{
                      color: darkMode ? 'primary.light' : 'primary.main'
                    }}
                  />
                  <Box
                    sx={{
                      top: 0,
                      left: 0,
                      bottom: 0,
                      right: 0,
                      position: 'absolute',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Typography
                      variant="caption"
                      component="div"
                      color="text.primary"
                    >
                      {`${completionPercentage}%`}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {completedExercises.length} of {exercises.length} completed
                </Typography>
              </Box>

              <Box sx={{ maxHeight: 300, overflowY: 'auto', pr: 1 }}>
                {exercises.map((exercise, index) => (
                  <Box 
                    key={index} 
                    sx={{ 
                      mb: 2, 
                      p: 2, 
                      borderRadius: 2, 
                      bgcolor: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                      borderLeft: `3px solid ${darkMode ? theme.palette.primary.light : theme.palette.primary.main}`
                    }}
                  >
                    <Box 
                      sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        cursor: 'pointer'
                      }}
                      onClick={() => toggleExercise(index)}
                    >
                      <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                        {exercise.title}
                      </Typography>
                      {expandedExercise === index ? <ExpandLess /> : <ExpandMore />}
                    </Box>
                    
                    <Chip 
                      label={exercise.category} 
                      size="small" 
                      sx={{ 
                        mt: 1, 
                        mr: 1,
                        bgcolor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
                      }} 
                    />
                    <Chip 
                      label={exercise.duration} 
                      size="small" 
                      sx={{ 
                        bgcolor: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
                      }} 
                    />
                    
                    {expandedExercise === index && (
                      <>
                        <Typography variant="body2" sx={{ mt: 2 }}>
                          {exercise.description}
                        </Typography>
                        <Button
                          size="small"
                          variant="outlined"
                          sx={{ mt: 2 }}
                          onClick={() => markExerciseComplete(index)}
                          disabled={completedExercises.includes(index)}
                          startIcon={<CheckCircle />}
                        >
                          {completedExercises.includes(index) ? 'Completed' : 'Mark Complete'}
                        </Button>
                      </>
                    )}
                  </Box>
                ))}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default ExercisesPage;