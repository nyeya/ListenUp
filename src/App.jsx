import { useState } from 'react';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ChatInterface from './pages/ChatInterface';
import DashboardPage from './pages/DashboardPage';
import JournalPage from './pages/JournalPage';
import ExercisesPage from './pages/ExercisesPage';
import HistoryPage from './pages/HistoryPage';
import CrisisResourcesPage from './pages/CrisisResourcesPage';
import NextStepsPage from './pages/NextStepsPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import MyProgressPage from './pages/MyProgressPage';
import HelpSupportPage from './pages/HelpSupportPage';
import { Box, CssBaseline } from '@mui/material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { darkMode, toggleTheme } = useTheme();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      <CssBaseline />
      <Router>
        <Navbar toggleSidebar={toggleSidebar} brand="ListenUp" darkMode={darkMode} toggleTheme={toggleTheme} />
        <Box
          sx={{
            minHeight: '100vh',
            width: '100vw',
            background: darkMode
              ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
              : 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #dbeafe 100%)',
            display: 'flex',
            flexDirection: 'column',
            color: darkMode ? 'var(--text-dark)' : 'var(--text-light)',
            transition: 'background 0.3s',
          }}
        >
          <Box sx={{ display: 'flex', flex: 1, pt: '64px', height: 'calc(100vh - 64px)' }}>
            <Sidebar open={sidebarOpen} onClose={toggleSidebar} darkMode={darkMode} />
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                px: { xs: 0, sm: 2, md: 6 },
                py: 2,
                height: '100%',
                overflowY: 'auto',
                background: 'transparent',
              }}
            >
              <Box sx={{ width: '100%', maxWidth: 1400, flex: 1, display: 'flex', flexDirection: 'column', mx: 'auto' }}>
                <Routes>
                  <Route path="/" element={<DashboardPage darkMode={darkMode} />} />
                  <Route path="/chat" element={<ChatInterface darkMode={darkMode} />} />
                  <Route path="/exercises" element={<ExercisesPage darkMode={darkMode} />} />
                  <Route path="/journal" element={<JournalPage darkMode={darkMode} />} />
                  <Route path="/history" element={<HistoryPage darkMode={darkMode} />} />
                  <Route path="/crisis-resources" element={<CrisisResourcesPage darkMode={darkMode} />} />
                  <Route path="/next-steps" element={<NextStepsPage darkMode={darkMode} />} />
                  <Route path="/settings" element={<SettingsPage darkMode={darkMode} toggleTheme={toggleTheme} />} />
                  <Route path="/profile" element={<ProfilePage darkMode={darkMode} />} />
                  <Route path="/progress" element={<MyProgressPage darkMode={darkMode} />} />
                  <Route path="/help" element={<HelpSupportPage darkMode={darkMode} />} />
                </Routes>
              </Box>
            </Box>
          </Box>
        </Box>
      </Router>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;