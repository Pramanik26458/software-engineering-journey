import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";

// Guards auth pages (login/register) so an already-logged-in user
// is redirected to the feed instead of seeing the form again.
const PublicOnlyRoute = ({ children }) => {
  const { user, checkingAuth } = useAuth();

  if (checkingAuth) {
    return null;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PublicOnlyRoute;
