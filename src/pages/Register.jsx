import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormRegister from "../components/FormRegister";
import Alerta from "../components/Alerta";
import { authService } from "../services/authService";

export default function Register() {
  const navigate = useNavigate();
  const [sucesso, setSucesso] = useState("");

  async function cadastrar(dados) {
    await authService.register(dados);
    setSucesso("Usuário criado! Redirecionando para o login...");
    setTimeout(() => navigate("/login"), 1200);
  }

  return (
    <section className="pagina pagina--centro">
      <Alerta tipo="sucesso">{sucesso}</Alerta>
      <FormRegister onSubmit={cadastrar} />
      <p>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </section>
  );
}
