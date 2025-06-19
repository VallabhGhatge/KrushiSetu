import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./auth/LogIn.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import User from "./auth/ProfileForm.jsx";
import { Fab } from '@mui/material';
import { Add } from '@mui/icons-material';
import { colors } from './ColorFont/color';

const App = () => {
  const [userData, setUserData] = useState(JSON.parse(localStorage.getItem('userData')) || null);

  const handleButtonClick = () => {
    if (!userData) {
      window.location.href = '/login';
    } else {
      window.location.href = '/home';
    }
  };

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/userform" element={<User />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
        {(userData?.role === 'Buyer' || userData?.role === 'Seller') && (
          <Fab
            color="primary"
            aria-label="add"
            onClick={handleButtonClick}
            sx={{
              position: 'fixed',
              bottom: 32,
              right: 32,
              zIndex: 2000,
              boxShadow: 6,
              backgroundImage: colors.button,
              '&:hover': {
                backgroundImage: colors.button,
                opacity: 0.9
              }
            }}
          >
            <Add />
          </Fab>
        )}
      </Router>
    </div>
  );
};

export default App;