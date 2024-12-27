import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./auth/LogIn.jsx";
import Signup from "./auth/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import User from "./auth/ProfileForm.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/userform" element={<User />} />
      </Routes>
    </Router>
  );
};

export default App;
