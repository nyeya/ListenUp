import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  IconButton, 
  Avatar, 
  Typography, 
  List, 
  ListItem, 
  ListItemAvatar,
  Chip,
  Card,
  CardContent,
  Tooltip,
  Paper
} from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  AutoAwesome,
  TipsAndUpdates
} from '@mui/icons-material';
import aiChatService from '../services/aiChatService';

// ==================== Emotion Configuration ====================
const EMOTION_CONFIG = {
  happy: { color: '#10b981', icon: '😊' },
  sad: { color: '#6366f1', icon: '😢' },
  anxious: { color: '#f59e0b', icon: '😰' },
  angry: { color: '#ef4444', icon: '😠' },
  calm: { color: '#8b5cf6', icon: '😌' },
  confused: { color: '#64748b', icon: '🤔' },
  grateful: { color: '#ec4899', icon: '🙏' },
  lonely: { color: '#475569', icon: '😔' },
  supportive: { color: '#0ea5e9', icon: '💙' },
  neutral: { color: '#64748b', icon: '🤖' }
};

// ==================== Helper Components ====================
const TypingIndicator = ({ darkMode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
  >
    <ListItem sx={{ justifyContent: 'flex-start', alignItems: 'flex-end', px: 0 }}>
      <ListItemAvatar sx={{ minWidth: 40 }}>
        <Avatar sx={{ width: 32, height: 32, bgcolor: 'var(--primary-500)', color: 'white' }}>
          🤖
        </Avatar>
      </ListItemAvatar>
      <Box
        sx={{
          p: 2,
          mr: 2,
          background: darkMode ? 'linear-gradient(120deg, #23272f 60%, #1a1a2e 100%)' : 'linear-gradient(120deg, #e0e7ff 60%, #f8fafc 100%)',
          color: darkMode ? '#fff' : 'text.primary',
          borderRadius: '18px 18px 18px 6px',
          border: darkMode ? '1px solid #393e46' : 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}
      >
        <Box className="animate-pulse">💭</Box>
        <Typography variant="body2" sx={{ fontStyle: 'italic' }}>Thinking...</Typography>
      </Box>
    </ListItem>
  </motion.div>
);

const MessageSuggestions = ({ suggestions, onSuggestionClick, darkMode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
  >
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2, px: 2 }}>
      {suggestions?.map((suggestion, index) => (
        <Chip
          key={index}
          label={suggestion}
          onClick={() => onSuggestionClick(suggestion)}
          sx={{
            background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            color: darkMode ? '#fff' : 'inherit',
            border: `1px solid ${darkMode ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)'}`,
            '&:hover': {
              background: 'var(--primary-500)',
              color: 'white',
              transform: 'translateY(-2px)'
            },
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
        />
      ))}
    </Box>
  </motion.div>
);

const CopingTipCard = ({ tip, emotion, darkMode }) => {
  const emotionColor = EMOTION_CONFIG[emotion]?.color || EMOTION_CONFIG.neutral.color;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 }}
    >
      <Card
        sx={{
          mt: 2,
          mx: 2,
          background: darkMode 
            ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(99, 102, 241, 0.1))'
            : 'linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(99, 102, 241, 0.05))',
          border: `1px solid ${emotionColor}40`,
          borderRadius: 2
        }}
      >
        <CardContent sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <TipsAndUpdates sx={{ mr: 1, color: emotionColor, fontSize: 20 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: emotionColor }}>
              Mindful Moment
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ fontStyle: 'italic', opacity: 0.9 }}>
            {tip}
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const ChatMessage = ({ message, darkMode, onSuggestionClick }) => {
  const isBot = message.sender === 'bot';
  const emotionConfig = EMOTION_CONFIG[message.emotion] || EMOTION_CONFIG.neutral;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <ListItem
        sx={{
          justifyContent: isBot ? 'flex-start' : 'flex-end',
          alignItems: 'flex-end',
          px: 0,
          flexDirection: 'column',
          alignItems: isBot ? 'flex-start' : 'flex-end'
        }}
        disableGutters
      >
        <Box sx={{ 
          display: 'flex', 
          alignItems: 'flex-end',
          width: '100%',
          justifyContent: isBot ? 'flex-start' : 'flex-end'
        }}>
          {isBot && (
            <ListItemAvatar sx={{ minWidth: 40 }}>
              <Tooltip title={`Detected emotion: ${message.emotion || 'neutral'}`}>
                <Avatar sx={{ 
                  width: 32, 
                  height: 32, 
                  bgcolor: emotionConfig.color,
                  color: 'white',
                  fontSize: '14px'
                }}>
                  {emotionConfig.icon}
                </Avatar>
              </Tooltip>
            </ListItemAvatar>
          )}
          
          <Box
            sx={{
              p: 2,
              px: 3,
              ml: isBot ? 0 : 2,
              mr: isBot ? 2 : 0,
              background: isBot
                ? (darkMode ? 'linear-gradient(135deg, rgba(30,30,40,0.95), rgba(15,23,42,0.95))' : 'linear-gradient(135deg, rgba(248,250,252,0.95), rgba(241,245,249,0.95))')
                : (darkMode ? 'linear-gradient(135deg, var(--primary-600), var(--calm-blue))' : 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))'),
              color: !isBot ? 'white' : (darkMode ? '#fff' : 'text.primary'),
              borderRadius: isBot ? '20px 20px 20px 8px' : '20px 20px 8px 20px',
              maxWidth: { xs: '85%', sm: '75%' },
              boxShadow: darkMode ? '0 8px 32px rgba(0,0,0,0.3)' : '0 8px 32px rgba(0,0,0,0.1)',
              wordBreak: 'break-word',
              border: isBot && darkMode ? '1px solid rgba(255,255,255,0.1)' : 'none',
              position: 'relative',
              '&::before': message.emotion && isBot ? {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: emotionConfig.color,
                borderRadius: '20px 20px 0 0'
              } : {}
            }}
          >
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line', lineHeight: 1.6 }}>
              {message.text}
            </Typography>
            
            {message.emotion && isBot && (
              <Chip
                size="small"
                label={message.emotion}
                sx={{
                  mt: 1,
                  height: 20,
                  fontSize: '0.7rem',
                  bgcolor: `${emotionConfig.color}20`,
                  color: emotionConfig.color,
                  border: `1px solid ${emotionConfig.color}40`
                }}
              />
            )}
          </Box>
          
          {!isBot && (
            <ListItemAvatar sx={{ minWidth: 40 }}>
              <Avatar sx={{ width: 32, height: 32, bgcolor: 'var(--primary-500)', color: 'white' }}>
                👤
              </Avatar>
            </ListItemAvatar>
          )}
        </Box>
        
        {message.suggestions && isBot && (
          <MessageSuggestions 
            suggestions={message.suggestions} 
            onSuggestionClick={onSuggestionClick}
            darkMode={darkMode}
          />
        )}
        
        {message.copingTip && isBot && (
          <CopingTipCard tip={message.copingTip} emotion={message.emotion} darkMode={darkMode} />
        )}
      </ListItem>
    </motion.div>
  );
};

