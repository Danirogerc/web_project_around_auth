import { Navigate } from "react-router-dom";

export function ProtectedRoute({ isCheckingAuth, isAuthorized, children }) {
  if (isCheckingAuth) return <p>Comprobando autorización...</p>;
  return isAuthorized ? children : <Navigate to="/signin" replace />;
}
