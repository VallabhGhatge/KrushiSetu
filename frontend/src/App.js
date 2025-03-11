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
