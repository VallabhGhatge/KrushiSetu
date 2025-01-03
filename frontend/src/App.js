import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./auth/LogIn.jsx";
import Signup from "./auth/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import User from "./auth/ProfileForm.jsx";
import { useTranslation } from "react-i18next";
import LanguageSelector from "./language/LanguageSelector.jsx";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Dashboard />} />
          <Route path="/userform" element={<User />} />
          <Route path="/" element={<LanguageSelector />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
