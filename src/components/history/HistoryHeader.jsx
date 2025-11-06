import React from "react";
import { Box, Typography, Paper, TextField, InputAdornment } from "@mui/material";
import { History, Search } from "@mui/icons-material";
import { motion } from "framer-motion";

const HistoryHeader = ({ darkMode, searchTerm, setSearchTerm }) => (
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
          ? "linear-gradient(135deg, rgba(30,30,40,0.95), rgba(15,23,42,0.95))"
          : "linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.95))",
        backdropFilter: "blur(20px)",
        border: darkMode
          ? "1px solid rgba(255,255,255,0.1)"
          : "1px solid rgba(0,0,0,0.05)",
        borderRadius: 3,
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(135deg, var(--primary-500), var(--gentle-purple))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Your Journey History
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.8 }}>
            Track your progress and reflect on your wellness journey
          </Typography>
        </Box>
        <History sx={{ fontSize: 64, color: "var(--primary-500)", opacity: 0.7 }} />
      </Box>

      <TextField
        placeholder="Search your history..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search sx={{ color: "var(--primary-500)" }} />
            </InputAdornment>
          ),
          sx: {
            borderRadius: 3,
            background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.02)",
          },
        }}
      />
    </Paper>
  </motion.div>
);

export default HistoryHeader;
