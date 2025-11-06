import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Grid,
  Button,
  Stack,
  Paper,
  Avatar,
  Chip,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  LinearProgress,
  Checkbox,
  FormControlLabel
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  CheckCircle,
  RadioButtonUnchecked,
  Psychology,
  Favorite,
  Group,
  SelfImprovement,
  LocalHospital,
  School,
  Work,
  Home,
  Phone,
  Event,
  Star,
  Lightbulb,
  EmojiEmotions,
  ArrowForward
} from '@mui/icons-material';

const NextStepsPage = ({ darkMode }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  const journeySteps = [
    {
      title: 'Acknowledge Your Feelings',
      description: 'Recognize and accept your current emotional state',
      icon: <EmojiEmotions />,
      color: '#10b981',
      tasks: [
        'Take a moment to identify how you\'re feeling',
        'Write down your emotions without judgment',
        'Remember: all feelings are valid',
        'Practice self-compassion'
      ]
    },
    {
      title: 'Build Your Support Network',
      description: 'Connect with people who care about you',
      icon: <Group />,
      color: '#6366f1',
      tasks: [
        'Reach out to a trusted friend or family member',
        'Join a support group (online or in-person)',
        'Consider talking to a counselor or therapist',
        'Save crisis hotline numbers in your phone'
      ]
    },
    {
      title: 'Establish Daily Routines',
      description: 'Create structure and stability in your day',
      icon: <Event />,
      color: '#f59e0b',
      tasks: [
        'Set a consistent sleep schedule',
        'Plan regular meal times',
        'Schedule time for self-care activities',
        'Include physical activity in your routine'
      ]
    },
    {
      title: 'Practice Self-Care',
      description: 'Prioritize your physical and mental well-being',
      icon: <Favorite />,
      color: '#ec4899',
      tasks: [
        'Engage in activities you enjoy',
        'Practice mindfulness or meditation',
        'Maintain good sleep hygiene',
        'Eat nutritious meals regularly'
      ]
    },
    {
      title: 'Seek Professional Help',
      description: 'Consider professional mental health support',
      icon: <Psychology />,
      color: '#8b5cf6',
      tasks: [
        'Research therapists in your area',
        'Check if your insurance covers mental health',
        'Schedule an initial consultation',
        'Be open and honest during sessions'
      ]
    },
    {
      title: 'Track Your Progress',
      description: 'Monitor your journey and celebrate wins',
      icon: <TrendingUp />,
      color: '#10b981',
      tasks: [
        'Keep a mood journal',
        'Note positive changes, no matter how small',
        'Celebrate your achievements',
        'Adjust strategies as needed'
      ]
    }
  ];

  const quickActions = [
    {
      title: 'Find a Therapist',
      description: 'Connect with a mental health professional',
      icon: <Psychology />,
      color: '#6366f1',
      action: 'Search Now'
    },
    {
      title: 'Join Support Group',
      description: 'Connect with others who understand',
      icon: <Group />,
      color: '#10b981',
      action: 'Find Groups'
    },
    {
      title: 'Emergency Resources',
      description: 'Access crisis support immediately',
      icon: <LocalHospital />,
      color: '#ef4444',
      action: 'View Resources'
    },
    {
      title: 'Self-Care Activities',
      description: 'Explore wellness exercises',
      icon: <SelfImprovement />,
      color: '#ec4899',
      action: 'Start Exercise'
    }
  ];

  const professionalResources = [
    {
      title: 'Psychology Today',
      description: 'Find therapists, psychiatrists, and support groups',
      url: 'https://www.psychologytoday.com',
      icon: <Psychology />,
      color: '#6366f1'
    },
    {
      title: 'BetterHelp',
      description: 'Online therapy and counseling',
      url: 'https://www.betterhelp.com',
      icon: <Phone />,
      color: '#10b981'
    },
    {
      title: 'Talkspace',
      description: 'Text-based therapy platform',
      url: 'https://www.talkspace.com',
      icon: <Phone />,
      color: '#f59e0b'
    },
    {
      title: 'Open Path Collective',
      description: 'Affordable therapy options',
      url: 'https://openpathcollective.org',
      icon: <Favorite />,
      color: '#ec4899'
    }
  ];

  const handleStepClick = (index) => {
    setActiveStep(index);
  };

  const handleTaskComplete = (stepIndex, taskIndex) => {
    const key = `${stepIndex}-${taskIndex}`;
    if (completedSteps.includes(key)) {
      setCompletedSteps(completedSteps.filter(item => item !== key));
    } else {
      setCompletedSteps([...completedSteps, key]);
    }
  };

  const isTaskCompleted = (stepIndex, taskIndex) => {
    return completedSteps.includes(`${stepIndex}-${taskIndex}`);
  };

  const getStepProgress = (stepIndex) => {
    const totalTasks = journeySteps[stepIndex].tasks.length;
    const completed = journeySteps[stepIndex].tasks.filter((_, taskIndex) => 
      isTaskCompleted(stepIndex, taskIndex)
    ).length;
    return (completed / totalTasks) * 100;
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
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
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
                Your Wellness Journey
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                Take it one step at a time - you've got this
              </Typography>
            </Box>
            <TrendingUp sx={{ fontSize: 64, color: 'var(--primary-500)', opacity: 0.7 }} />
          </Box>

          {/* Overall Progress */}
          <Box sx={{ mt: 3 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Overall Progress
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'var(--primary-500)' }}>
                {Math.round((completedSteps.length / (journeySteps.reduce((acc, step) => acc + step.tasks.length, 0))) * 100)}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(completedSteps.length / (journeySteps.reduce((acc, step) => acc + step.tasks.length, 0))) * 100}
              sx={{
                height: 12,
                borderRadius: 6,
                background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, var(--serene-green), var(--calm-blue))',
                  borderRadius: 6
                }
              }}
            />
          </Box>
        </Paper>
      </motion.div>

      {/* Quick Actions */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Quick Actions
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {quickActions.map((action, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card
                sx={{
                  height: '100%',
                  cursor: 'pointer',
                  background: darkMode 
                    ? 'rgba(30,30,40,0.95)' 
                    : 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${action.color}40`,
                  borderRadius: 3,
                  '&:hover': {
                    border: `2px solid ${action.color}60`,
                    boxShadow: `0 12px 30px ${action.color}30`
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      background: `${action.color}20`,
                      color: action.color,
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {action.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {action.title}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
                    {action.description}
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      background: action.color,
                      borderRadius: 2,
                      fontWeight: 600,
                      '&:hover': {
                        background: action.color,
                        filter: 'brightness(1.1)'
                      }
                    }}
                  >
                    {action.action}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Journey Steps */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Your Step-by-Step Guide
      </Typography>

      <Grid container spacing={4}>
        {journeySteps.map((step, stepIndex) => (
          <Grid item xs={12} md={6} key={stepIndex}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + stepIndex * 0.1 }}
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
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: step.color
                  }}
                />

                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        background: `${step.color}20`,
                        color: step.color
                      }}
                    >
                      {step.icon}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Step {stepIndex + 1}: {step.title}
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.7 }}>
                        {step.description}
                      </Typography>
                    </Box>
                  </Stack>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        Progress
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: step.color }}>
                        {Math.round(getStepProgress(stepIndex))}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={getStepProgress(stepIndex)}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                        '& .MuiLinearProgress-bar': {
                          background: step.color,
                          borderRadius: 3
                        }
                      }}
                    />
                  </Box>

                  <Stack spacing={1}>
                    {step.tasks.map((task, taskIndex) => (
                      <FormControlLabel
                        key={taskIndex}
                        control={
                          <Checkbox
                            checked={isTaskCompleted(stepIndex, taskIndex)}
                            onChange={() => handleTaskComplete(stepIndex, taskIndex)}
                            sx={{
                              color: step.color,
                              '&.Mui-checked': {
                                color: step.color
                              }
                            }}
                          />
                        }
                        label={
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              textDecoration: isTaskCompleted(stepIndex, taskIndex) ? 'line-through' : 'none',
                              opacity: isTaskCompleted(stepIndex, taskIndex) ? 0.6 : 1
                            }}
                          >
                            {task}
                          </Typography>
                        }
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Professional Resources */}
      <Typography variant="h4" sx={{ fontWeight: 700, mt: 5, mb: 3 }}>
        Professional Support Options
      </Typography>

      <Grid container spacing={3}>
        {professionalResources.map((resource, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card
                sx={{
                  height: '100%',
                  cursor: 'pointer',
                  background: darkMode 
                    ? 'rgba(30,30,40,0.95)' 
                    : 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: darkMode 
                    ? '1px solid rgba(255,255,255,0.1)' 
                    : '1px solid rgba(0,0,0,0.05)',
                  borderRadius: 3,
                  '&:hover': {
                    boxShadow: darkMode 
                      ? '0 20px 40px rgba(0,0,0,0.3)' 
                      : '0 20px 40px rgba(0,0,0,0.1)'
                  },
                  transition: 'all 0.3s ease'
                }}
                onClick={() => window.open(resource.url, '_blank')}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      background: `${resource.color}20`,
                      color: resource.color,
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {resource.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {resource.title}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
                    {resource.description}
                  </Typography>
                  <Button
                    variant="text"
                    endIcon={<ArrowForward />}
                    sx={{
                      color: resource.color,
                      fontWeight: 600
                    }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Encouragement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Paper
          sx={{
            p: 4,
            mt: 5,
            textAlign: 'center',
            background: darkMode 
              ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))'
              : 'linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(139, 92, 246, 0.05))',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            borderRadius: 3
          }}
        >
          <Star sx={{ fontSize: 48, color: '#f59e0b', mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            You're Taking Important Steps
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}>
            Remember, healing is not linear. Some days will be harder than others, and that's okay. 
            Every small step you take is progress. Be patient and kind to yourself on this journey.
          </Typography>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default NextStepsPage;
