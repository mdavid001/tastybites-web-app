import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Box,
  IconButton,
  Button,
  Paper,
  CssBaseline,
  createTheme,
  ThemeProvider,
} from '@mui/material';

import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Link } from 'react-router-dom';

import { useDarkMode } from '../context/DarkModeContext'; // ✅ import context

interface Customer {
  id: number;
  first_name: string;
  surname: string;
  middle_name?: string;
  dob: string;
  address: string;
  reg_date?: string;
}

export default function ViewCustomer() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  const { darkMode, toggleDarkMode } = useDarkMode(); // ✅ use global dark mode

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  useEffect(() => {
    axios
      .get('/api/customers')
      .then((res) => setCustomers(res.data))
      .catch(console.error);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4 }}>
        {/* Header: dark mode + back button */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <IconButton onClick={toggleDarkMode}>
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>

          <Button
            component={Link}
            to="/"
            variant="outlined"
            startIcon={<HomeIcon />}
          >
            Back to Home
          </Button>
        </Box>

        {/* Title */}
        <Typography variant="h4" gutterBottom align="center">
          Customer List
        </Typography>

        {/* Customer List */}
        {customers.length === 0 ? (
          <Typography align="center">No customers found.</Typography>
        ) : (
          <List>
            {customers.map((cust) => (
              <Paper
                key={cust.id}
                elevation={3}
                sx={{ mb: 2, p: 2, borderRadius: 2 }}
              >
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <Typography variant="h6">
                        {cust.first_name} {cust.middle_name ?? ''} {cust.surname}
                      </Typography>
                    }
                    secondary={
                      <>
                        <Typography variant="body2">
                          <strong>Date of Birth:</strong> {cust.dob}
                        </Typography>
                        <Typography variant="body2">
                          <strong>Address:</strong> {cust.address}
                        </Typography>
                        {cust.reg_date && (
                          <Typography variant="body2">
                            <strong>Date of Registration:</strong>{' '}
                            {cust.reg_date}
                          </Typography>
                        )}
                      </>
                    }
                  />
                </ListItem>
              </Paper>
            ))}
          </List>
        )}
      </Box>
    </ThemeProvider>
  );
}
