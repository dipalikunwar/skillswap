import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    // user logged in nahi hai
    return <Navigate to="/login" replace />;
  }

  // user logged in hai
  return children;
};

export default ProtectedRoute;
