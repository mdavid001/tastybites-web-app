import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box,
  TextField,
  Button,
  MenuItem,
  Autocomplete,
  Typography,
  Paper,
  CircularProgress,
  IconButton,
  CssBaseline,
} from '@mui/material';

import { Link } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useDarkMode } from '../context/DarkModeContext';

interface Customer {
  id: number;
  first_name: string;
  middle_name: string;
  surname: string;
  special_instructions?: string;
  next_reservation_date?: string; // ISO string
}

export default function CreateOrderPage() {
  const [formData, setFormData] = useState({
    customer_id: 0,
    product_name: '',
    quantity: 1,
    total_price: 0,
    payment_method: 'card',
    special_instructions: '',
    next_reservation_date: '',
  });

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  const { darkMode, toggleDarkMode } = useDarkMode();

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await axios.get('/api/customers/');
        const sorted = res.data.sort((a: Customer, b: Customer) =>
          a.first_name.localeCompare(b.first_name)
        );
        setCustomers(sorted);
      } catch (err) {
        console.error('Failed to fetch customers', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  useEffect(() => {
    if (selectedCustomer) {
      setFormData((prev) => ({
        ...prev,
        customer_id: selectedCustomer.id,
        special_instructions: selectedCustomer.special_instructions || '',
        next_reservation_date: selectedCustomer.next_reservation_date || '',
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        customer_id: 0,
        special_instructions: '',
        next_reservation_date: '',
      }));
    }
  }, [selectedCustomer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: { [key: string]: any } = { ...formData };

    if (!payload.special_instructions?.trim()) {
      delete payload.special_instructions;
    }

    if (!payload.next_reservation_date) {
      delete payload.next_reservation_date;
    }

    try {
      await axios.post('/api/orders', payload);
      alert('Order created!');
    } catch (error) {
      alert('Error creating order.');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <CssBaseline />

      {/* Top Controls */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <IconButton onClick={toggleDarkMode}>
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        <Button variant="outlined" component={Link} to="/" startIcon={<HomeIcon />}>
          Back to Home
        </Button>
      </Box>

      <Box
        maxWidth={500}
        margin="auto"
        p={4}
        component={Paper}
        elevation={4}
        borderRadius={3}
        sx={{
          bgcolor: darkMode ? 'grey.900' : 'background.paper',
          color: darkMode ? 'grey.100' : 'text.primary',
        }}
      >
        <Typography variant="h4" gutterBottom>
          Create Order
        </Typography>

        <form onSubmit={handleSubmit}>
          <Autocomplete
            options={customers}
            loading={loading}
            getOptionLabel={(option) =>
              `${option.first_name} ${option.middle_name} ${option.surname}`
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select Customer"
                required
                fullWidth
                margin="normal"
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loading ? <CircularProgress color="inherit" size={20} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                }}
              />
            )}
            value={selectedCustomer}
            onChange={(_, newValue) => setSelectedCustomer(newValue)}
            isOptionEqualToValue={(option, value) => option.id === value?.id}
          />

          <TextField
            label="Product Name"
            fullWidth
            margin="normal"
            value={formData.product_name}
            onChange={(e) => setFormData({ ...formData, product_name: e.target.value })}
            required
          />
          <TextField
            label="Quantity"
            type="number"
            fullWidth
            margin="normal"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
            required
          />
          <TextField
            label="Total Price"
            type="number"
            fullWidth
            margin="normal"
            value={formData.total_price}
            onChange={(e) =>
              setFormData({ ...formData, total_price: parseFloat(e.target.value) || 0 })
            }
            required
          />
          <TextField
            label="Payment Method"
            select
            fullWidth
            margin="normal"
            value={formData.payment_method}
            onChange={(e) => setFormData({ ...formData, payment_method: e.target.value })}
          >
            <MenuItem value="card">Card</MenuItem>
            <MenuItem value="cash">Cash</MenuItem>
            <MenuItem value="mobile_payment">Mobile Payment</MenuItem>
          </TextField>

          <TextField
            label="Special Instructions"
            fullWidth
            margin="normal"
            multiline
            minRows={2}
            value={formData.special_instructions}
            onChange={(e) =>
              setFormData({ ...formData, special_instructions: e.target.value })
            }
          />

          <TextField
            label="Next Reservation Date"
            fullWidth
            margin="normal"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={
              formData.next_reservation_date
                ? formData.next_reservation_date.split('T')[0]
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, next_reservation_date: e.target.value })
            }
          />

          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
            Submit
          </Button>
        </form>
      </Box>
    </Box>
  );
}
