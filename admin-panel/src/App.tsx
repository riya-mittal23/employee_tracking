import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import LoginPage from './pages/LoginPage';
import { useAuthStore } from './store/authStore';

const Dashboard = () => (
  <Box sx={{ p: 4 }}>
    <Typography variant="h4" component="h1" gutterBottom>
      Dashboard
    </Typography>
    <Typography variant="body1">
      Welcome to the Admin Panel
    </Typography>
  </Box>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = useAuthStore((state) => state.user);
  if (!user) return <Navigate to="/login" />;
  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
