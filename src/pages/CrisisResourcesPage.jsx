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
  IconButton,
  Alert,
  Divider,
  Link
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  LocalHospital,
  Phone,
  Message,
  Language,
  Emergency,
  Psychology,
  Favorite,
  Group,
  Info,
  Warning,
  CheckCircle,
  ArrowForward,
  Call,
  Chat,
  Public
} from '@mui/icons-material';

const CrisisResourcesPage = ({ darkMode }) => {
  const [expandedCard, setExpandedCard] = useState(null);

  const emergencyContacts = [
    {
      id: 'suicide-prevention',
      title: 'National Suicide Prevention Lifeline',
      description: '24/7 free and confidential support for people in distress',
      phone: '988',
      text: 'Text "HELLO" to 741741',
      website: 'https://988lifeline.org',
      color: '#ef4444',
      icon: <Emergency />,
      available: '24/7',
      languages: ['English', 'Spanish'],
      services: ['Phone', 'Chat', 'Text']
    },
    {
      id: 'crisis-text',
      title: 'Crisis Text Line',
      description: 'Free 24/7 support via text message',
      phone: null,
      text: 'Text "HELLO" to 741741',
      website: 'https://www.crisistextline.org',
      color: '#f59e0b',
      icon: <Message />,
      available: '24/7',
      languages: ['English', 'Spanish'],
      services: ['Text']
    },
    {
      id: 'samhsa',
      title: 'SAMHSA National Helpline',
      description: 'Treatment referral and information service',
      phone: '1-800-662-4357',
      text: null,
      website: 'https://www.samhsa.gov',
      color: '#6366f1',
      icon: <Psychology />,
      available: '24/7',
      languages: ['English', 'Spanish'],
      services: ['Phone']
    },
    {
      id: 'veterans',
      title: 'Veterans Crisis Line',
      description: 'Support for veterans and their families',
      phone: '988 (Press 1)',
      text: 'Text 838255',
      website: 'https://www.veteranscrisisline.net',
      color: '#10b981',
      icon: <Favorite />,
      available: '24/7',
      languages: ['English', 'Spanish'],
      services: ['Phone', 'Chat', 'Text']
    }
  ];

  const supportResources = [
    {
      title: 'NAMI (National Alliance on Mental Illness)',
      description: 'Education, support, and advocacy for mental health',
      phone: '1-800-950-6264',
      website: 'https://www.nami.org',
      icon: <Group />,
      color: '#8b5cf6'
    },
    {
      title: 'Mental Health America',
      description: 'Screening tools and resources for mental health',
      phone: null,
      website: 'https://www.mhanational.org',
      icon: <Psychology />,
      color: '#ec4899'
    },
    {
      title: 'Anxiety and Depression Association',
      description: 'Resources for anxiety and depression support',
      phone: null,
      website: 'https://adaa.org',
      icon: <Favorite />,
      color: '#6366f1'
    }
  ];

  const copingStrategies = [
    {
      title: 'Immediate Grounding',
      steps: [
        'Take 5 deep breaths',
        'Name 5 things you can see',
        'Touch 4 different textures',
        'Listen for 3 sounds',
        'Notice 2 scents'
      ],
      icon: '🌿',
      color: '#10b981'
    },
    {
      title: 'Reach Out',
      steps: [
        'Call a trusted friend or family member',
        'Text a crisis line',
        'Join an online support group',
        'Contact your therapist',
        'Visit a safe space'
      ],
      icon: '🤝',
      color: '#6366f1'
    },
    {
      title: 'Self-Care Actions',
      steps: [
        'Drink water',
        'Eat a small snack',
        'Take a warm shower',
        'Go for a short walk',
        'Listen to calming music'
      ],
      icon: '💙',
      color: '#ec4899'
    }
  ];

  return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: 1200, 
      mx: 'auto', 
      p: 3,
      minHeight: '100vh'
    }}>
      {/* Emergency Alert */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Alert 
          severity="error" 
          icon={<Emergency />}
          sx={{ 
            mb: 4,
            borderRadius: 3,
            background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05))',
            border: '2px solid rgba(239, 68, 68, 0.3)',
            '& .MuiAlert-icon': {
              fontSize: 32
            }
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            If you're in immediate danger, call 911
          </Typography>
          <Typography variant="body2">
            For mental health crisis support, call or text 988 (Suicide & Crisis Lifeline) - Available 24/7
          </Typography>
        </Alert>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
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
                Crisis Resources
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                You're not alone. Help is available 24/7
              </Typography>
            </Box>
            <LocalHospital sx={{ fontSize: 64, color: '#ef4444', opacity: 0.7 }} />
          </Box>
        </Paper>
      </motion.div>

      {/* Emergency Contacts */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Immediate Crisis Support
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {emergencyContacts.map((contact, index) => (
          <Grid item xs={12} md={6} key={contact.id}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card
                sx={{
                  height: '100%',
                  background: darkMode 
                    ? 'rgba(30,30,40,0.95)' 
                    : 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(20px)',
                  border: `2px solid ${contact.color}40`,
                  borderRadius: 3,
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    border: `2px solid ${contact.color}60`,
                    boxShadow: `0 20px 40px ${contact.color}30`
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
                    background: contact.color
                  }}
                />

                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        background: `${contact.color}20`,
                        color: contact.color
                      }}
                    >
                      {contact.icon}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
                        {contact.title}
                      </Typography>
                      <Chip
                        label={contact.available}
                        size="small"
                        sx={{
                          background: `${contact.color}20`,
                          color: contact.color,
                          fontWeight: 600,
                          fontSize: '0.7rem'
                        }}
                      />
                    </Box>
                  </Stack>

                  <Typography variant="body2" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.6 }}>
                    {contact.description}
                  </Typography>

                  <Stack spacing={2}>
                    {contact.phone && (
                      <Button
                        variant="contained"
                        startIcon={<Phone />}
                        href={`tel:${contact.phone.replace(/[^0-9]/g, '')}`}
                        sx={{
                          background: contact.color,
                          borderRadius: 2,
                          fontWeight: 600,
                          fontSize: '1.1rem',
                          py: 1.5,
                          '&:hover': {
                            background: contact.color,
                            filter: 'brightness(1.1)',
                            transform: 'translateY(-2px)',
                            boxShadow: `0 8px 25px ${contact.color}40`
                          },
                          transition: 'all 0.3s ease'
                        }}
                      >
                        Call {contact.phone}
                      </Button>
                    )}

                    {contact.text && (
                      <Button
                        variant="outlined"
                        startIcon={<Message />}
                        sx={{
                          borderColor: contact.color,
                          color: contact.color,
                          borderRadius: 2,
                          fontWeight: 600,
                          '&:hover': {
                            borderColor: contact.color,
                            background: `${contact.color}10`
                          }
                        }}
                      >
                        {contact.text}
                      </Button>
                    )}

                    <Button
                      variant="text"
                      startIcon={<Language />}
                      href={contact.website}
                      target="_blank"
                      sx={{
                        color: contact.color,
                        borderRadius: 2,
                        fontWeight: 600
                      }}
                    >
                      Visit Website
                    </Button>
                  </Stack>

                  <Divider sx={{ my: 2 }} />

                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                    {contact.services.map((service, idx) => (
                      <Chip
                        key={idx}
                        label={service}
                        size="small"
                        sx={{
                          background: 'rgba(99, 102, 241, 0.1)',
                          color: 'var(--primary-500)',
                          fontSize: '0.7rem'
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Coping Strategies */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Immediate Coping Strategies
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {copingStrategies.map((strategy, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
            >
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
                  borderRadius: 3
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                    <Typography variant="h2" sx={{ fontSize: '2.5rem' }}>
                      {strategy.icon}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {strategy.title}
                    </Typography>
                  </Stack>

                  <Stack spacing={1.5}>
                    {strategy.steps.map((step, idx) => (
                      <Stack key={idx} direction="row" alignItems="flex-start" spacing={1.5}>
                        <CheckCircle sx={{ color: strategy.color, fontSize: 20, mt: 0.3 }} />
                        <Typography variant="body2" sx={{ flex: 1, lineHeight: 1.6 }}>
                          {step}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Additional Resources */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Additional Support Resources
      </Typography>

      <Grid container spacing={3}>
        {supportResources.map((resource, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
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
                  '&:hover': {
                    boxShadow: darkMode 
                      ? '0 20px 40px rgba(0,0,0,0.3)' 
                      : '0 20px 40px rgba(0,0,0,0.1)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      background: `${resource.color}20`,
                      color: resource.color,
                      mb: 2
                    }}
                  >
                    {resource.icon}
                  </Avatar>

                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {resource.title}
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.6 }}>
                    {resource.description}
                  </Typography>

                  <Stack spacing={1}>
                    {resource.phone && (
                      <Button
                        variant="outlined"
                        startIcon={<Phone />}
                        href={`tel:${resource.phone.replace(/[^0-9]/g, '')}`}
                        sx={{
                          borderColor: resource.color,
                          color: resource.color,
                          borderRadius: 2,
                          fontWeight: 600,
                          '&:hover': {
                            borderColor: resource.color,
                            background: `${resource.color}10`
                          }
                        }}
                      >
                        {resource.phone}
                      </Button>
                    )}

                    <Button
                      variant="text"
                      endIcon={<ArrowForward />}
                      href={resource.website}
                      target="_blank"
                      sx={{
                        color: resource.color,
                        borderRadius: 2,
                        fontWeight: 600,
                        justifyContent: 'flex-start'
                      }}
                    >
                      Visit Website
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Important Note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <Paper
          sx={{
            p: 3,
            mt: 5,
            background: darkMode 
              ? 'rgba(99, 102, 241, 0.1)' 
              : 'rgba(99, 102, 241, 0.05)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            borderRadius: 3
          }}
        >
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Info sx={{ color: 'var(--primary-500)', fontSize: 32 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'var(--primary-500)' }}>
                Remember: You Are Not Alone
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9, lineHeight: 1.6 }}>
                These resources are here to support you. Reaching out for help is a sign of strength, not weakness. 
                If you're struggling, please don't hesitate to contact any of these services. They are staffed by 
                trained professionals who care and want to help.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default CrisisResourcesPage;
