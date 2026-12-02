import { useEffect, useState } from "react";
import AuthPage from "./components/auth/AuthPage";
import DashboardPage from "./pages/DashboardPage";
import { readStorage } from "./lib/storage";

const TOKEN_KEY = "dynamboard-access-token";
const USER_KEY = "dynamboard-user";

export default function App() {
  const [session, setSession] = useState(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    return token ? { token, user: readStorage(USER_KEY, null) } : null;
  });

  useEffect(() => {
    function expireSession() {
      setSession(null);
    }
    window.addEventListener("dynamboard:session-expired", expireSession);
    return () => window.removeEventListener("dynamboard:session-expired", expireSession);
  }, []);

  function authenticate(token, user) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    setSession({ token, user });
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setSession(null);
  }

  return session ? <DashboardPage user={session.user} onLogout={logout} /> : <AuthPage onAuthenticated={authenticate} />;
}
