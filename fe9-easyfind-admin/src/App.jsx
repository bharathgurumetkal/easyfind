import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { styled, createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import axios from "axios";
import CssBaseline from '@mui/material/CssBaseline';
import MuiDrawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CheckIcon from '@mui/icons-material/Check';
import PeopleIcon from '@mui/icons-material/People';
import UploadIcon from '@mui/icons-material/Upload';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import AdminDashboard from "./components/Dashboard";
import ApproveItems from "./components/ManageItems";
import GiveToStudent from "./components/GiveToStudent";
import UploadItem from "./components/UploadItem";
import EditItem from "./components/EditItem";
import NotFound from './components/NotFound';

const drawerWidth = 240;

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
}));

const menuItems = [
  { text: 'Dashboard', path: '/admin', icon: <DashboardIcon /> },
  { text: 'Approve Items', path: '/admin/approve', icon: <CheckIcon /> },
  { text: 'Give to Student', path: '/admin/give', icon: <PeopleIcon /> },
  { text: 'Upload Item', path: '/admin/upload', icon: <UploadIcon /> },
  { text: 'Edit Items', path: '/admin/edit', icon: <CheckIcon /> },
];

// Child-frontend URL (role select page)
const CHILD_URL = import.meta.env.VITE_CHILD_URL || 'http://localhost:5173';

function AppContent() {
  const [open, setOpen] = useState(false);

  const handleDrawerToggle = () => setOpen(!open);

  // "Switch Role" — go back to child frontend role selection
  const handleSwitchRole = () => {
    window.location.href = `${CHILD_URL}/role-select`;
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Demo Mode top banner */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          bgcolor: '#fbbf24',
          color: '#92400e',
          textAlign: 'center',
          py: 0.5,
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
        }}
      >
        🚧 DEMO MODE — Admin Panel — Pre-loaded sample data
      </Box>

      <AppBar position="fixed" sx={{ mt: '28px' }}>
        <Toolbar>
          <IconButton color="inherit" onClick={handleDrawerToggle} edge="start" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            EasyFind — Admin Dashboard (Demo)
          </Typography>
        </Toolbar>
      </AppBar>

      <MuiDrawer
        variant="temporary"
        open={open}
        onClose={handleDrawerToggle}
        sx={{ '& .MuiDrawer-paper': { width: drawerWidth, mt: '28px' } }}
      >
        <Toolbar>
          <IconButton onClick={handleDrawerToggle}>
            <ChevronLeftIcon />
          </IconButton>
        </Toolbar>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} component={Link} to={item.path} onClick={handleDrawerToggle}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
          <ListItem button onClick={handleSwitchRole}>
            <ListItemIcon><ExitToAppIcon /></ListItemIcon>
            <ListItemText primary="Switch Role" />
          </ListItem>
        </List>
      </MuiDrawer>

      <Box component="main" sx={{ flexGrow: 1, p: 3, width: '100%', mt: '28px' }}>
        <Toolbar />
        <Container maxWidth="lg">
          <Routes>
            {/* Redirect root/login to admin dashboard directly */}
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="/login" element={<Navigate to="/admin" replace />} />

            {/* All admin routes — accessible without any auth check */}
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/approve" element={<ApproveItems />} />
            <Route path="/admin/give" element={<GiveToStudent />} />
            <Route path="/admin/upload" element={<UploadItem />} />
            <Route path="/admin/edit" element={<EditItem />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Container>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <Router>
      <ThemeProvider theme={createTheme()}>
        <AppContent />
      </ThemeProvider>
    </Router>
  );
}

export default App;
