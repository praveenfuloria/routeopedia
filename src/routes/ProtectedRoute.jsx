import { Navigate, useLocation } from "react-router-dom";

import { getAuthState } from "../Utility/AuthUtility";

function ProtectedRoute({ children }) {
  const { isAuthenticated, currentuser } = getAuthState();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }}></Navigate>;
  }
  return children;
}

export default ProtectedRoute;
