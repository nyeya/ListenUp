import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Grid,
  Switch,
  FormControlLabel,
  Button,
  Stack,
  Paper,
  Avatar,
  Divider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Slider,
  TextField,
  IconButton,
  Chip
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Settings,
  Notifications,
  Palette,
  Language,
  Security,
  DataUsage,
  VolumeUp,
  Brightness4,
  Save,
  RestartAlt,
  Download,
  Delete,
  Lock,
  Public,
  Schedule,
  Email,
  Phone
} from '@mui/icons-material';

const SettingsPage = ({ darkMode, toggleTheme }) => {
  const [settings, setSettings] = useState({
    notifications: {
      enabled: true,
      dailyReminders: true,
      moodCheckIns: true,
      exerciseReminders: true,
      emailNotifications: false,
      pushNotifications: true
    },
    privacy: {
      dataCollection: true,
      analytics: false,
      shareProgress: false
    },
    preferences: {
      language: 'en',
      fontSize: 'medium',
      soundEffects: true,
      animations: true,
      autoSave: true
    },
    reminders: {
      morningCheckIn: '09:00',
      eveningReflection: '20:00',
      exerciseTime: '15:00'
    }
  });

  const handleToggle = (category, setting) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: !prev[category][setting]
      }
    }));
  };

  const handleChange = (category, setting, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
  };

  const handleSaveSettings = () => {
    localStorage.setItem('listenup_settings', JSON.stringify(settings));
    // Show success message
  };

  const handleResetSettings = () => {
    // Reset to defaults
  };

  const settingsSections = [
    {
      id: 'notifications',
      title: 'Notifications',
      icon: <Notifications />,
      color: '#6366f1',
      settings: [
        { key: 'enabled', label: 'Enable Notifications', type: 'switch' },
        { key: 'dailyReminders', label: 'Daily Wellness Reminders', type: 'switch' },
        { key: 'moodCheckIns', label: 'Mood Check-in Reminders', type: 'switch' },
        { key: 'exerciseReminders', label: 'Exercise Reminders', type: 'switch' },
        { key: 'emailNotifications', label: 'Email Notifications', type: 'switch' },
        { key: 'pushNotifications', label: 'Push Notifications', type: 'switch' }
      ]
    },
    {
      id: 'privacy',
      title: 'Privacy & Data',
      icon: <Security />,
      color: '#10b981',
      settings: [
        { key: 'dataCollection', label: 'Allow Anonymous Usage Data', type: 'switch' },
        { key: 'analytics', label: 'Share Analytics', type: 'switch' },
        { key: 'shareProgress', label: 'Share Progress with Therapist', type: 'switch' }
      ]
    },
    {
      id: 'preferences',
      title: 'Preferences',
      icon: <Palette />,
      color: '#ec4899',
      settings: [
        { key: 'language', label: 'Language', type: 'select', options: [
          { value: 'en', label: 'English' },
          { value: 'es', label: 'Spanish' },
          { value: 'fr', label: 'French' }
        ]},
        { key: 'fontSize', label: 'Font Size', type: 'select', options: [
          { value: 'small', label: 'Small' },
          { value: 'medium', label: 'Medium' },
          { value: 'large', label: 'Large' }
        ]},
        { key: 'soundEffects', label: 'Sound Effects', type: 'switch' },
        { key: 'animations', label: 'Animations', type: 'switch' },
        { key: 'autoSave', label: 'Auto-save Entries', type: 'switch' }
      ]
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
                Settings
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                Customize your ListenUp experience
              </Typography>
            </Box>
            <Settings sx={{ fontSize: 64, color: 'var(--primary-500)', opacity: 0.7 }} />
          </Box>

          {/* Quick Actions */}
          <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<Save />}
              onClick={handleSaveSettings}
              sx={{
                background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
                borderRadius: 2,
                fontWeight: 600,
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Save Changes
            </Button>
            <Button
              variant="outlined"
              startIcon={<RestartAlt />}
              onClick={handleResetSettings}
              sx={{
                borderColor: 'var(--primary-500)',
                color: 'var(--primary-500)',
                borderRadius: 2,
                fontWeight: 600
              }}
            >
              Reset to Defaults
            </Button>
          </Stack>
        </Paper>
      </motion.div>

      {/* Theme Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card
          sx={{
            mb: 3,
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
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    background: 'linear-gradient(135deg, #f59e0b, #ec4899)',
                    color: 'white'
                  }}
                >
                  <Brightness4 />
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    Dark Mode
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.7 }}>
                    {darkMode ? 'Currently using dark theme' : 'Currently using light theme'}
                  </Typography>
                </Box>
              </Stack>
              <Switch
                checked={darkMode}
                onChange={toggleTheme}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': {
                    color: 'var(--primary-500)'
                  },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    backgroundColor: 'var(--primary-500)'
                  }
                }}
              />
            </Stack>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 + sectionIndex * 0.1 }}
        >
          <Card
            sx={{
              mb: 3,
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
                background: section.color
              }}
            />

            <CardContent sx={{ p: 3 }}>
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                <Avatar
                  sx={{
                    width: 48,
                    height: 48,
                    background: `${section.color}20`,
                    color: section.color
                  }}
                >
                  {section.icon}
                </Avatar>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {section.title}
                </Typography>
              </Stack>

              <Stack spacing={2}>
                {section.settings.map((setting, index) => (
                  <Box key={setting.key}>
                    {index > 0 && <Divider sx={{ my: 2 }} />}
                    
                    {setting.type === 'switch' && (
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {setting.label}
                        </Typography>
                        <Switch
                          checked={settings[section.id][setting.key]}
                          onChange={() => handleToggle(section.id, setting.key)}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked': {
                              color: section.color
                            },
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                              backgroundColor: section.color
                            }
                          }}
                        />
                      </Stack>
                    )}

                    {setting.type === 'select' && (
                      <FormControl fullWidth>
                        <InputLabel>{setting.label}</InputLabel>
                        <Select
                          value={settings[section.id][setting.key]}
                          onChange={(e) => handleChange(section.id, setting.key, e.target.value)}
                          label={setting.label}
                          sx={{ borderRadius: 2 }}
                        >
                          {setting.options.map(option => (
                            <MenuItem key={option.value} value={option.value}>
                              {option.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </motion.div>
      ))}

      {/* Reminder Times */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Card
          sx={{
            mb: 3,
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
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'rgba(245, 158, 11, 0.2)',
                  color: '#f59e0b'
                }}
              >
                <Schedule />
              </Avatar>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Reminder Times
              </Typography>
            </Stack>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Morning Check-in"
                  type="time"
                  value={settings.reminders.morningCheckIn}
                  onChange={(e) => handleChange('reminders', 'morningCheckIn', e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Exercise Time"
                  type="time"
                  value={settings.reminders.exerciseTime}
                  onChange={(e) => handleChange('reminders', 'exerciseTime', e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Evening Reflection"
                  type="time"
                  value={settings.reminders.eveningReflection}
                  onChange={(e) => handleChange('reminders', 'eveningReflection', e.target.value)}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>

      {/* Data Management */}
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
          <CardContent sx={{ p: 3 }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
              <Avatar
                sx={{
                  width: 48,
                  height: 48,
                  background: 'rgba(239, 68, 68, 0.2)',
                  color: '#ef4444'
                }}
              >
                <DataUsage />
              </Avatar>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Data Management
              </Typography>
            </Stack>

            <Stack spacing={2}>
              <Button
                variant="outlined"
                startIcon={<Download />}
                sx={{
                  borderColor: 'var(--primary-500)',
                  color: 'var(--primary-500)',
                  borderRadius: 2,
                  fontWeight: 600,
                  justifyContent: 'flex-start'
                }}
              >
                Export All Data
              </Button>
              <Button
                variant="outlined"
                startIcon={<Delete />}
                sx={{
                  borderColor: '#ef4444',
                  color: '#ef4444',
                  borderRadius: 2,
                  fontWeight: 600,
                  justifyContent: 'flex-start',
                  '&:hover': {
                    borderColor: '#ef4444',
                    background: 'rgba(239, 68, 68, 0.05)'
                  }
                }}
              >
                Clear All Data (Cannot be undone)
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </motion.div>
    </Box>
  );
};

export default SettingsPage;
