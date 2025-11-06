import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  TextField, 
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  Avatar,
  Divider,
  Paper,
  Fade,
  Tooltip,
  InputAdornment,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Add,
  Edit,
  Delete,
  Search,
  FilterList,
  BookmarkBorder,
  Bookmark,
  EmojiEmotions,
  CalendarToday,
  TrendingUp,
  Psychology,
  LocalFlorist,
  Favorite,
  Star,
  Lock,
  Public,
  CloudDownload,
  Share
} from '@mui/icons-material';
import dataService from '../services/dataService';

const JournalPage = ({ darkMode }) => {
  const [entries, setEntries] = useState([]);
  const [newEntry, setNewEntry] = useState({
    title: '',
    content: '',
    mood: 'neutral',
    tags: [],
    isPrivate: false
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMood, setFilterMood] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [currentTag, setCurrentTag] = useState('');

  const moods = [
    { value: 'happy', label: 'Happy', emoji: '😊', color: '#10b981' },
    { value: 'grateful', label: 'Grateful', emoji: '🙏', color: '#ec4899' },
    { value: 'calm', label: 'Calm', emoji: '😌', color: '#6366f1' },
    { value: 'anxious', label: 'Anxious', emoji: '😰', color: '#f59e0b' },
    { value: 'sad', label: 'Sad', emoji: '😢', color: '#64748b' },
    { value: 'excited', label: 'Excited', emoji: '🤩', color: '#f97316' },
    { value: 'peaceful', label: 'Peaceful', emoji: '🕊️', color: '#8b5cf6' },
    { value: 'neutral', label: 'Neutral', emoji: '😐', color: '#94a3b8' }
  ];

  const predefinedTags = [
    'reflection', 'gratitude', 'goals', 'challenges', 'growth', 
    'relationships', 'work', 'health', 'creativity', 'mindfulness'
  ];

  useEffect(() => {
    loadEntries();
  }, []);

  const loadEntries = () => {
    const savedEntries = dataService.getJournalEntries();
    setEntries(savedEntries);
  };

  const handleSaveEntry = () => {
    if (!newEntry.content.trim()) return;

    const entryToSave = {
      ...newEntry,
      title: newEntry.title || `Entry from ${new Date().toLocaleDateString()}`
    };

    if (editingEntry) {
      // Update existing entry
      const updatedEntries = entries.map(entry => 
        entry.id === editingEntry.id ? { ...entryToSave, id: editingEntry.id } : entry
      );
      setEntries(updatedEntries);
    } else {
      // Save new entry
      dataService.saveJournalEntry(entryToSave);
      loadEntries();
    }

    resetForm();
    setOpenDialog(false);
  };

  const resetForm = () => {
    setNewEntry({
      title: '',
      content: '',
      mood: 'neutral',
      tags: [],
      isPrivate: false
    });
    setEditingEntry(null);
    setCurrentTag('');
  };

  const handleEditEntry = (entry) => {
    setNewEntry({
      title: entry.title,
      content: entry.content,
      mood: entry.mood,
      tags: entry.tags || [],
      isPrivate: entry.isPrivate || false
    });
    setEditingEntry(entry);
    setOpenDialog(true);
  };

  const handleDeleteEntry = (entryId) => {
    setEntries(entries.filter(entry => entry.id !== entryId));
  };

  const addTag = () => {
    if (currentTag.trim() && !newEntry.tags.includes(currentTag.trim())) {
      setNewEntry({
        ...newEntry,
        tags: [...newEntry.tags, currentTag.trim()]
      });
      setCurrentTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setNewEntry({
      ...newEntry,
      tags: newEntry.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = entry.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMood = filterMood === 'all' || entry.mood === filterMood;
    return matchesSearch && matchesMood;
  });

  const getMoodData = (moodValue) => {
    return moods.find(mood => mood.value === moodValue) || moods.find(mood => mood.value === 'neutral');
  };

  const getEntryStats = () => {
    const totalEntries = entries.length;
    const thisWeek = entries.filter(entry => {
      const entryDate = new Date(entry.timestamp);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return entryDate >= weekAgo;
    }).length;

    const moodCounts = entries.reduce((acc, entry) => {
      acc[entry.mood] = (acc[entry.mood] || 0) + 1;
      return acc;
    }, {});

    const dominantMood = Object.keys(moodCounts).reduce((a, b) => 
      moodCounts[a] > moodCounts[b] ? a : b, 'neutral'
    );

    return { totalEntries, thisWeek, dominantMood };
  };

  const stats = getEntryStats();

  return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: 1200, 
      mx: 'auto', 
      p: 3,
      minHeight: '100vh'
    }}>
      {/* Header Section */}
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
                Personal Journal
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 400 }}>
                Capture your thoughts, feelings, and reflections
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <BookmarkBorder sx={{ fontSize: 48, color: 'var(--primary-500)', mb: 1 }} />
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Your safe space for thoughts
              </Typography>
            </Box>
          </Box>
          
          {/* Stats Cards */}
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <Card sx={{ 
                background: 'rgba(16, 185, 129, 0.1)', 
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: 2
              }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h4" sx={{ color: '#10b981', fontWeight: 700 }}>
                    {stats.totalEntries}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Total Entries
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
                    {stats.thisWeek}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    This Week
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Card sx={{ 
                background: `${getMoodData(stats.dominantMood).color}20`, 
                border: `1px solid ${getMoodData(stats.dominantMood).color}40`,
                borderRadius: 2
              }}>
                <CardContent sx={{ textAlign: 'center', py: 2 }}>
                  <Typography variant="h4" sx={{ color: getMoodData(stats.dominantMood).color, fontWeight: 700 }}>
                    {getMoodData(stats.dominantMood).emoji}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8, textTransform: 'capitalize' }}>
                    {getMoodData(stats.dominantMood).label} Mood
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>
      </motion.div>

      {/* Controls Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Paper
          sx={{
            p: 3,
            mb: 4,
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
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
            <TextField
              placeholder="Search your entries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ flex: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: 'var(--primary-500)' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 2,
                  background: darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)'
                }
              }}
            />
            
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Filter by Mood</InputLabel>
              <Select
                value={filterMood}
                onChange={(e) => setFilterMood(e.target.value)}
                label="Filter by Mood"
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="all">All Moods</MenuItem>
                {moods.map(mood => (
                  <MenuItem key={mood.value} value={mood.value}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <span>{mood.emoji}</span>
                      <span>{mood.label}</span>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setOpenDialog(true)}
              sx={{
                background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
                borderRadius: 2,
                px: 3,
                py: 1.5,
                fontWeight: 600,
                '&:hover': {
                  background: 'linear-gradient(135deg, var(--primary-600), var(--calm-blue))',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(99, 102, 241, 0.3)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              New Entry
            </Button>
          </Stack>
        </Paper>
      </motion.div>

      {/* Entries Grid */}
      <Grid container spacing={3}>
        <AnimatePresence>
          {filteredEntries.length === 0 ? (
            <Grid item xs={12}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Paper
                  sx={{
                    p: 6,
                    textAlign: 'center',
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
                  <BookmarkBorder sx={{ fontSize: 64, color: 'var(--primary-500)', mb: 2, opacity: 0.5 }} />
                  <Typography variant="h5" sx={{ mb: 2, fontWeight: 600, color: 'var(--primary-500)' }}>
                    {searchTerm || filterMood !== 'all' ? 'No matching entries found' : 'Start your journaling journey'}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.7, mb: 3 }}>
                    {searchTerm || filterMood !== 'all' 
                      ? 'Try adjusting your search or filter criteria'
                      : 'Create your first journal entry to begin capturing your thoughts and feelings'
                    }
                  </Typography>
                  {!searchTerm && filterMood === 'all' && (
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      onClick={() => setOpenDialog(true)}
                      sx={{
                        background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
                        borderRadius: 2,
                        px: 4,
                        py: 1.5,
                        fontWeight: 600
                      }}
                    >
                      Write Your First Entry
                    </Button>
                  )}
                </Paper>
              </motion.div>
            </Grid>
          ) : (
            filteredEntries.map((entry, index) => (
              <Grid item xs={12} md={6} lg={4} key={entry.id}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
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
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        boxShadow: darkMode 
                          ? '0 20px 40px rgba(0,0,0,0.3)' 
                          : '0 20px 40px rgba(0,0,0,0.1)',
                        '& .entry-actions': {
                          opacity: 1
                        }
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {/* Mood Indicator */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        background: getMoodData(entry.mood).color
                      }}
                    />

                    <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                      {/* Header */}
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Avatar
                            sx={{
                              width: 32,
                              height: 32,
                              background: getMoodData(entry.mood).color,
                              fontSize: '1rem'
                            }}
                          >
                            {getMoodData(entry.mood).emoji}
                          </Avatar>
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1rem' }}>
                              {entry.title}
                            </Typography>
                            <Typography variant="caption" sx={{ opacity: 0.7 }}>
                              {new Date(entry.timestamp).toLocaleDateString()}
                            </Typography>
                          </Box>
                        </Stack>
                        
                        <Stack direction="row" className="entry-actions" sx={{ opacity: 0, transition: 'opacity 0.3s' }}>
                          {entry.isPrivate && (
                            <Tooltip title="Private Entry">
                              <Lock sx={{ fontSize: 16, opacity: 0.5 }} />
                            </Tooltip>
                          )}
                          <IconButton
                            size="small"
                            onClick={() => handleEditEntry(entry)}
                            sx={{ color: 'var(--primary-500)' }}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteEntry(entry.id)}
                            sx={{ color: '#ef4444' }}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Box>

                      {/* Content */}
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          flex: 1, 
                          mb: 2, 
                          lineHeight: 1.6,
                          display: '-webkit-box',
                          WebkitLineClamp: 4,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}
                      >
                        {entry.content}
                      </Typography>

                      {/* Tags */}
                      {entry.tags && entry.tags.length > 0 && (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 'auto' }}>
                          {entry.tags.slice(0, 3).map((tag, tagIndex) => (
                            <Chip
                              key={tagIndex}
                              label={tag}
                              size="small"
                              sx={{
                                background: 'rgba(99, 102, 241, 0.1)',
                                color: 'var(--primary-500)',
                                fontSize: '0.7rem',
                                height: 24
                              }}
                            />
                          ))}
                          {entry.tags.length > 3 && (
                            <Chip
                              label={`+${entry.tags.length - 3}`}
                              size="small"
                              sx={{
                                background: 'rgba(99, 102, 241, 0.1)',
                                color: 'var(--primary-500)',
                                fontSize: '0.7rem',
                                height: 24
                              }}
                            />
                          )}
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))
          )}
        </AnimatePresence>
      </Grid>

      {/* Entry Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => { setOpenDialog(false); resetForm(); }}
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
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h5" sx={{ fontWeight: 600 }}>
            {editingEntry ? 'Edit Entry' : 'New Journal Entry'}
          </Typography>
        </DialogTitle>
        
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={3}>
            <TextField
              label="Entry Title (Optional)"
              value={newEntry.title}
              onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
              fullWidth
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />

            <FormControl fullWidth>
              <InputLabel>How are you feeling?</InputLabel>
              <Select
                value={newEntry.mood}
                onChange={(e) => setNewEntry({ ...newEntry, mood: e.target.value })}
                label="How are you feeling?"
                sx={{ borderRadius: 2 }}
              >
                {moods.map(mood => (
                  <MenuItem key={mood.value} value={mood.value}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <span>{mood.emoji}</span>
                      <span>{mood.label}</span>
                    </Stack>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              label="What's on your mind?"
              multiline
              rows={6}
              value={newEntry.content}
              onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
              fullWidth
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />

            {/* Tags Section */}
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Tags (Optional)
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <TextField
                  size="small"
                  placeholder="Add a tag..."
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTag()}
                  sx={{ flex: 1, '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
                <Button
                  variant="outlined"
                  onClick={addTag}
                  disabled={!currentTag.trim()}
                  sx={{ borderRadius: 2 }}
                >
                  Add
                </Button>
              </Stack>
              
              {/* Current Tags */}
              {newEntry.tags.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                  {newEntry.tags.map((tag, index) => (
                    <Chip
                      key={index}
                      label={tag}
                      onDelete={() => removeTag(tag)}
                      size="small"
                      sx={{
                        background: 'rgba(99, 102, 241, 0.1)',
                        color: 'var(--primary-500)'
                      }}
                    />
                  ))}
                </Box>
              )}

              {/* Suggested Tags */}
              <Box>
                <Typography variant="caption" sx={{ opacity: 0.7, mb: 1, display: 'block' }}>
                  Suggested tags:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {predefinedTags
                    .filter(tag => !newEntry.tags.includes(tag))
                    .slice(0, 5)
                    .map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        onClick={() => setNewEntry({ ...newEntry, tags: [...newEntry.tags, tag] })}
                        sx={{
                          background: 'rgba(0,0,0,0.05)',
                          cursor: 'pointer',
                          '&:hover': {
                            background: 'rgba(99, 102, 241, 0.1)',
                            color: 'var(--primary-500)'
                          }
                        }}
                      />
                    ))}
                </Box>
              </Box>
            </Box>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 2 }}>
          <Button
            onClick={() => { setOpenDialog(false); resetForm(); }}
            sx={{ borderRadius: 2 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveEntry}
            variant="contained"
            disabled={!newEntry.content.trim()}
            sx={{
              background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
              borderRadius: 2,
              px: 3,
              fontWeight: 600
            }}
          >
            {editingEntry ? 'Update Entry' : 'Save Entry'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default JournalPage;
