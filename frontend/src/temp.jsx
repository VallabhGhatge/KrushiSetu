import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSelector from "./LanguageSelector";
import Login from "./auth/LogIn.jsx";
import Signup from "./auth/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import User from "./auth/ProfileForm.jsx";

const App = () => {
  const { t } = useTranslation();
  const [languageSelected, setLanguageSelected] = useState(false);

  return (
    <Router>
      {!languageSelected ? (
        <LanguageSelector onSelect={() => setLanguageSelected(true)} />
      ) : (
        <>
          <h1>{t("welcome")}</h1>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/userform" element={<User />} />
          </Routes>
        </>
      )}
    </Router>
  );
};

export default App;
