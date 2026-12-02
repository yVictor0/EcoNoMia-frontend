import { Link, Navigate, useNavigate } from "react-router-dom";
import FormLogin from "../components/FormLogin";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login, autenticado } = useAuth();
  const navigate = useNavigate();

  if (autenticado) return <Navigate to="/despesas" replace />;

  async function entrar(email, senha) {
    await login(email, senha);
    navigate("/despesas");
  }

  return (
    <section className="pagina pagina--centro">
      <FormLogin onSubmit={entrar} />
      <p>
        Não tem conta? <Link to="/register">Cadastre-se</Link>
      </p>
    </section>
  );
}
