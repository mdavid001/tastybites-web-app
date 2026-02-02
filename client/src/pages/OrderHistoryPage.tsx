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
import { useDarkMode } from '../context/DarkModeContext';

interface Order {
  id: number;
  product_name: string;
  quantity: number;
  total_price: number;
  special_instructions?: string;
  payment_method?: string;
  next_reservation_date?: string
  customer: {
    id: number;
    first_name: string;
    middle_name?: string;
    surname: string;
  };
}

export default function ViewOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const { darkMode, toggleDarkMode } = useDarkMode();

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  useEffect(() => {
    axios
      .get('/api/orders')
      .then((res) => setOrders(res.data))
      .catch(console.error);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ p: 4 }}>
        {/* Header */}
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
          Order List
        </Typography>

        {/* Orders */}
        {orders.length === 0 ? (
          <Typography align="center">No orders found.</Typography>
        ) : (
          <List>
            {orders.map((order) => (
              <Paper
                key={order.id}
                elevation={3}
                sx={{ mb: 2, p: 2, borderRadius: 2 }}
              >
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <Typography variant="h6">
                        {order.product_name}
                      </Typography>
                    }
                    secondary={
                      <>
                        <Typography variant="body2">
                        <strong>Customer:</strong> {order.customer.first_name} {order.customer.middle_name ?? ''} {order.customer.surname}
                        </Typography>
                        <Typography variant="body2">
                          <strong>Quantity:</strong> {order.quantity}
                        </Typography>
                        <Typography variant="body2">
                          <strong>Total Price:</strong> ₦{order.total_price}
                        </Typography>
                        
                          {order.special_instructions && (
                            <Typography variant="body2">
                              <strong>Instructions:</strong> {order.special_instructions}
                            </Typography>
                          )}
                          <Typography variant="body2">
                            <strong>Payment Method:</strong> {order.payment_method}
                          </Typography>
                          {order.next_reservation_date && (
                            <Typography variant="body2">
                              <strong>Next Reservation:</strong>{' '}
                              {new Date(order.next_reservation_date).toLocaleDateString()}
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
