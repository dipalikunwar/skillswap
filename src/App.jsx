import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddSkill from "./pages/AddSkill";
import ForgotPassword from "./pages/ForgotPassword";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [user, setUser] = useState(null);

  // 🔹 page refresh ke baad user load
  useEffect(() => {
    const savedUser = localStorage.getItem("skillswap_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔹 user change hone par localStorage update
  useEffect(() => {
    if (user) {
      localStorage.setItem("skillswap_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("skillswap_user");
    }
  }, [user]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home user={user} setUser={setUser} />}
        />

        <Route
          path="/login"
          element={<Login setUser={setUser} />}
        />

        <Route
          path="/register"
          element={<Register setUser={setUser} />}
        />

        {/* 🔒 PROTECTED ROUTE */}
        <Route
          path="/add-skill"
          element={
            <ProtectedRoute user={user}>
              <AddSkill user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
