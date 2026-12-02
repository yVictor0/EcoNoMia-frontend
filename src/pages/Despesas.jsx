import { useCallback, useEffect, useMemo, useState } from "react";
import FormDespesa from "../components/FormDespesa";
import TabelaDespesas from "../components/TabelaDespesas";
import Alerta from "../components/Alerta";
import { despesasService } from "../services/despesasService";
import { formatarMoeda } from "../utils/formatadores";

export default function Despesas() {
  const [despesas, setDespesas] = useState([]);
  const [editando, setEditando] = useState(null);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setErro("");
    try {
      const dados = await despesasService.listar();
      setDespesas(dados.despesas || []);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const total = useMemo(
    () => despesas.reduce((soma, d) => soma + Number(d.valor || 0), 0),
    [despesas]
  );

  async function salvar(dados) {
    if (editando) {
      await despesasService.atualizar(editando.id, dados);
      setEditando(null);
    } else {
      await despesasService.criar(dados);
    }
    await carregar();
  }

  async function deletar(despesa) {
    if (!window.confirm(`Excluir "${despesa.descricao}"?`)) return;
    try {
      await despesasService.deletar(despesa.id);
      await carregar();
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <section className="pagina">
      <div className="pagina__topo">
        <h1>Despesas</h1>
        <strong>Total: {formatarMoeda(total)}</strong>
      </div>

      <Alerta>{erro}</Alerta>

      <FormDespesa
        onSalvar={salvar}
        despesaEditando={editando}
        onCancelar={() => setEditando(null)}
      />

      {carregando ? (
        <p className="vazio">Carregando...</p>
      ) : (
        <TabelaDespesas despesas={despesas} onEditar={setEditando} onDeletar={deletar} />
      )}
    </section>
  );
}
