import { useEffect } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { getToken } from "../services/api";

function ProtectedRoute() {
  const navigate = useNavigate();

  useEffect(() => {
    const onExpired = () => navigate("/login", { replace: true });
    window.addEventListener("auth-expired", onExpired);
    return () => window.removeEventListener("auth-expired", onExpired);
  }, [navigate]);

  if (!getToken()) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export default ProtectedRoute;
