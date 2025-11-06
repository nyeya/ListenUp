import React from 'react';
import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText,
  Divider,
  Typography,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { 
  Dashboard,
  ChatBubbleOutline, 
  AutoAwesome,
  History, 
  SelfImprovement, 
  Settings, 
  HelpOutline,
  Feedback,
  BookmarkBorder,
  LocalHospital,
  AccountCircle,
  Insights
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const navItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/' },
  { text: 'AI Chat', icon: <AutoAwesome />, path: '/chat' },
  { text: 'History', icon: <History />, path: '/history' },
  { text: 'Exercises', icon: <SelfImprovement />, path: '/exercises' },
  { text: 'Journal', icon: <BookmarkBorder />, path: '/journal' },
  { text: 'Crisis Resources', icon: <LocalHospital />, path: '/crisis-resources' },
  { text: 'Next Steps', icon: <SelfImprovement />, path: '/next-steps' },
];

const secondaryItems = [
  { text: 'Profile', icon: <AccountCircle />, path: '/profile' },
  { text: 'My Progress', icon: <Insights />, path: '/progress' },
  { text: 'Settings', icon: <Settings />, path: '/settings' },
  { text: 'Help & Support', icon: <HelpOutline />, path: '/help' },
];

const Sidebar = ({ open, onClose, darkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleItemClick = (path) => {
    if (path) navigate(path);
    // Only close sidebar if we're in mobile view
    if (isMobile && onClose) onClose();
  };

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'} // Changed to permanent for desktop
      open={isMobile ? open : true} // Always open in desktop
      onClose={onClose}
      sx={{
        width: { xs: 280, sm: 240 },
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: { xs: 280, sm: 240 },
          boxSizing: 'border-box',
          marginTop: { xs: 0, sm: '64px' },
          background: darkMode ? 'rgba(25, 25, 25, 0.9)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(12px)',
          borderRight: darkMode ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(0, 0, 0, 0.08)',
          transition: theme.transitions.create(['background', 'border']),
        },
      }}
    >
      <Box sx={{ p: 2, color: darkMode ? '#fff' : '#23272f' }}>
        <Typography 
          variant="overline" 
          sx={{ 
            display: 'block',
            color: 'text.secondary',
            mb: 1,
            letterSpacing: 1,
            fontWeight: 600,
            fontSize: '0.7rem'
          }}
        >
          Navigation
        </Typography>
        
        <List disablePadding>
          {navItems.map((item) => (
            <ListItem 
              key={item.text} 
              disablePadding
              sx={{ mb: 0.5 }}
            >
              <ListItemButton
                onClick={() => handleItemClick(item.path)}
                selected={location.pathname === item.path}
                sx={{
                  borderRadius: 2,
                  '&:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                  },
                  '&.Mui-selected': {
                    backgroundColor: darkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
                    color: darkMode ? '#fff' : theme.palette.primary.main,
                    '&:hover': {
                      backgroundColor: darkMode ? 'rgba(99, 102, 241, 0.25)' : 'rgba(99, 102, 241, 0.15)',
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  minWidth: 36,
                  color: darkMode ? 'text.secondary' : 'text.primary'
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  primaryTypographyProps={{
                    fontWeight: 500,
                    fontSize: '0.9rem'
                  }} 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        
        <Divider sx={{ 
          my: 2, 
          borderColor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)' 
        }} />
        
        <Typography 
          variant="overline" 
          sx={{ 
            display: 'block',
            color: 'text.secondary',
            mb: 1,
            letterSpacing: 1,
            fontWeight: 600,
            fontSize: '0.7rem'
          }}
        >
          Support
        </Typography>
        
        <List disablePadding>
          {secondaryItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleItemClick(item.path)}
                selected={location.pathname === item.path}
                sx={{
                  borderRadius: 2,
                  '&:hover': {
                    backgroundColor: darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.04)',
                  },
                  '&.Mui-selected': {
                    backgroundColor: darkMode ? 'rgba(99, 102, 241, 0.2)' : 'rgba(99, 102, 241, 0.1)',
                    color: darkMode ? '#fff' : theme.palette.primary.main,
                    '&:hover': {
                      backgroundColor: darkMode ? 'rgba(99, 102, 241, 0.25)' : 'rgba(99, 102, 241, 0.15)',
                    },
                  },
                }}
              >
                <ListItemIcon sx={{ 
                  minWidth: 36,
                  color: darkMode ? 'text.secondary' : 'text.primary'
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText 
                  primary={item.text} 
                  primaryTypographyProps={{
                    fontWeight: 500,
                    fontSize: '0.9rem'
                  }} 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;