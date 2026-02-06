import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // 🔥 backend simulation
    const loggedUser = {
      name: "Dipali",
      email
    };

    setUser(loggedUser);
    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-btn" onClick={handleLogin}>
          Login
        </button>

        <div className="auth-footer">
          <span className="auth-link" onClick={() => navigate("/forgot-password")}>
            Forgot your password?
          </span>

          <span className="auth-link" onClick={() => navigate("/register")}>
            Don’t have an account? Register
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;
