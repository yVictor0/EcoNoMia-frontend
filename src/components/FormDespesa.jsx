import { useEffect, useState } from "react";
import Campo from "./Campo";
import Alerta from "./Alerta";

const VAZIO = { icone: "💸", descricao: "", valor: "" };

// Serve para criar e editar: se vier "despesaEditando", entra em modo edição.
export default function FormDespesa({ onSalvar, despesaEditando, onCancelar }) {
  const [form, setForm] = useState(VAZIO);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (despesaEditando) {
      setForm({
        icone: despesaEditando.icone ?? "",
        descricao: despesaEditando.descricao ?? "",
        valor: despesaEditando.valor ?? "",
      });
    } else {
      setForm(VAZIO);
    }
  }, [despesaEditando]);

  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    setCarregando(true);
    try {
      await onSalvar({ ...form, valor: Number(form.valor) });
      if (!despesaEditando) setForm(VAZIO);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <form className="card form form--linha" onSubmit={enviar}>
      <h3>{despesaEditando ? "Editar despesa" : "Nova despesa"}</h3>
      <Alerta>{erro}</Alerta>
      <Campo label="Ícone" name="icone" value={form.icone} onChange={alterar} maxLength={8} />
      <Campo
        label="Descrição"
        name="descricao"
        value={form.descricao}
        onChange={alterar}
        required
      />
      <Campo
        label="Valor (R$)"
        name="valor"
        type="number"
        step="0.01"
        min="0"
        value={form.valor}
        onChange={alterar}
        required
      />
      <div className="form__acoes">
        <button className="btn" disabled={carregando}>
          {carregando ? "Salvando..." : despesaEditando ? "Atualizar" : "Adicionar"}
        </button>
        {despesaEditando && (
          <button type="button" className="btn btn--secundario" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
