import { Navigate, Route, Routes } from "react-router-dom";
import RotaPrivada from "./RotaPrivada";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Despesas from "../pages/Despesas";
import Usuarios from "../pages/Usuarios";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/despesas"
        element={
          <RotaPrivada>
            <Despesas />
          </RotaPrivada>
        }
      />
      <Route
        path="/usuarios"
        element={
          <RotaPrivada>
            <Usuarios />
          </RotaPrivada>
        }
      />
      <Route path="*" element={<Navigate to="/despesas" replace />} />
    </Routes>
  );
}
