import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";

// Guards routes that require a logged-in user.
// While the initial session check (getMe) is still running we render
// nothing rather than bouncing to /login, so a page refresh on a
// protected route doesn't flash-redirect a logged-in user.
const ProtectedRoute = ({ children }) => {
  const { user, checkingAuth } = useAuth();

  if (checkingAuth) {
    return null;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
