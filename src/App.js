import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./auth/LogIn.jsx";
import Signup from "./auth/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";



const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default App;