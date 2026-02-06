import { useNavigate } from "react-router-dom";

const Hero = ({ isLoggedIn }) => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/add-skill");
    } else {
      navigate("/login");
    }
  };

  return (
    <section className="hero">
      <h1>Exchange Skills. Grow Together.</h1>
      <p>Teach what you know. Learn what you need.</p>
      <button className="primary-btn" onClick={handleGetStarted}>
        Get Started
      </button>
    </section>
  );
};

export default Hero;
