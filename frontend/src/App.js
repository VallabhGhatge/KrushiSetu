import React, { useEffect, useState } from "react";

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
import { themes } from "./ColorFont/themes.js";
const App = () => {
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme && themes[storedTheme] ? storedTheme : "classic"; // Ensure valid theme
  });

  // useEffect(() => {
  //   const userId = "67bc629b627bb3fdecd6b04c";
  //   fetch(`http://localhost:5000/api/users/${userId}/theme`)
  //     .then((response) => response.json())
  //     .then((data) => {
  //       const theme = data.theme;
  //       localStorage.setItem("theme", theme);
  //       setTheme(theme);
  //     })
  //     .catch((error) => console.error("Error fetching user theme", error));
  // }, []);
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
