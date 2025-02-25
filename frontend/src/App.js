import React from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./auth/LogIn.jsx";
import Signup from "./auth/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import User from "./auth/ProfileForm.jsx";
import LanguageSelector from "./language/LanguageSelector.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Search from "./pages/Search.jsx";
import ThemeProvider from "./ThemeProvider";
import ColorTheme from "./pages/ColorTheme.jsx";
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          {/* <Route path="/signup" element={<Signup />} /> */}
          <Route path="/home" element={<Dashboard />} />
          <Route path="/userform" element={<User />} />
          {/* <Route path="/" element={<LanguageSelector />} /> */}
          <Route path="/" element={<Dashboard />} />

          {/* <Route
            path="/search"
            element={<Dashboard onSearchInputClick={() => {}} />}
          /> */}
        </Routes>
      </Router>
    </div>
  );
};

export default App;
