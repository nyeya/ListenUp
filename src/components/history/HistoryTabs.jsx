import React from "react";
import { Paper, Tabs, Tab, Stack, Avatar } from "@mui/material";
import { motion } from "framer-motion";

const HistoryTabs = ({ tabs, activeTab, setActiveTab, darkMode }) => (
 <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 0.6, delay: 0.2 }}
       >
         <Paper
           sx={{
             mb: 4,
             background: darkMode 
               ? 'rgba(30,30,40,0.95)' 
               : 'rgba(255,255,255,0.95)',
             backdropFilter: 'blur(20px)',
             border: darkMode 
               ? '1px solid rgba(255,255,255,0.1)' 
               : '1px solid rgba(0,0,0,0.05)',
             borderRadius: 3,
             overflow: 'hidden'
           }}
         >
           <Tabs
             value={activeTab}
             onChange={(e, newValue) => setActiveTab(newValue)}
             variant="scrollable"
             scrollButtons="auto"
             sx={{
               '& .MuiTab-root': {
                 minHeight: 72,
                 textTransform: 'none',
                 fontWeight: 600,
                 fontSize: '1rem'
               }
             }}
           >
             {tabs.map((tab, index) => (
               <Tab
                 key={tab.id}
                 label={
                   <Stack direction="row" alignItems="center" spacing={1}>
                     <Avatar
                       sx={{
                         width: 32,
                         height: 32,
                         background: `${tab.color}20`,
                         color: tab.color
                       }}
                     >
                       {tab.icon}
                     </Avatar>
                     <span>{tab.label}</span>
                   </Stack>
                 }
               />
             ))}
           </Tabs>
         </Paper>
       </motion.div>
);

export default HistoryTabs;