// ==================== Main Component ====================
const EnhancedChatInterface = ({ darkMode = false }) => {
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hello! I'm your enhanced mental health companion. I'm here to listen, understand, and support you on your wellness journey. How are you feeling today?", 
      sender: 'bot',
      emotion: 'supportive',
      timestamp: new Date(),
      suggestions: ['I\'m feeling great!', 'I\'m a bit anxious', 'I need someone to talk to']
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isTyping) return;
    
    const newUserMessage = { 
      id: messages.length + 1, 
      text: input, 
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      const aiResponse = aiChatService.generateResponse(input);
      const newBotMessage = { 
        id: messages.length + 2, 
        ...aiResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, newBotMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      width: '100%',
      maxWidth: '1200px',
      mx: 'auto',
      background: darkMode ? 'rgba(15,23,42,0.95)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: 3,
      border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
      p: { xs: 1, sm: 2 },
      boxShadow: darkMode ? '0 25px 50px -12px rgba(0, 0, 0, 0.5)' : '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
    }}>
      {/* Header */}
      <Paper
        sx={{
          p: 2,
          mb: 2,
          background: darkMode 
            ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))'
            : 'linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(139, 92, 246, 0.05))',
          border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
          borderRadius: 2,
          textAlign: 'center'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
          <AutoAwesome sx={{ mr: 1, color: '#8b5cf6' }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            AI-Powered Mental Health Companion
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          I understand emotions and provide personalized support
        </Typography>
      </Paper>

      {/* Messages */}
      <List sx={{
        flexGrow: 1,
        overflowY: 'auto',
        px: 0,
        py: 1,
        mb: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}>
        <AnimatePresence>
          {messages.map((message) => (
            <ChatMessage 
              key={message.id} 
              message={message} 
              darkMode={darkMode}
              onSuggestionClick={handleSuggestionClick}
            />
          ))}
          {isTyping && <TypingIndicator darkMode={darkMode} />}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </List>

      {/* Input */}
      <Paper
        sx={{
          display: 'flex',
          alignItems: 'center',
          background: darkMode ? 'rgba(30,30,40,0.95)' : 'rgba(248,250,252,0.95)',
          backdropFilter: 'blur(20px)',
          border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
          borderRadius: 3,
          p: 1.5,
          mt: 'auto'
        }}
      >
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Share what's on your mind..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          multiline
          maxRows={4}
          sx={{
            mr: 1,
            '& .MuiOutlinedInput-root': {
              background: darkMode ? 'rgba(15,23,42,0.5)' : 'white',
              borderRadius: 2,
              '& fieldset': { border: 'none' },
              '&:hover fieldset': { border: 'none' },
              '&.Mui-focused fieldset': { border: '2px solid var(--primary-500)' }
            },
            '& .MuiInputBase-input': {
              color: darkMode ? '#fff' : 'inherit',
              fontSize: '1rem'
            },
            '& .MuiInputBase-input::placeholder': {
              color: darkMode ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.6)',
              opacity: 1
            }
          }}
        />
        <IconButton
          onClick={handleSend}
          disabled={input.trim() === '' || isTyping}
          sx={{
            background: input.trim() !== '' && !isTyping 
              ? 'linear-gradient(135deg, var(--primary-500), var(--calm-blue))' 
              : 'transparent',
            color: input.trim() !== '' && !isTyping 
              ? 'white' 
              : (darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)'),
            width: 48,
            height: 48,
            transition: 'all 0.3s ease',
            '&:hover': {
              background: input.trim() !== '' && !isTyping 
                ? 'linear-gradient(135deg, var(--primary-600), var(--calm-blue))' 
                : 'rgba(0,0,0,0.05)',
              transform: input.trim() !== '' && !isTyping ? 'scale(1.05)' : 'none'
            },
            '&:disabled': { background: 'transparent' }
          }}
        >
          <Send />
        </IconButton>
      </Paper>
      
      <style>{`
        :root {
          --primary-500: #6366f1;
          --primary-600: #4f46e5;
          --calm-blue: #3b82f6;
        }
      `}</style>
    </Box>
  );
};

export default EnhancedChatInterface;