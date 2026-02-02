import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { useDarkMode } from './context/DarkModeContext'; // 👈 import
import Home from './pages/Home';
import CreateCustomer from './pages/CreateCustomer';
import ViewCustomer from './pages/ViewCustomer';
import UpdateCustomer from './pages/UpdateCustomer';
import DeleteCustomer from './pages/DeleteCustomer';
import OrderHistoryPage from './pages/OrderHistoryPage';
import CreateOrderPage from './pages/CreateOrderPage';

function App() {
  const { darkMode } = useDarkMode(); // 👈 use global darkMode

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#FF8C00',
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div style={{ padding: 20 }}>
          <h1 style={{ color: '#FF8C00' }}>TastyBites Corp.</h1>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-customer" element={<CreateCustomer />} />
            <Route path="/view-customers" element={<ViewCustomer />} />
            <Route path="/update-customer" element={<UpdateCustomer />} />
            <Route path="/delete-customer" element={<DeleteCustomer />} />
            <Route path="/create-order" element={<CreateOrderPage />} />
            <Route path="/orders" element={<OrderHistoryPage />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
