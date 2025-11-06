import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Card,
  CardContent,
  Grid,
  Chip,
  Avatar,
  Stack,
  Paper,
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChatBubbleOutline,
  EmojiEmotions,
  BookmarkBorder,
  SelfImprovement,
  CalendarToday,
  Psychology,
} from '@mui/icons-material';
import dataService from '../services/dataService';
import HistoryHeader from '../components/history/HistoryHeader';
import HistoryTabs from '../components/history/HistoryTabs';
import HistoryDialog from '../components/history/HistoryDialogue';

const HistoryPage = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [conversations, setConversations] = useState([]);
  const [moods, setMoods] = useState([]);
  const [journalEntries, setJournalEntries] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);

  const tabs = [
    { id: 'conversations', label: 'Conversations', icon: <ChatBubbleOutline />, color: '#6366f1' },
    { id: 'moods', label: 'Mood History', icon: <EmojiEmotions />, color: '#10b981' },
    { id: 'journal', label: 'Journal Entries', icon: <BookmarkBorder />, color: '#ec4899' },
    { id: 'exercises', label: 'Exercises', icon: <SelfImprovement />, color: '#f59e0b' }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setConversations(dataService.getConversations());
    setMoods(dataService.getMoods(30));
    setJournalEntries(dataService.getJournalEntries());
  };

  const getEmotionColor = (emotion) => {
    const colors = {
      happy: '#10b981',
      sad: '#6366f1',
      anxious: '#f59e0b',
      angry: '#ef4444',
      calm: '#8b5cf6',
      grateful: '#ec4899',
      neutral: '#64748b'
    };
    return colors[emotion] || colors.neutral;
  };

  const getEmotionEmoji = (emotion) => {
    const emojis = {
      happy: '😊',
      sad: '😢',
      anxious: '😰',
      angry: '😠',
      calm: '😌',
      grateful: '🙏',
      neutral: '😐'
    };
    return emojis[emotion] || emojis.neutral;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date.toLocaleDateString();
  };

  const getFilteredData = () => {
    const currentTab = tabs[activeTab].id;
    let data = [];

    switch (currentTab) {
      case 'conversations':
        data = conversations;
        break;
      case 'moods':
        data = moods;
        break;
      case 'journal':
        data = journalEntries;
        break;
      case 'exercises':
        data = []; // Would come from exercise history
        break;
      default:
        data = [];
    }

    if (!searchTerm) return data;

    return data.filter(item => {
      const searchText = searchTerm.toLowerCase();
      if (currentTab === 'conversations') {
        return item.messages?.some(msg => msg.text.toLowerCase().includes(searchText));
      } else if (currentTab === 'journal') {
        return item.title?.toLowerCase().includes(searchText) || 
               item.content?.toLowerCase().includes(searchText);
      } else if (currentTab === 'moods') {
        return item.mood?.toLowerCase().includes(searchText) ||
               item.notes?.toLowerCase().includes(searchText);
      }
      return false;
    });
  };

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setOpenDialog(true);
  };

  const renderConversationCard = (conversation, index) => (
    <motion.div
      key={conversation.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2 }}
    >
      <Card
        onClick={() => handleItemClick(conversation)}
        sx={{
          mb: 2,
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
              ? '0 8px 25px rgba(0,0,0,0.3)' 
              : '0 8px 25px rgba(0,0,0,0.1)',
            transform: 'translateY(-2px)'
          },
          transition: 'all 0.3s ease'
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  background: 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))',
                  width: 40,
                  height: 40
                }}
              >
                <Psychology />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Conversation Session
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  {formatDate(conversation.timestamp)}
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1}>
              {conversation.emotions?.slice(0, 3).map((emotion, idx) => (
                <Chip
                  key={idx}
                  label={emotion}
                  size="small"
                  sx={{
                    background: `${getEmotionColor(emotion)}20`,
                    color: getEmotionColor(emotion),
                    fontSize: '0.7rem'
                  }}
                />
              ))}
            </Stack>
          </Stack>
          
          <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
            {conversation.summary || 'Conversation about mental health and well-being'}
          </Typography>
          
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip
              icon={<ChatBubbleOutline />}
              label={`${conversation.messages?.length || 0} messages`}
              size="small"
              variant="outlined"
            />
            <Chip
              icon={<CalendarToday />}
              label={`${Math.round(conversation.duration / 60000) || 0} min`}
              size="small"
              variant="outlined"
            />
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderMoodCard = (mood, index) => (
    <motion.div
      key={mood.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2 }}
    >
      <Card
        onClick={() => handleItemClick(mood)}
        sx={{
          mb: 2,
          cursor: 'pointer',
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
              ? '0 8px 25px rgba(0,0,0,0.3)' 
              : '0 8px 25px rgba(0,0,0,0.1)',
            transform: 'translateY(-2px)'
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
            background: getEmotionColor(mood.mood)
          }}
        />
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  background: getEmotionColor(mood.mood),
                  width: 40,
                  height: 40,
                  fontSize: '1.2rem'
                }}
              >
                {getEmotionEmoji(mood.mood)}
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                  {mood.mood}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  {formatDate(mood.timestamp)}
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: getEmotionColor(mood.mood) }}>
                {mood.intensity}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                /10
              </Typography>
            </Stack>
          </Stack>
          
          {mood.notes && (
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {mood.notes}
            </Typography>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderJournalCard = (entry, index) => (
    <motion.div
      key={entry.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -2 }}
    >
      <Card
        onClick={() => handleItemClick(entry)}
        sx={{
          mb: 2,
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
              ? '0 8px 25px rgba(0,0,0,0.3)' 
              : '0 8px 25px rgba(0,0,0,0.1)',
            transform: 'translateY(-2px)'
          },
          transition: 'all 0.3s ease'
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <Avatar
                sx={{
                  background: 'linear-gradient(135deg, #ec4899, var(--primary-500))',
                  width: 40,
                  height: 40
                }}
              >
                <BookmarkBorder />
              </Avatar>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {entry.title || 'Journal Entry'}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  {formatDate(entry.timestamp)}
                </Typography>
              </Box>
            </Stack>
            {entry.mood && (
              <Chip
                label={entry.mood}
                size="small"
                sx={{
                  background: `${getEmotionColor(entry.mood)}20`,
                  color: getEmotionColor(entry.mood),
                  textTransform: 'capitalize'
                }}
              />
            )}
          </Stack>
          
          <Typography 
            variant="body2" 
            sx={{ 
              opacity: 0.8,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}
          >
            {entry.content}
          </Typography>
          
          {entry.tags && entry.tags.length > 0 && (
            <Stack direction="row" spacing={0.5} sx={{ mt: 2, flexWrap: 'wrap', gap: 0.5 }}>
              {entry.tags.slice(0, 3).map((tag, idx) => (
                <Chip
                  key={idx}
                  label={tag}
                  size="small"
                  sx={{
                    background: 'rgba(99, 102, 241, 0.1)',
                    color: 'var(--primary-500)',
                    fontSize: '0.7rem'
                  }}
                />
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Box sx={{ 
      width: '100%', 
      maxWidth: 1200, 
      mx: 'auto', 
      p: 3,
      minHeight: '100vh'
    }}>
      {/* Header */}
      <HistoryHeader darkMode={darkMode} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* Tabs */}
      <HistoryTabs tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} darkMode={darkMode} />

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {getFilteredData().length === 0 ? (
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
              {tabs[activeTab].icon}
              <Typography variant="h5" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
                No {tabs[activeTab].label.toLowerCase()} found
              </Typography>
              <Typography variant="body1" sx={{ opacity: 0.7 }}>
                {searchTerm 
                  ? 'Try adjusting your search terms'
                  : `Start using ListenUp to see your ${tabs[activeTab].label.toLowerCase()} here`
                }
              </Typography>
            </Paper>
          ) : (
            <Grid container spacing={3}>
              {getFilteredData().map((item, index) => (
                <Grid item xs={12} key={item.id || index}>
                  {tabs[activeTab].id === 'conversations' && renderConversationCard(item, index)}
                  {tabs[activeTab].id === 'moods' && renderMoodCard(item, index)}
                  {tabs[activeTab].id === 'journal' && renderJournalCard(item, index)}
                </Grid>
              ))}
            </Grid>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Detail Dialog */}
      <HistoryDialog 
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        selectedItem={selectedItem}
        activeTab={activeTab}
        tabs={tabs}
        getEmotionColor={getEmotionColor}
        getEmotionEmoji={getEmotionEmoji}
        formatDate={formatDate}
      />
    </Box>
  );
};

export default HistoryPage;
