import React from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Typography, Box, Stack, Avatar, Chip, Button
} from "@mui/material";

const HistoryDialog = ({
  openDialog,
  setOpenDialog,
  selectedItem,
  activeTab,
  tabs,
  getEmotionColor,
  getEmotionEmoji,
  formatDate,
}) => {
  if (!selectedItem) return null;

  return (
    <Dialog
            open={openDialog}
            onClose={() => setOpenDialog(false)}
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
            {selectedItem && (
              <>
                <DialogTitle>
                  <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {tabs[activeTab].id === 'conversations' && 'Conversation Details'}
                    {tabs[activeTab].id === 'moods' && 'Mood Entry'}
                    {tabs[activeTab].id === 'journal' && (selectedItem.title || 'Journal Entry')}
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.7 }}>
                    {formatDate(selectedItem.timestamp)}
                  </Typography>
                </DialogTitle>
                
                <DialogContent>
                  {tabs[activeTab].id === 'conversations' && (
                    <Box>
                      {selectedItem.messages?.map((message, index) => (
                        <Box key={index} sx={{ mb: 2 }}>
                          <Stack direction="row" spacing={2} alignItems="flex-start">
                            <Avatar
                              sx={{
                                width: 32,
                                height: 32,
                                background: message.sender === 'user' 
                                  ? 'var(--primary-500)' 
                                  : 'var(--serene-green)'
                              }}
                            >
                              {message.sender === 'user' ? '👤' : '🤖'}
                            </Avatar>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="body1">
                                {message.text}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      ))}
                    </Box>
                  )}
                  
                  {tabs[activeTab].id === 'moods' && (
                    <Box>
                      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                        <Avatar
                          sx={{
                            width: 60,
                            height: 60,
                            background: getEmotionColor(selectedItem.mood),
                            fontSize: '2rem'
                          }}
                        >
                          {getEmotionEmoji(selectedItem.mood)}
                        </Avatar>
                        <Box>
                          <Typography variant="h4" sx={{ fontWeight: 700, textTransform: 'capitalize' }}>
                            {selectedItem.mood}
                          </Typography>
                          <Typography variant="h6" sx={{ opacity: 0.7 }}>
                            Intensity: {selectedItem.intensity}/10
                          </Typography>
                        </Box>
                      </Stack>
                      {selectedItem.notes && (
                        <Typography variant="body1">
                          {selectedItem.notes}
                        </Typography>
                      )}
                    </Box>
                  )}
                  
                  {tabs[activeTab].id === 'journal' && (
                    <Box>
                      <Typography variant="body1" sx={{ whiteSpace: 'pre-line', lineHeight: 1.8 }}>
                        {selectedItem.content}
                      </Typography>
                      {selectedItem.tags && selectedItem.tags.length > 0 && (
                        <Box sx={{ mt: 3 }}>
                          <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                            Tags:
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                            {selectedItem.tags.map((tag, idx) => (
                              <Chip
                                key={idx}
                                label={tag}
                                size="small"
                                sx={{
                                  background: 'rgba(99, 102, 241, 0.1)',
                                  color: 'var(--primary-500)'
                                }}
                              />
                            ))}
                          </Stack>
                        </Box>
                      )}
                    </Box>
                  )}
                </DialogContent>
    
                <DialogActions sx={{ p: 3 }}>
                  <Button onClick={() => setOpenDialog(false)} sx={{ borderRadius: 2 }}>
                    Close
                  </Button>
                </DialogActions>
              </>
            )}
          </Dialog>
  );
};

export default HistoryDialog;
