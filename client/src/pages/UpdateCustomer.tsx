import { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  CssBaseline,
  createTheme,
  ThemeProvider,
  Typography,
  IconButton
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useDarkMode } from '../context/DarkModeContext';

export default function UpdateCustomer() {
  const [firstName, setFirstName] = useState('');
  const [surname, setSurname] = useState('');
  const [customer, setCustomer] = useState<any>(null);
  const {darkMode, toggleDarkMode} = useDarkMode();

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  const handleFetch = async () => {
    try {
      const res = await axios.get('/api/customers');
      const found = res.data.find(
        (c: any) =>
          c.first_name.toLowerCase() === firstName.toLowerCase() &&
          c.surname.toLowerCase() === surname.toLowerCase()
      );
      if (!found) throw new Error();
      setCustomer(found);
    } catch (err) {
      alert('Customer not found. Check name and try again.');
      console.error(err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomer({ ...customer, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`/api/customers/${customer.id}`, customer);
      alert('Customer updated successfully!');
    } catch (err) {
      alert('Error updating customer');
      console.error(err);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4 }}>
        {/* Header with Dark Mode & Home */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
         <IconButton onClick={toggleDarkMode}>
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Button component={Link} to="/" variant="outlined" startIcon={<HomeIcon />}>
            Back to Home
          </Button>
        </Box>

        <Typography variant="h5" gutterBottom align="center">
          Update Customer
        </Typography>

        {/* Name Fields to Search */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            label="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Surname"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            fullWidth
          />
        </Box>

        <Button onClick={handleFetch} variant="contained" fullWidth sx={{ mb: 3 }}>
          Fetch Customer
        </Button>

        {/* Update Form */}
        {customer && (
          <Box component="form" onSubmit={handleSubmit}>
            {['first_name', 'surname', 'middle_name', 'dob', 'address'].map((field) => (
              <TextField
                key={field}
                label={field.replace('_', ' ').toUpperCase()}
                name={field}
                value={customer[field] || ''}
                onChange={handleChange}
                margin="normal"
                fullWidth
              />
            ))}
            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Update
            </Button>
          </Box>
        )}
      </Box>
    </ThemeProvider>
  );
}
