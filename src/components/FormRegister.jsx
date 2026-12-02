import { useState } from "react";
import Campo from "./Campo";
import Alerta from "./Alerta";

export default function FormRegister({ onSubmit }) {
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    setCarregando(true);
    try {
      await onSubmit(form);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form className="card form" onSubmit={enviar}>
      <h2>Criar conta</h2>
      <Alerta>{erro}</Alerta>
      <Campo label="Nome" name="nome" value={form.nome} onChange={alterar} required />
      <Campo
        label="E-mail"
        name="email"
        type="email"
        value={form.email}
        onChange={alterar}
        required
      />
      <Campo
        label="Senha"
        name="senha"
        type="password"
        value={form.senha}
        onChange={alterar}
        required
      />
      <button className="btn" disabled={carregando}>
        {carregando ? "Criando..." : "Cadastrar"}
      </button>
    </form>
  );
}
