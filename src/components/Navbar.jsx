import React from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
  Stack,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  Chip,
  Button,
  Paper
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  LightMode,
  DarkMode,
  Menu as MenuIcon,
  Notifications,
  AccountCircle,
  Settings,
  ExitToApp,
  HelpOutline,
  Psychology,
  Favorite,
  AutoAwesome,
  TrendingUp,
  LocalFlorist,
  Insights
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Navbar = ({
  toggleTheme,
  darkMode,
  toggleSidebar,
  brand = "ListenUp",
  unreadNotifications = 3,
  user = { name: "Friend", avatar: "", moodStreak: 7, todayMood: "grateful" }
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getMoodColor = (mood) => {
    const colors = {
      happy: '#10b981',
      grateful: '#ec4899',
      calm: '#6366f1',
      energetic: '#f59e0b',
      peaceful: '#8b5cf6',
      content: '#10b981',
      hopeful: '#6366f1'
    };
    return colors[mood] || '#64748b';
  };

  const getMoodEmoji = (mood) => {
    const emojis = {
      happy: '😊',
      grateful: '🙏',
      calm: '😌',
      energetic: '⚡',
      peaceful: '🕊️',
      content: '😌',
      hopeful: '🌟'
    };
    return emojis[mood] || '😊';
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 10,
        background: darkMode
          ? 'rgba(15, 23, 42, 0.95)'
          : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: darkMode
          ? '1px solid rgba(255, 255, 255, 0.1)'
          : '1px solid rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: darkMode
          ? '0 4px 20px rgba(0, 0, 0, 0.3)'
          : '0 4px 20px rgba(0, 0, 0, 0.08)',
      }}
    >
      <Toolbar
        sx={{
          px: { xs: 2, sm: 4 },
          minHeight: { xs: 64, sm: 72 },
          justifyContent: 'space-between'
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          {/* Mobile Menu Button */}
          {isMobile && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <IconButton
                aria-label="toggle sidebar"
                onClick={toggleSidebar}
                edge="start"
                sx={{
                  color: darkMode ? '#f8fafc' : 'var(--primary-600)',
                  background: darkMode
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(99, 102, 241, 0.1)',
                  borderRadius: 2,
                  width: 44,
                  height: 44,
                  '&:hover': {
                    background: darkMode
                      ? 'rgba(255, 255, 255, 0.15)'
                      : 'rgba(99, 102, 241, 0.15)',
                    transform: 'translateY(-1px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                <MenuIcon />
              </IconButton>
            </motion.div>
          )}

          {/* Brand with Icon */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, var(--primary-500), var(--gentle-purple))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)'
                }}
              >
                <Psychology sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  component="div"
                  sx={{
                    fontWeight: 700,
                    letterSpacing: -0.5,
                    background: 'linear-gradient(135deg, var(--primary-500), var(--gentle-purple))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontSize: { xs: '1.3rem', sm: '1.5rem' },
                    lineHeight: 1.2
                  }}
                >
                  {brand}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: darkMode ? 'rgba(248, 250, 252, 0.7)' : 'rgba(15, 23, 42, 0.7)',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: 0.5
                  }}
                >
                  AI Mental Health Companion
                </Typography>
              </Box>
            </Stack>
          </motion.div>
        </Stack>

        {/* Center Status (Desktop Only) */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip
                icon={<Favorite sx={{ color: '#ec4899 !important' }} />}
                label={`${user.moodStreak} day streak`}
                sx={{
                  background: 'rgba(236, 72, 153, 0.1)',
                  color: '#ec4899',
                  border: '1px solid rgba(236, 72, 153, 0.2)',
                  fontWeight: 600,
                  '&:hover': {
                    background: 'rgba(236, 72, 153, 0.15)',
                    transform: 'translateY(-1px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              />
              <Chip
                icon={<span style={{ fontSize: '16px' }}>{getMoodEmoji(user.todayMood)}</span>}
                label={`Feeling ${user.todayMood}`}
                sx={{
                  background: `${getMoodColor(user.todayMood)}20`,
                  color: getMoodColor(user.todayMood),
                  border: `1px solid ${getMoodColor(user.todayMood)}40`,
                  fontWeight: 600,
                  textTransform: 'capitalize',
                  '&:hover': {
                    background: `${getMoodColor(user.todayMood)}30`,
                    transform: 'translateY(-1px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              />
            </Stack>
          </motion.div>
        )}

        {/* Right Side Actions */}
        <Stack direction="row" alignItems="center" spacing={1.5}>
          {/* Theme Toggle */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconButton
              onClick={toggleTheme}
              sx={{
                background: darkMode
                  ? 'rgba(255, 255, 255, 0.1)'
                  : 'rgba(0, 0, 0, 0.05)',
                color: darkMode ? '#f59e0b' : '#6366f1',
                borderRadius: 2,
                width: 44,
                height: 44,
                '&:hover': {
                  background: darkMode
                    ? 'rgba(255, 255, 255, 0.15)'
                    : 'rgba(0, 0, 0, 0.08)',
                  transform: 'rotate(180deg)'
                },
                transition: 'all 0.5s ease'
              }}
            >
              {darkMode ? <LightMode /> : <DarkMode />}
            </IconButton>
          </motion.div>

          {/* Notifications */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconButton
              sx={{
                background: darkMode
                  ? 'rgba(255, 255, 255, 0.1)'
                  : 'rgba(0, 0, 0, 0.05)',
                color: darkMode ? '#f8fafc' : '#475569',
                borderRadius: 2,
                width: 44,
                height: 44,
                '&:hover': {
                  background: darkMode
                    ? 'rgba(255, 255, 255, 0.15)'
                    : 'rgba(0, 0, 0, 0.08)',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              <Badge
                badgeContent={unreadNotifications}
                sx={{
                  '& .MuiBadge-badge': {
                    background: 'linear-gradient(135deg, #ef4444, #f97316)',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '0.7rem',
                    minWidth: 18,
                    height: 18,
                    borderRadius: '9px',
                    border: `2px solid ${darkMode ? '#0f172a' : '#ffffff'}`,
                    boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)'
                  }
                }}
              >
                <Notifications fontSize="small" />
              </Badge>
            </IconButton>
          </motion.div>

          {/* User Profile */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <IconButton
              onClick={handleMenu}
              sx={{
                p: 0,
                borderRadius: 2,
                border: `2px solid ${getMoodColor(user.todayMood)}40`,
                '&:hover': {
                  border: `2px solid ${getMoodColor(user.todayMood)}60`,
                  transform: 'translateY(-1px)',
                  boxShadow: `0 8px 20px ${getMoodColor(user.todayMood)}30`
                },
                transition: 'all 0.3s ease'
              }}
            >
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  background: `linear-gradient(135deg, ${getMoodColor(user.todayMood)}, var(--primary-500))`,
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '1rem'
                }}
              >
                {user.name.charAt(0)}
              </Avatar>
            </IconButton>
          </motion.div>

          {/* Enhanced Profile Menu */}
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            sx={{
              '& .MuiPaper-root': {
                minWidth: 280,
                background: darkMode
                  ? 'rgba(15, 23, 42, 0.95)'
                  : 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                border: darkMode
                  ? '1px solid rgba(255, 255, 255, 0.1)'
                  : '1px solid rgba(0, 0, 0, 0.05)',
                borderRadius: 3,
                mt: 1,
                boxShadow: darkMode
                  ? '0 20px 40px rgba(0, 0, 0, 0.3)'
                  : '0 20px 40px rgba(0, 0, 0, 0.1)',
                overflow: 'visible',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: -8,
                  right: 20,
                  width: 16,
                  height: 16,
                  background: darkMode
                    ? 'rgba(15, 23, 42, 0.95)'
                    : 'rgba(255, 255, 255, 0.95)',
                  border: darkMode
                    ? '1px solid rgba(255, 255, 255, 0.1)'
                    : '1px solid rgba(0, 0, 0, 0.05)',
                  borderBottom: 'none',
                  borderRight: 'none',
                  transform: 'rotate(45deg)',
                  zIndex: -1
                }
              }
            }}
          >
            {/* User Info Header */}
            <Box sx={{ p: 3, pb: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar
                  sx={{
                    width: 50,
                    height: 50,
                    background: `linear-gradient(135deg, ${getMoodColor(user.todayMood)}, var(--primary-500))`,
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '1.2rem'
                  }}
                >
                  {user.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    Hello, {user.name}!
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip
                      size="small"
                      icon={<span style={{ fontSize: '12px' }}>{getMoodEmoji(user.todayMood)}</span>}
                      label={user.todayMood}
                      sx={{
                        background: `${getMoodColor(user.todayMood)}20`,
                        color: getMoodColor(user.todayMood),
                        fontSize: '0.7rem',
                        height: 24,
                        textTransform: 'capitalize'
                      }}
                    />
                    <Chip
                      size="small"
                      icon={<Favorite sx={{ fontSize: '12px !important', color: '#ec4899 !important' }} />}
                      label={`${user.moodStreak}d`}
                      sx={{
                        background: 'rgba(236, 72, 153, 0.1)',
                        color: '#ec4899',
                        fontSize: '0.7rem',
                        height: 24
                      }}
                    />
                  </Stack>
                </Box>
              </Stack>
            </Box>

            <Divider sx={{ mx: 2, opacity: 0.3 }} />

            {/* Menu Items */}
            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/profile");
              }}
              sx={{
                py: 1.5,
                px: 3,
                "&:hover": {
                  background: darkMode
                    ? "rgba(255, 255, 255, 0.05)"
                    : "rgba(0, 0, 0, 0.03)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <AccountCircle sx={{ color: "var(--primary-500)" }} />
              </ListItemIcon>
              <Typography sx={{ fontWeight: 500 }}>Profile & Settings</Typography>
            </MenuItem>

            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/progress");
              }}
              sx={{
                py: 1.5,
                px: 3,
                "&:hover": {
                  background: darkMode
                    ? "rgba(255, 255, 255, 0.05)"
                    : "rgba(0, 0, 0, 0.03)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Insights sx={{ color: "var(--serene-green)" }} />
              </ListItemIcon>
              <Typography sx={{ fontWeight: 500 }}>My Progress</Typography>
            </MenuItem>

            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/help");
              }}
              sx={{
                py: 1.5,
                px: 3,
                "&:hover": {
                  background: darkMode
                    ? "rgba(255, 255, 255, 0.05)"
                    : "rgba(0, 0, 0, 0.03)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <HelpOutline sx={{ color: "var(--warm-orange)" }} />
              </ListItemIcon>
              <Typography sx={{ fontWeight: 500 }}>Help & Support</Typography>
            </MenuItem>

            <Divider sx={{ mx: 2, my: 1, opacity: 0.3 }} />

            <MenuItem
              onClick={() => {
                handleClose();
                navigate("/logout");
              }}
              sx={{
                py: 1.5,
                px: 3,
                color: "#ef4444",
                "&:hover": {
                  background: "rgba(239, 68, 68, 0.05)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <ExitToApp sx={{ color: "#ef4444" }} />
              </ListItemIcon>
              <Typography sx={{ fontWeight: 500, color: "#ef4444" }}>
                Sign Out
              </Typography>
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
