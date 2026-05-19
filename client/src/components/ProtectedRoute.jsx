import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LogoLoader from "./LogoLoader";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LogoLoader label="Loading Populens..." />;
  }

  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  }

  return children;
};

export default ProtectedRoute;
