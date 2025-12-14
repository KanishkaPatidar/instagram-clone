import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Profile from "./pages/profile/Profile";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <Routes>
        {/* If user is logged in, show Home, otherwise send to Register */}
        <Route path="/" element={user ? <Home /> : <Register />} />
        
        {/* If user is logged in, redirect away from login page to home */}
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        
        {/* If user is logged in, redirect away from register page to home */}
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />

        <Route path="/profile/:username" element={<Profile />} />
      </Routes>
    </Router>
  );
}

export default App;