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
  TextField,
  Chip,
  IconButton,
  Divider,
  LinearProgress
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  AccountCircle,
  Edit,
  Save,
  Cancel,
  Email,
  Phone,
  Cake,
  LocationOn,
  Work,
  Favorite,
  EmojiEmotions,
  TrendingUp,
  Star,
  LocalFlorist,
  Psychology,
  SelfImprovement,
  PhotoCamera
} from '@mui/icons-material';

const ProfilePage = ({ darkMode }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Friend',
    email: 'user@example.com',
    phone: '',
    birthday: '',
    location: '',
    occupation: '',
    bio: 'Taking care of my mental health, one day at a time.',
    interests: ['Meditation', 'Journaling', 'Mindfulness', 'Yoga'],
    goals: ['Daily mood tracking', 'Weekly therapy sessions', 'Morning meditation']
  });

  const [editedProfile, setEditedProfile] = useState({ ...profile });

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile({ ...profile });
  };

  const handleSave = () => {
    setProfile({ ...editedProfile });
    setIsEditing(false);
    // Save to localStorage or backend
  };

  const handleCancel = () => {
    setEditedProfile({ ...profile });
    setIsEditing(false);
  };

  const stats = [
    {
      label: 'Days Active',
      value: '45',
      icon: <TrendingUp />,
      color: '#6366f1',
      change: '+5 this week'
    },
    {
      label: 'Mood Entries',
      value: '38',
      icon: <EmojiEmotions />,
      color: '#10b981',
      change: '84% completion'
    },
    {
      label: 'Journal Entries',
      value: '27',
      icon: <LocalFlorist />,
      color: '#ec4899',
      change: '3 this week'
    },
    {
      label: 'Exercises Done',
      value: '52',
      icon: <SelfImprovement />,
      color: '#f59e0b',
      change: '12 this week'
    }
  ];

  const achievements = [
    { title: '7-Day Streak', icon: '🔥', color: '#ef4444', unlocked: true },
    { title: 'First Journal', icon: '📝', color: '#ec4899', unlocked: true },
    { title: 'Mindful Master', icon: '🧘', color: '#8b5cf6', unlocked: true },
    { title: '30-Day Warrior', icon: '⚡', color: '#f59e0b', unlocked: false },
    { title: 'Mood Tracker', icon: '😊', color: '#10b981', unlocked: true },
    { title: 'Wellness Champion', icon: '🏆', color: '#6366f1', unlocked: false }
  ];

  return (
    <Box sx={{ 
      width: '100%', 
      flexGrow: 1,
      // maxWidth: 1200, 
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
            borderRadius: 3,
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Profile Header */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems="center" sx={{ mb: 3 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                sx={{
                  width: 120,
                  height: 120,
                  background: 'linear-gradient(135deg, var(--primary-500), var(--gentle-purple))',
                  fontSize: '3rem',
                  fontWeight: 700
                }}
              >
                {profile.name.charAt(0)}
              </Avatar>
              <IconButton
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  background: 'var(--primary-500)',
                  color: 'white',
                  width: 36,
                  height: 36,
                  '&:hover': {
                    background: 'var(--primary-600)'
                  }
                }}
              >
                <PhotoCamera sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            <Box sx={{ flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {profile.name}
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.8, mb: 2 }}>
                {profile.bio}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ justifyContent: { xs: 'center', sm: 'flex-start' }, flexWrap: 'wrap', gap: 1 }}>
                <Chip
                  icon={<Favorite sx={{ color: '#ec4899 !important' }} />}
                  label="45 day streak"
                  sx={{
                    background: 'rgba(236, 72, 153, 0.1)',
                    color: '#ec4899',
                    fontWeight: 600
                  }}
                />
                <Chip
                  icon={<Star sx={{ color: '#f59e0b !important' }} />}
                  label="5 achievements"
                  sx={{
                    background: 'rgba(245, 158, 11, 0.1)',
                    color: '#f59e0b',
                    fontWeight: 600
                  }}
                />
              </Stack>
            </Box>

            <Stack spacing={1}>
              {!isEditing ? (
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={handleEdit}
                  sx={{
                    background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
                    borderRadius: 2,
                    fontWeight: 600,
                    px: 3
                  }}
                >
                  Edit Profile
                </Button>
              ) : (
                <>
                  <Button
                    variant="contained"
                    startIcon={<Save />}
                    onClick={handleSave}
                    sx={{
                      background: 'linear-gradient(135deg, #10b981, #22c55e)',
                      borderRadius: 2,
                      fontWeight: 600,
                      px: 3
                    }}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Cancel />}
                    onClick={handleCancel}
                    sx={{
                      borderColor: '#ef4444',
                      color: '#ef4444',
                      borderRadius: 2,
                      fontWeight: 600
                    }}
                  >
                    Cancel
                  </Button>
                </>
              )}
            </Stack>
          </Stack>
        </Paper>
      </motion.div>

      {/* Stats Grid */}
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Your Statistics
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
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
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      background: `${stat.color}20`,
                      color: stat.color,
                      mx: 'auto',
                      mb: 2
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                  <Typography variant="h3" sx={{ fontWeight: 700, color: stat.color, mb: 1 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    {stat.change}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Personal Information */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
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
                height: '100%'
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  Personal Information
                </Typography>

                <Stack spacing={3}>
                  <TextField
                    label="Full Name"
                    value={isEditing ? editedProfile.name : profile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    InputProps={{
                      startAdornment: <AccountCircle sx={{ mr: 1, opacity: 0.5 }} />
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />

                  <TextField
                    label="Email"
                    type="email"
                    value={isEditing ? editedProfile.email : profile.email}
                    onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    InputProps={{
                      startAdornment: <Email sx={{ mr: 1, opacity: 0.5 }} />
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />

                  <TextField
                    label="Phone"
                    value={isEditing ? editedProfile.phone : profile.phone}
                    onChange={(e) => setEditedProfile({ ...editedProfile, phone: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    InputProps={{
                      startAdornment: <Phone sx={{ mr: 1, opacity: 0.5 }} />
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />

                  <TextField
                    label="Birthday"
                    type="date"
                    value={isEditing ? editedProfile.birthday : profile.birthday}
                    onChange={(e) => setEditedProfile({ ...editedProfile, birthday: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      startAdornment: <Cake sx={{ mr: 1, opacity: 0.5 }} />
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />

                  <TextField
                    label="Location"
                    value={isEditing ? editedProfile.location : profile.location}
                    onChange={(e) => setEditedProfile({ ...editedProfile, location: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    InputProps={{
                      startAdornment: <LocationOn sx={{ mr: 1, opacity: 0.5 }} />
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />

                  <TextField
                    label="Occupation"
                    value={isEditing ? editedProfile.occupation : profile.occupation}
                    onChange={(e) => setEditedProfile({ ...editedProfile, occupation: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    InputProps={{
                      startAdornment: <Work sx={{ mr: 1, opacity: 0.5 }} />
                    }}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />

                  <TextField
                    label="Bio"
                    multiline
                    rows={3}
                    value={isEditing ? editedProfile.bio : profile.bio}
                    onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                    disabled={!isEditing}
                    fullWidth
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                </Stack>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        {/* Interests & Achievements */}
        <Grid item xs={12} md={6}>
          <Stack spacing={3}>
            {/* Interests */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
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
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    Interests
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {profile.interests.map((interest, index) => (
                      <Chip
                        key={index}
                        label={interest}
                        sx={{
                          background: 'rgba(99, 102, 241, 0.1)',
                          color: 'var(--primary-500)',
                          fontWeight: 600
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </motion.div>

            {/* Goals */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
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
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                    Current Goals
                  </Typography>
                  <Stack spacing={2}>
                    {profile.goals.map((goal, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Star sx={{ color: '#f59e0b' }} />
                        <Typography variant="body1">{goal}</Typography>
                      </Box>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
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
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                    Achievements
                  </Typography>
                  <Grid container spacing={2}>
                    {achievements.map((achievement, index) => (
                      <Grid item xs={6} sm={4} key={index}>
                        <Box
                          sx={{
                            textAlign: 'center',
                            p: 2,
                            borderRadius: 2,
                            background: achievement.unlocked 
                              ? `${achievement.color}20` 
                              : 'rgba(0,0,0,0.05)',
                            border: achievement.unlocked 
                              ? `2px solid ${achievement.color}40` 
                              : '2px solid transparent',
                            opacity: achievement.unlocked ? 1 : 0.5,
                            transition: 'all 0.3s ease',
                            '&:hover': {
                              transform: achievement.unlocked ? 'translateY(-4px)' : 'none'
                            }
                          }}
                        >
                          <Typography variant="h3" sx={{ mb: 1 }}>
                            {achievement.icon}
                          </Typography>
                          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.7rem' }}>
                            {achievement.title}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </motion.div>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfilePage;
