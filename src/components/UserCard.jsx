import { useNavigate } from "react-router-dom";

const UserCard = ({ user, isLoggedIn }) => {
  const navigate = useNavigate();

  const handleSwap = () => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      alert(`Swap request sent to ${user.name}`);
    }
  };

  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Can Teach: {user.canTeach}</p>
      <p>Wants to Learn: {user.wantsToLearn}</p>
      <p><strong>Match Score:</strong> {user.score}%</p>

      <button className="primary-btn full" onClick={handleSwap}>
        Request Swap
      </button>
    </div>
  );
};

export default UserCard;
