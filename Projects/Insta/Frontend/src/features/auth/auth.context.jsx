import { createContext, useState, useEffect } from "react";
import { login, register, getMe, logout as logoutRequest } from "./services/auth.api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  // separate from `loading` (used for login/register submits) so routes
  // can tell "we don't know yet" apart from "we checked, no user"
  const [checkingAuth, setCheckingAuth] = useState(true);

  // restore session on first load using the httpOnly auth cookie
  useEffect(() => {
    let isMounted = true;

    async function restoreSession() {
      try {
        const data = await getMe();
        if (isMounted) setUser(data.user);
      } catch {
        // no valid session — that's fine, user stays null
        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setCheckingAuth(false);
      }
    }

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logoutRequest();
    } catch (err) {
      console.log(err);
    } finally {
      setUser(null);
    }
  };

  const handleLogin = async (username, password) => {
    setLoading(true);

    try {
      const response = await login(username, password);

      setUser(response.user);
      return response;

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (username, email, password) => {
    setLoading(true);

    try {
      const response = await register(username, email, password);

      setUser(response.user);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        checkingAuth,
        handleLogin,
        handleRegister,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
