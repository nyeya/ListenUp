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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Chip,
  Divider
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  HelpOutline,
  ExpandMore,
  QuestionAnswer,
  VideoLibrary,
  MenuBook,
  Email,
  Phone,
  Chat,
  BugReport,
  Feedback,
  School,
  Psychology,
  SelfImprovement,
  LocalFlorist,
  Favorite,
  Send,
  CheckCircle,
  EmojiEmotions
} from '@mui/icons-material';

const HelpSupportPage = ({ darkMode }) => {
  const [expanded, setExpanded] = useState('faq1');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const quickHelp = [
    {
      title: 'Getting Started',
      description: 'Learn the basics of using ListenUp',
      icon: <School />,
      color: '#6366f1',
      action: 'View Guide'
    },
    {
      title: 'Video Tutorials',
      description: 'Watch step-by-step video guides',
      icon: <VideoLibrary />,
      color: '#10b981',
      action: 'Watch Videos'
    },
    {
      title: 'Documentation',
      description: 'Comprehensive feature documentation',
      icon: <MenuBook />,
      color: '#ec4899',
      action: 'Read Docs'
    },
    {
      title: 'Contact Support',
      description: 'Get help from our support team',
      icon: <Email />,
      color: '#f59e0b',
      action: 'Contact Us'
    }
  ];

  const faqs = [
    {
      id: 'faq1',
      question: 'How do I track my mood?',
      answer: 'Navigate to the Mood Tracker from the dashboard or sidebar. Select the emoji that best represents your current mood, adjust the intensity slider, and optionally add notes about what\'s contributing to your feelings. Your mood will be saved automatically.',
      category: 'Mood Tracking',
      icon: <EmojiEmotions />,
      color: '#10b981'
    },
    {
      id: 'faq2',
      question: 'How does the AI chat work?',
      answer: 'Our AI chat uses emotion detection to understand your feelings and provide contextually appropriate responses. It analyzes your messages for emotional keywords and responds with empathy, coping strategies, and supportive guidance. All conversations are stored locally for your privacy.',
      category: 'AI Chat',
      icon: <Psychology />,
      color: '#6366f1'
    },
    {
      id: 'faq3',
      question: 'Is my data private and secure?',
      answer: 'Yes! All your data is stored locally on your device using browser localStorage. We don\'t send your personal information, conversations, or mood data to any external servers. You have full control over your data and can export or delete it at any time from Settings.',
      category: 'Privacy',
      icon: <CheckCircle />,
      color: '#10b981'
    },
    {
      id: 'faq4',
      question: 'How do I use the breathing exercises?',
      answer: 'Go to the Exercises page and select a breathing technique. Click "Start Exercise" to begin. Follow the on-screen instructions and timer. The app will guide you through each breath cycle. You can pause or stop at any time.',
      category: 'Exercises',
      icon: <SelfImprovement />,
      color: '#8b5cf6'
    },
    {
      id: 'faq5',
      question: 'Can I export my journal entries?',
      answer: 'Yes! Go to Settings > Data Management and click "Export All Data". This will download a JSON file containing all your journal entries, mood logs, conversations, and progress data. You can use this for backup or to share with your therapist.',
      category: 'Data Export',
      icon: <LocalFlorist />,
      color: '#ec4899'
    },
    {
      id: 'faq6',
      question: 'What should I do in a crisis?',
      answer: 'If you\'re in immediate danger, call 911. For mental health crisis support, call or text 988 (Suicide & Crisis Lifeline) available 24/7. You can also access our Crisis Resources page for additional hotlines and immediate coping strategies.',
      category: 'Crisis Support',
      icon: <Favorite />,
      color: '#ef4444'
    },
    {
      id: 'faq7',
      question: 'How do I set reminders?',
      answer: 'Go to Settings and scroll to "Reminder Times". You can set custom times for morning check-ins, exercise reminders, and evening reflections. Make sure notifications are enabled in your browser and in the app settings.',
      category: 'Reminders',
      icon: <CheckCircle />,
      color: '#f59e0b'
    },
    {
      id: 'faq8',
      question: 'Can I use ListenUp offline?',
      answer: 'Yes! ListenUp works offline since all data is stored locally. However, some features like accessing external resources or links will require an internet connection. Your core features (mood tracking, journaling, exercises) work fully offline.',
      category: 'Offline Use',
      icon: <CheckCircle />,
      color: '#6366f1'
    }
  ];

  const contactMethods = [
    {
      method: 'Email Support',
      value: 'support@listenup.app',
      icon: <Email />,
      color: '#6366f1',
      description: 'Response within 24 hours'
    },
    {
      method: 'Live Chat',
      value: 'Available 9 AM - 5 PM EST',
      icon: <Chat />,
      color: '#10b981',
      description: 'Instant support during business hours'
    },
    {
      method: 'Phone Support',
      value: '1-800-LISTEN-UP',
      icon: <Phone />,
      color: '#ec4899',
      description: 'Mon-Fri, 9 AM - 5 PM EST'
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
                Help & Support
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                We're here to help you get the most out of ListenUp
              </Typography>
            </Box>
            <HelpOutline sx={{ fontSize: 64, color: 'var(--primary-500)', opacity: 0.7 }} />
          </Box>
        </Paper>
      </motion.div>

      {/* Quick Help Cards */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Quick Help
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {quickHelp.map((item, index) => (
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
                  border: `2px solid ${item.color}40`,
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    border: `2px solid ${item.color}60`,
                    boxShadow: `0 12px 30px ${item.color}30`
                  }
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      background: `${item.color}20`,
                      color: item.color,
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {item.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
                    {item.description}
                  </Typography>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      background: item.color,
                      borderRadius: 2,
                      fontWeight: 600,
                      '&:hover': {
                        background: item.color,
                        filter: 'brightness(1.1)'
                      }
                    }}
                  >
                    {item.action}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* FAQs */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Frequently Asked Questions
      </Typography>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Paper
          sx={{
            mb: 5,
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
          {faqs.map((faq, index) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleAccordionChange(faq.id)}
              sx={{
                background: 'transparent',
                boxShadow: 'none',
                '&:before': { display: 'none' },
                borderBottom: index < faqs.length - 1 
                  ? `1px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'}` 
                  : 'none'
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore />}
                sx={{
                  '&:hover': {
                    background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'
                  }
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      background: `${faq.color}20`,
                      color: faq.color
                    }}
                  >
                    {faq.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {faq.question}
                    </Typography>
                    <Chip
                      label={faq.category}
                      size="small"
                      sx={{
                        mt: 0.5,
                        height: 20,
                        fontSize: '0.7rem',
                        background: `${faq.color}20`,
                        color: faq.color
                      }}
                    />
                  </Box>
                </Stack>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0, pl: 9 }}>
                <Typography variant="body1" sx={{ lineHeight: 1.8, opacity: 0.9 }}>
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Paper>
      </motion.div>

      {/* Contact Methods */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Contact Support
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {contactMethods.map((contact, index) => (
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
                  borderRadius: 3,
                  textAlign: 'center'
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      background: `${contact.color}20`,
                      color: contact.color,
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {contact.icon}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {contact.method}
                  </Typography>
                  <Typography variant="body1" sx={{ color: contact.color, fontWeight: 600, mb: 1 }}>
                    {contact.value}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.7 }}>
                    {contact.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Feedback Form */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Send Us Feedback
      </Typography>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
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
          <CardContent sx={{ p: 4 }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'rgba(99, 102, 241, 0.2)',
                  color: '#6366f1'
                }}
              >
                <Feedback />
              </Avatar>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  We'd Love Your Feedback
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  Help us improve ListenUp for everyone
                </Typography>
              </Box>
            </Stack>

            <TextField
              label="Your Feedback"
              multiline
              rows={5}
              value={feedbackMessage}
              onChange={(e) => setFeedbackMessage(e.target.value)}
              placeholder="Share your thoughts, suggestions, or report issues..."
              fullWidth
              sx={{ 
                mb: 2,
                '& .MuiOutlinedInput-root': { borderRadius: 2 }
              }}
            />

            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                startIcon={<Send />}
                disabled={!feedbackMessage.trim()}
                sx={{
                  background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
                  borderRadius: 2,
                  fontWeight: 600,
                  px: 3,
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Send Feedback
              </Button>
              <Button
                variant="outlined"
                startIcon={<BugReport />}
                sx={{
                  borderColor: '#ef4444',
                  color: '#ef4444',
                  borderRadius: 2,
                  fontWeight: 600
                }}
              >
                Report Bug
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </motion.div>

      {/* Additional Resources */}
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
          <Stack direction="row" spacing={2} alignItems="center">
            <QuestionAnswer sx={{ color: 'var(--primary-500)', fontSize: 32 }} />
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: 'var(--primary-500)' }}>
                Still Need Help?
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                Our support team is here for you. Don't hesitate to reach out through any of the contact methods above.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </motion.div>
    </Box>
  );
};

export default HelpSupportPage;
