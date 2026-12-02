import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function RotaPrivada({ children }) {
  const { autenticado } = useAuth();
  return autenticado ? children : <Navigate to="/login" replace />;
}
