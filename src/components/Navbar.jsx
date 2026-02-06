import { useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 onClick={() => navigate("/")}>SkillSwap</h2>

      {!user ? (
        <div>
          <button className="nav-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="nav-btn outline" onClick={() => navigate("/register")}>
            Register
          </button>
        </div>
      ) : (
        <div className="nav-user">
          <span>Hi, {user.name}</span>
          <button className="nav-btn outline" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
