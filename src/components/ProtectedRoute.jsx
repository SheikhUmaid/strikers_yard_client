import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export default function ProtectedRoute({ children, loggedIn, openLogin }) {
  const location = useLocation();

  useEffect(() => {
    if (!loggedIn) {
      openLogin(location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loggedIn, location.pathname]);

  if (!loggedIn) {
    return null; // Don't render the page yet
  }

  return children;
}
