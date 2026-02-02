import { useState } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  IconButton,
  Paper,
  CssBaseline,
  Stack
} from '@mui/material';

import DeleteIcon from '@mui/icons-material/Delete';
import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

import axios from 'axios';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../context/DarkModeContext';

interface Customer {
  id: number;
  first_name: string;
  surname: string;
  middle_name?: string;
  dob: string;
  address: string;
  reg_date?: string;
}

export default function DeleteCustomer() {
  const [name, setName] = useState('');
  const [matches, setMatches] = useState<Customer[]>([]);
  const [searchError, setSearchError] = useState('');
  const { darkMode, toggleDarkMode } = useDarkMode();

  const handleSearch = async () => {
    try {
      const res = await axios.get('/api/customers');
      const allCustomers: Customer[] = res.data;

      const matched = allCustomers.filter(
        (cust) =>
          cust.first_name.toLowerCase().trim() === name.toLowerCase().trim()
      );

      if (matched.length > 0) {
        setMatches(matched);
        setSearchError('');
      } else {
        setMatches([]);
        setSearchError('Name not found (try again or check spelling properly)');
      }
    } catch (err) {
      console.error(err);
      setSearchError('Something went wrong while searching.');
    }
  };

  const handleDelete = async (customerId: number, fullName: string) => {
    const confirm = window.confirm(
      `Are you sure you want to delete ${fullName}?`
    );
    if (!confirm) return;

    try {
      await axios.delete(`/api/customers/${customerId}`);
      alert(`${fullName} deleted`);

      // Remove from list without reloading
      setMatches((prev) => prev.filter((cust) => cust.id !== customerId));
    } catch (err) {
      alert('Error deleting customer');
      console.error(err);
    }
  };

  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <CssBaseline />

      {/* Top Controls */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <IconButton onClick={toggleDarkMode}>
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        <Button
          variant="outlined"
          component={Link}
          to="/"
          startIcon={<HomeIcon />}
        >
          Back to Home
        </Button>
      </Box>

      <Typography variant="h4" gutterBottom align="center">
        Delete Customer
      </Typography>

      <TextField
        label="Enter Customer First Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
        sx={{ mb: 2 }}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleSearch}
        fullWidth
      >
        Search
      </Button>

      {/* Error Message */}
      {searchError && (
        <Typography sx={{ mt: 2, color: 'error.main' }}>{searchError}</Typography>
      )}

      {/* Show Matching Customers */}
      <Stack spacing={2} sx={{ mt: 3 }}>
        {matches.map((cust) => (
          <Paper key={cust.id} sx={{ p: 2 }} elevation={3}>
            <Typography variant="h6">
              {cust.first_name} {cust.middle_name ?? ''} {cust.surname}
            </Typography>
            <Typography variant="body2"><strong>DOB:</strong> {cust.dob}</Typography>
            <Typography variant="body2"><strong>Address:</strong> {cust.address}</Typography>
            <Typography variant="body2"><strong>Date of registration:</strong> {cust.reg_date}</Typography>

            <Button
              variant="contained"
              color="error"
              startIcon={<DeleteIcon />}
              sx={{ mt: 1 }}
              onClick={() =>
                handleDelete(cust.id, `${cust.first_name} ${cust.surname}`)
              }
            >
              Delete
            </Button>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}
