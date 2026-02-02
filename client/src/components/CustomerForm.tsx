import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  TextField,
  Box,
  Checkbox,
  FormControlLabel,
  IconButton,
  CssBaseline,
  createTheme,
  ThemeProvider,
  Typography
} from '@mui/material';
import { useDarkMode } from '../context/DarkModeContext';
import HomeIcon from '@mui/icons-material/Home';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

interface Customer {
  first_name: string;
  surname: string;
  middle_name: string;
  dob: string;
  address: string;
  date_of_registration: string;
  developer_flag: boolean;
}

interface CustomerFormProps {
  onSubmit: (data: any) => void;
}

export default function CustomerForm({ onSubmit }: CustomerFormProps) {
  const [customer, setCustomer] = useState<Customer>({
    first_name: '',
    surname: '',
    middle_name: '',
    dob: '',
    address: '',
    date_of_registration: '',
    developer_flag: false,
  });

const { darkMode, toggleDarkMode } = useDarkMode(); 

  const [showDeveloperFlag, setShowDeveloperFlag] = useState(false);

  // Save dark mode setting on change
  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(customer);
    setCustomer({
      first_name: '',
      surname: '',
      middle_name: '',
      dob: '',
      address: '',
      date_of_registration: '',
      developer_flag: false,
    });
    setShowDeveloperFlag(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ maxWidth: 500, margin: 'auto', padding: 3 }}>
        {/* Top controls */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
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

        {/* Form */}
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="First Name"
            fullWidth
            margin="normal"
            value={customer.first_name}
            onChange={(e) =>
              setCustomer({ ...customer, first_name: e.target.value })
            }
          />
          <TextField
            label="Surname"
            fullWidth
            margin="normal"
            value={customer.surname}
            onChange={(e) =>
              setCustomer({ ...customer, surname: e.target.value })
            }
          />
          <TextField
            label="Middle Name"
            fullWidth
            margin="normal"
            value={customer.middle_name}
            onChange={(e) =>
              setCustomer({ ...customer, middle_name: e.target.value })
            }
          />
          <TextField
            label="Date of Birth"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={customer.dob}
            onChange={(e) =>
              setCustomer({ ...customer, dob: e.target.value })
            }
          />
          <TextField
            label="Home Address"
            fullWidth
            margin="normal"
            multiline
            rows={2}
            value={customer.address}
            onChange={(e) =>
              setCustomer({ ...customer, address: e.target.value })
            }
          />
          <TextField
            label="Date of Registration"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={customer.date_of_registration}
            onChange={(e) =>
              setCustomer({
                ...customer,
                date_of_registration: e.target.value,
              })
            }
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={showDeveloperFlag}
                onChange={(e) => setShowDeveloperFlag(e.target.checked)}
              />
            }
            label="Developer?"
          />

          {showDeveloperFlag && (
            <Typography sx={{ mt: 2 }}>
              mat no.(_23120111010)
            </Typography>
          )}

          <Button type="submit" variant="contained" color="primary" fullWidth>
            Submit
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
