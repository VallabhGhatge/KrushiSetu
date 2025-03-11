import React, { useEffect, useState } from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./auth/LogIn.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import User from "./auth/ProfileForm.jsx";
import { themes } from "./ColorFont/themes.js";
import { fontThemes } from "./ColorFont/fontTheme.js";
import { url } from "./ConstUrl/Url.js";
import { auth } from "./auth/firebase-config/firebase.js";
const App = () => {
  // const [theme, setTheme] = useState(() => {
  //   const storedTheme = localStorage.getItem("theme");
  //   return storedTheme && themes[storedTheme] ? storedTheme : "classic";
  // });

  // const [selectedFontTheme, setSelectedFontTheme] = useState(() => {
  //   const storedFontTheme = localStorage.getItem("fontTheme");
  //   return storedFontTheme && fontThemes[storedFontTheme]
  //     ? storedFontTheme
  //     : "classic";
  // });

  // const fetchUserData = () => {};

  // useEffect(() => {
  //   fetchUserData();
  //   const userId = "67ce83a2fce266442302c212"; //for test purposes only
  //   fetch(`${url}/api/users/${userId}/theme`)
  //     .then((response) => response.json())
  //     .then((data) => {
  //       const theme = data.theme;
  //       localStorage.setItem("theme", theme);

  //       setTheme(theme);

  //       const fontTheme = data.fontTheme;
  //       localStorage.setItem("fontTheme", fontTheme);
  //       setSelectedFontTheme(fontTheme);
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
