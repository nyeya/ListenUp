import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  Stack,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Tabs,
  Tab
} from '@mui/material';
import {
  SelfImprovement,
  PlayArrow,
  Pause,
  Stop,
  Timer,
  Air,
  Spa,
  LocalFlorist,
  Favorite,
  FitnessCenter
} from '@mui/icons-material';

const ExercisesPage = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isExerciseActive, setIsExerciseActive] = useState(false);
  const [exerciseTimer, setExerciseTimer] = useState(0);
  const [exerciseProgress, setExerciseProgress] = useState(0);
  const [completedExercises, setCompletedExercises] = useState([]);
  
  // Phase-specific states
  const [currentPhase, setCurrentPhase] = useState(null);
  const [phaseTimer, setPhaseTimer] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);

  const exerciseCategories = [
    { id: 'breathing', label: 'Breathing', icon: <Air />, color: '#6366f1' },
    { id: 'mindfulness', label: 'Mindfulness', icon: <Spa />, color: '#10b981' },
    { id: 'grounding', label: 'Grounding', icon: <LocalFlorist />, color: '#8b5cf6' },
    { id: 'gratitude', label: 'Gratitude', icon: <Favorite />, color: '#ec4899' },
    { id: 'movement', label: 'Movement', icon: <FitnessCenter />, color: '#f59e0b' }
  ];

  const exercises = {
    breathing: [
      {
        id: 'box-breathing',
        title: 'Box Breathing',
        description: 'Breathe in for 4, hold for 4, out for 4, hold for 4',
        duration: 300,
        difficulty: 'Beginner',
        benefits: ['Reduces anxiety', 'Improves focus', 'Calms nervous system'],
        instructions: [
          'Sit comfortably with your back straight',
          'Breathe in through your nose for 4 counts',
          'Hold your breath for 4 counts',
          'Exhale through your mouth for 4 counts',
          'Hold empty for 4 counts',
          'Repeat the cycle'
        ],
        type: 'breathing',
        phases: [
          { name: 'Inhale', duration: 4, instruction: 'Breathe in slowly through your nose' },
          { name: 'Hold', duration: 4, instruction: 'Hold your breath gently' },
          { name: 'Exhale', duration: 4, instruction: 'Breathe out slowly through your mouth' },
          { name: 'Hold', duration: 4, instruction: 'Hold your breath gently' }
        ]
      },
      {
        id: '478-breathing',
        title: '4-7-8 Breathing',
        description: 'Inhale for 4, hold for 7, exhale for 8',
        duration: 240,
        difficulty: 'Intermediate',
        benefits: ['Promotes sleep', 'Reduces stress', 'Lowers heart rate'],
        instructions: [
          'Place tongue tip behind upper front teeth',
          'Exhale completely through mouth',
          'Inhale through nose for 4 counts',
          'Hold breath for 7 counts',
          'Exhale through mouth for 8 counts',
          'Repeat 3-4 cycles'
        ],
        type: 'breathing',
        phases: [
          { name: 'Inhale', duration: 4, instruction: 'Breathe in through your nose' },
          { name: 'Hold', duration: 7, instruction: 'Hold your breath' },
          { name: 'Exhale', duration: 8, instruction: 'Breathe out slowly through your mouth' }
        ]
      }
    ],
    mindfulness: [
      {
        id: 'body-scan',
        title: 'Body Scan Meditation',
        description: 'Systematically focus on different parts of your body',
        duration: 600,
        difficulty: 'Beginner',
        benefits: ['Increases body awareness', 'Reduces tension', 'Promotes relaxation'],
        instructions: [
          'Lie down comfortably',
          'Close your eyes and breathe naturally',
          'Start with your toes, notice any sensations',
          'Slowly move attention up through your body',
          'Spend 30 seconds on each body part',
          'End at the top of your head'
        ],
        type: 'guided',
        phases: [
          { name: 'Toes & Feet', duration: 60, instruction: 'Focus on sensations in your toes and feet' },
          { name: 'Lower Legs', duration: 60, instruction: 'Notice your calves and shins' },
          { name: 'Upper Legs', duration: 60, instruction: 'Feel your thighs and knees' },
          { name: 'Hips & Pelvis', duration: 60, instruction: 'Observe sensations in your hips' },
          { name: 'Abdomen', duration: 60, instruction: 'Notice your belly rising and falling' },
          { name: 'Chest', duration: 60, instruction: 'Feel your chest and ribcage' },
          { name: 'Arms & Hands', duration: 60, instruction: 'Sense your arms, hands, and fingers' },
          { name: 'Shoulders & Neck', duration: 60, instruction: 'Notice any tension in shoulders and neck' },
          { name: 'Face & Head', duration: 60, instruction: 'Feel your face, jaw, and scalp' },
          { name: 'Whole Body', duration: 60, instruction: 'Sense your entire body as one' }
        ]
      },
      {
        id: 'loving-kindness',
        title: 'Loving-Kindness Meditation',
        description: 'Send positive thoughts to yourself and others',
        duration: 480,
        difficulty: 'Intermediate',
        benefits: ['Increases compassion', 'Reduces negative emotions', 'Improves relationships'],
        instructions: [
          'Sit comfortably and close your eyes',
          'Start by sending love to yourself',
          'Repeat: "May I be happy, may I be healthy"',
          'Extend to loved ones, then neutral people',
          'Finally include difficult people',
          'End with all beings everywhere'
        ],
        type: 'guided',
        phases: [
          { name: 'Self', duration: 90, instruction: 'May I be happy, healthy, and at peace' },
          { name: 'Loved One', duration: 90, instruction: 'May you be happy, healthy, and at peace' },
          { name: 'Neutral Person', duration: 90, instruction: 'Extend kindness to someone neutral' },
          { name: 'Difficult Person', duration: 90, instruction: 'Wish well to someone challenging' },
          { name: 'All Beings', duration: 120, instruction: 'May all beings everywhere be at peace' }
        ]
      }
    ],
    grounding: [
      {
        id: '54321-technique',
        title: '5-4-3-2-1 Grounding',
        description: 'Use your senses to connect with the present moment',
        duration: 180,
        difficulty: 'Beginner',
        benefits: ['Reduces anxiety', 'Increases present-moment awareness', 'Stops rumination'],
        instructions: [
          'Name 5 things you can see',
          'Name 4 things you can touch',
          'Name 3 things you can hear',
          'Name 2 things you can smell',
          'Name 1 thing you can taste',
          'Take deep breaths between each step'
        ],
        type: 'guided',
        phases: [
          { name: 'See (5)', duration: 40, instruction: 'Name 5 things you can see around you' },
          { name: 'Touch (4)', duration: 35, instruction: 'Name 4 things you can touch' },
          { name: 'Hear (3)', duration: 30, instruction: 'Name 3 things you can hear' },
          { name: 'Smell (2)', duration: 35, instruction: 'Name 2 things you can smell' },
          { name: 'Taste (1)', duration: 40, instruction: 'Name 1 thing you can taste' }
        ]
      }
    ],
    gratitude: [
      {
        id: 'gratitude-reflection',
        title: 'Gratitude Reflection',
        description: 'Reflect on things you\'re grateful for',
        duration: 300,
        difficulty: 'Beginner',
        benefits: ['Improves mood', 'Increases life satisfaction', 'Builds resilience'],
        instructions: [
          'Think of 3 things you\'re grateful for today',
          'For each item, reflect on why you\'re grateful',
          'Notice how gratitude feels in your body',
          'Consider sharing gratitude with someone',
          'Write down your reflections if helpful'
        ],
        type: 'guided',
        phases: [
          { name: 'First Gratitude', duration: 90, instruction: 'Think of one thing you\'re grateful for' },
          { name: 'Second Gratitude', duration: 90, instruction: 'Reflect on another blessing' },
          { name: 'Third Gratitude', duration: 90, instruction: 'Consider a third thing that brings joy' },
          { name: 'Integration', duration: 30, instruction: 'Feel the warmth of gratitude' }
        ]
      }
    ],
    movement: [
      {
        id: 'gentle-stretching',
        title: 'Gentle Stretching',
        description: 'Simple stretches to release tension',
        duration: 420,
        difficulty: 'Beginner',
        benefits: ['Releases muscle tension', 'Improves circulation', 'Boosts energy'],
        instructions: [
          'Start with neck rolls - 5 each direction',
          'Shoulder shrugs - 10 repetitions',
          'Arm circles - 10 forward, 10 backward',
          'Gentle spinal twists while seated',
          'Ankle circles - 10 each direction',
          'Deep breathing throughout'
        ],
        type: 'guided',
        phases: [
          { name: 'Neck Rolls', duration: 60, instruction: 'Gentle neck rolls, 5 each direction' },
          { name: 'Shoulder Shrugs', duration: 60, instruction: '10 shoulder shrugs' },
          { name: 'Arm Circles', duration: 90, instruction: '10 forward, 10 backward' },
          { name: 'Spinal Twists', duration: 90, instruction: 'Gentle seated twists' },
          { name: 'Ankle Circles', duration: 60, instruction: '10 circles each direction' },
          { name: 'Cool Down', duration: 60, instruction: 'Deep breathing and relaxation' }
        ]
      }
    ]
  };

  // Main exercise timer
  useEffect(() => {
    let interval;
    if (isExerciseActive && selectedExercise) {
      interval = setInterval(() => {
        setExerciseTimer(prev => {
          const newTime = prev + 1;
          const progress = (newTime / selectedExercise.duration) * 100;
          setExerciseProgress(Math.min(progress, 100));
          
          if (newTime >= selectedExercise.duration) {
            handleCompleteExercise();
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isExerciseActive, selectedExercise]);

  // Phase timer for breathing and guided exercises
  useEffect(() => {
    if (isExerciseActive && selectedExercise?.phases) {
      // Calculate current phase based on elapsed time
      const totalCycleTime = selectedExercise.phases.reduce((sum, p) => sum + p.duration, 0);
      
      // For breathing exercises, cycle through phases
      if (selectedExercise.type === 'breathing') {
        const cyclePosition = exerciseTimer % totalCycleTime;
        let elapsed = 0;
        let phaseIndex = 0;
        
        for (let i = 0; i < selectedExercise.phases.length; i++) {
          if (cyclePosition >= elapsed && cyclePosition < elapsed + selectedExercise.phases[i].duration) {
            phaseIndex = i;
            break;
          }
          elapsed += selectedExercise.phases[i].duration;
        }
        
        setCurrentPhase(selectedExercise.phases[phaseIndex]);
        
        // Calculate time within current phase
        const phaseStartTime = selectedExercise.phases.slice(0, phaseIndex).reduce((sum, p) => sum + p.duration, 0);
        const timeInPhase = cyclePosition - phaseStartTime;
        setPhaseTimer(timeInPhase);
        
        setCycleCount(Math.floor(exerciseTimer / totalCycleTime) + 1);
      } else {
        // For guided exercises, progress linearly through phases
        let elapsed = 0;
        let phaseIndex = 0;
        
        for (let i = 0; i < selectedExercise.phases.length; i++) {
          if (exerciseTimer >= elapsed && exerciseTimer < elapsed + selectedExercise.phases[i].duration) {
            phaseIndex = i;
            break;
          }
          elapsed += selectedExercise.phases[i].duration;
        }
        
        setCurrentPhase(selectedExercise.phases[phaseIndex]);
        
        // Calculate time within current phase
        const phaseStartTime = selectedExercise.phases.slice(0, phaseIndex).reduce((sum, p) => sum + p.duration, 0);
        const timeInPhase = exerciseTimer - phaseStartTime;
        setPhaseTimer(timeInPhase);
      }
    }
  }, [isExerciseActive, selectedExercise, exerciseTimer]);

  const handleStartExercise = (exercise) => {
    setSelectedExercise(exercise);
    setIsExerciseActive(true);
    setExerciseTimer(0);
    setExerciseProgress(0);
    setPhaseTimer(0);
    setCycleCount(0);
    if (exercise.phases) {
      setCurrentPhase(exercise.phases[0]);
    }
  };

  const handlePauseExercise = () => {
    setIsExerciseActive(false);
  };

  const handleResumeExercise = () => {
    setIsExerciseActive(true);
  };

  const handleStopExercise = () => {
    setIsExerciseActive(false);
    setSelectedExercise(null);
    setExerciseTimer(0);
    setExerciseProgress(0);
    setPhaseTimer(0);
    setCurrentPhase(null);
    setCycleCount(0);
  };

  const handleCompleteExercise = () => {
    if (selectedExercise) {
      const completedExercise = {
        ...selectedExercise,
        completedAt: new Date().toISOString(),
        duration: exerciseTimer
      };
      
      setCompletedExercises(prev => [...prev, completedExercise]);
    }
    
    setIsExerciseActive(false);
    setSelectedExercise(null);
    setExerciseTimer(0);
    setExerciseProgress(0);
    setPhaseTimer(0);
    setCurrentPhase(null);
    setCycleCount(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Beginner': '#10b981',
      'Intermediate': '#f59e0b',
      'Advanced': '#ef4444'
    };
    return colors[difficulty] || '#94a3b8';
  };

  const getPhaseProgress = () => {
    if (!currentPhase) return 0;
    return (phaseTimer / currentPhase.duration) * 100;
  };

  const getPhaseColor = (phaseName) => {
    const colors = {
      'Inhale': '#3b82f6',
      'Exhale': '#10b981',
      'Hold': '#f59e0b',
      'Rest': '#8b5cf6'
    };
    return colors[phaseName] || exerciseCategories[activeTab]?.color;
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
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1
              }}
            >
              Wellness Exercises
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
              Guided exercises for mental and emotional well-being
            </Typography>
          </Box>
          <SelfImprovement sx={{ fontSize: 64, color: '#6366f1', opacity: 0.7 }} />
        </Box>

        {/* Quick Stats */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Card sx={{ 
              background: 'rgba(16, 185, 129, 0.1)', 
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: 2
            }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" sx={{ color: '#10b981', fontWeight: 700 }}>
                  {completedExercises.length}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Completed Today
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card sx={{ 
              background: 'rgba(99, 102, 241, 0.1)', 
              border: '1px solid rgba(99, 102, 241, 0.2)',
              borderRadius: 2
            }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" sx={{ color: '#6366f1', fontWeight: 700 }}>
                  {Math.floor(completedExercises.reduce((acc, ex) => acc + ex.duration, 0) / 60)}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Minutes Practiced
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card sx={{ 
              background: 'rgba(236, 72, 153, 0.1)', 
              border: '1px solid rgba(236, 72, 153, 0.2)',
              borderRadius: 2
            }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" sx={{ color: '#ec4899', fontWeight: 700 }}>
                  7
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Day Streak
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>

      {/* Category Tabs */}
      <Paper
        sx={{
          mb: 4,
          background: darkMode 
            ? 'rgba(30,30,40,0.95)' 
            : 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          border: darkMode 
            ? '1px solid rgba(255,255,255,0.1)' 
            : '1px solid rgba(0,0,0,0.05)',
          borderRadius: 3,
          overflow: 'hidden'
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              minHeight: 72,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '1rem'
            }
          }}
        >
          {exerciseCategories.map((category) => (
            <Tab
              key={category.id}
              label={
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      background: `${category.color}20`,
                      color: category.color
                    }}
                  >
                    {category.icon}
                  </Avatar>
                  <span>{category.label}</span>
                </Stack>
              }
            />
          ))}
        </Tabs>
      </Paper>

      {/* Exercises Grid */}
      <Grid container spacing={3}>
        {exercises[exerciseCategories[activeTab]?.id]?.map((exercise, index) => (
          <Grid item xs={12} md={6} lg={4} key={exercise.id}>
            <Card
              sx={{
                height: '100%',
                background: darkMode 
                  ? 'rgba(30,30,40,0.95)' 
                  : 'rgba(255,255,255,0.95)',
                backdropFilter: 'blur(20px)',
                border: darkMode 
                  ? '1px solid rgba(255,255,255,0.1)' 
                  : '1px solid rgba(0,0,0,0.05)',
                borderRadius: 3,
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  boxShadow: darkMode 
                    ? '0 20px 40px rgba(0,0,0,0.3)' 
                    : '0 20px 40px rgba(0,0,0,0.1)',
                  transform: 'translateY(-4px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 4,
                  background: exerciseCategories[activeTab]?.color
                }}
              />

              <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {exercise.title}
                  </Typography>
                  <Chip
                    label={exercise.difficulty}
                    size="small"
                    sx={{
                      background: `${getDifficultyColor(exercise.difficulty)}20`,
                      color: getDifficultyColor(exercise.difficulty),
                      fontWeight: 600
                    }}
                  />
                </Box>

                <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
                  {exercise.description}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                  <Chip
                    icon={<Timer />}
                    label={formatTime(exercise.duration)}
                    size="small"
                    variant="outlined"
                  />
                </Stack>

                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Benefits:
                  </Typography>
                  <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                    {exercise.benefits.slice(0, 2).map((benefit, idx) => (
                      <Chip
                        key={idx}
                        label={benefit}
                        size="small"
                        sx={{
                          background: 'rgba(99, 102, 241, 0.1)',
                          color: '#6366f1',
                          fontSize: '0.7rem'
                        }}
                      />
                    ))}
                  </Stack>
                </Box>

                <Button
                  variant="contained"
                  startIcon={<PlayArrow />}
                  onClick={() => handleStartExercise(exercise)}
                  sx={{
                    mt: 'auto',
                    background: `linear-gradient(135deg, ${exerciseCategories[activeTab]?.color}, #6366f1)`,
                    borderRadius: 2,
                    fontWeight: 600,
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: `0 8px 25px ${exerciseCategories[activeTab]?.color}30`
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Start Exercise
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Exercise Dialog */}
      <Dialog
        open={!!selectedExercise}
        onClose={handleStopExercise}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: darkMode 
              ? 'rgba(15, 23, 42, 0.95)' 
              : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: darkMode 
              ? '1px solid rgba(255,255,255,0.1)' 
              : '1px solid rgba(0,0,0,0.05)',
            borderRadius: 3
          }
        }}
      >
        {selectedExercise && (
          <>
            <DialogTitle>
              <Stack spacing={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {selectedExercise.title}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: '#6366f1' }}>
                    {formatTime(exerciseTimer)}
                  </Typography>
                </Stack>
                
                {/* Total Progress */}
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.7, mb: 0.5, display: 'block' }}>
                    Total Progress
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={exerciseProgress}
                    sx={{
                      height: 8,
                      borderRadius: 4,
                      '& .MuiLinearProgress-bar': {
                        background: `linear-gradient(90deg, ${exerciseCategories[activeTab]?.color}, #6366f1)`
                      }
                    }}
                  />
                </Box>

                {/* Phase Indicator */}
                {currentPhase && (
                  <Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.5 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: getPhaseColor(currentPhase.name) }}>
                        {currentPhase.name}
                        {selectedExercise.type === 'breathing' && ` - Cycle ${cycleCount}`}
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 700, color: getPhaseColor(currentPhase.name) }}>
                        {Math.max(0, currentPhase.duration - Math.floor(phaseTimer))}s
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={getPhaseProgress()}
                      sx={{
                        height: 12,
                        borderRadius: 6,
                        background: `${getPhaseColor(currentPhase.name)}20`,
                        '& .MuiLinearProgress-bar': {
                          background: getPhaseColor(currentPhase.name),
                          borderRadius: 6
                        }
                      }}
                    />
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        mt: 2, 
                        textAlign: 'center', 
                        fontWeight: 500,
                        fontSize: '1.1rem',
                        color: getPhaseColor(currentPhase.name)
                      }}
                    >
                      {currentPhase.instruction}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </DialogTitle>

            <DialogContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Instructions:
              </Typography>
              <Stack spacing={1}>
                {selectedExercise.instructions.map((instruction, index) => (
                  <Stack key={index} direction="row" alignItems="center" spacing={2}>
                    <Avatar
                      sx={{
                        width: 24,
                        height: 24,
                        background: '#6366f1',
                        fontSize: '0.8rem'
                      }}
                    >
                      {index + 1}
                    </Avatar>
                    <Typography variant="body1">{instruction}</Typography>
                  </Stack>
                ))}
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 3 }}>
              <Button onClick={handleStopExercise} sx={{ borderRadius: 2 }}>
                Stop
              </Button>
              {isExerciseActive ? (
                <Button
                  onClick={handlePauseExercise}
                  variant="contained"
                  startIcon={<Pause />}
                  sx={{ borderRadius: 2 }}
                >
                  Pause
                </Button>
              ) : (
                <Button
                  onClick={handleResumeExercise}
                  variant="contained"
                  startIcon={<PlayArrow />}
                  sx={{ borderRadius: 2 }}
                >
                  {exerciseTimer > 0 ? 'Resume' : 'Start'}
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default ExercisesPage;