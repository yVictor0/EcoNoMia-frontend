import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { autenticado, usuario, logout } = useAuth();
  const navigate = useNavigate();

  function sair() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <span className="navbar__logo">EcoNoMia</span>

      <nav className="navbar__links">
        {autenticado ? (
          <>
            <NavLink to="/despesas">Despesas</NavLink>
            <NavLink to="/usuarios">Usuários</NavLink>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Cadastrar</NavLink>
          </>
        )}
      </nav>

      {autenticado && (
        <div className="navbar__user">
          <span>{usuario?.nome}</span>
          <button className="btn btn--secundario" onClick={sair}>
            Sair
          </button>
        </div>
      )}
    </header>
  );
}
