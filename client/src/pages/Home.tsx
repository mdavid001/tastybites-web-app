import {
  Box,
  Button,
  Typography,
  Stack,
  Paper,
  IconButton,
  useTheme,
  createTheme,
  ThemeProvider,
  CssBaseline,
  Switch
} from '@mui/material';
import { Link } from 'react-router-dom';

import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ListAltIcon from '@mui/icons-material/ListAlt';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

import { useState } from 'react';
import { useDarkMode } from '../context/DarkModeContext';
import logo from '../assets/logo.svg'; 

export default function Home() {
  const { darkMode, toggleDarkMode } = useDarkMode(); 

  const lightTheme = createTheme({
    palette: {
      mode: 'light',
      background: {
        default: '#f0f2f5',
      },
    },
  });

  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
      background: {
        default: '#121212',
      },
    },
  });

  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
          transition: 'all 0.3s ease',
        }}
      >
        <Paper
          elevation={6}
          sx={{
            p: 5,
            borderRadius: 4,
            textAlign: 'center',
            width: '100%',
            maxWidth: 500,
            transition: 'all 0.3s ease',
          }}
        >
          {/* Theme Toggle Button */}
          <Box sx={{ position: 'absolute', top: 20, right: 20 }}>
            <IconButton onClick={toggleDarkMode}>
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>

          {/* Logo */}
          <Box sx={{ mb: 3 }}>
            <img
              src={logo}
              alt="App Logo"
              style={{ width: '80px', height: '80px' }}
            />
          </Box>

          {/* Header Text */}
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Customer Management System
          </Typography>

          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            Easily manage your customers and their orders
          </Typography>

          {/* Buttons */}
          <Stack spacing={2} sx={{ mt: 4 }}>
            <Button
              variant="contained"
              component={Link}
              to="/create-customer"
              startIcon={<AddIcon />}
              size="large"
            >
              Create Customer
            </Button>

            <Button
              variant="outlined"
              component={Link}
              to="/view-customers"
              startIcon={<VisibilityIcon />}
              size="large"
            >
              View Customers
            </Button>

            <Button
              variant="outlined"
              component={Link}
              to="/update-customer"
              startIcon={<EditIcon />}
              size="large"
            >
              Update Customer
            </Button>

            <Button
              variant="outlined"
              color="error"
              component={Link}
              to="/delete-customer"
              startIcon={<DeleteIcon />}
              size="large"
            >
              Delete Customer
            </Button>
            
            <Button
              variant="contained"
              component={Link}
              to= "/create-order"
              startIcon={<AddIcon />}
              size="large"
            >
              Create Order
            </Button>


            <Button
              variant="outlined"
              component={Link}
              to="/orders"
              startIcon={<ListAltIcon />}
              size="large"
            >
              View Orders
            </Button>
          </Stack>
        </Paper>
      </Box>
    </ThemeProvider>
  );
}