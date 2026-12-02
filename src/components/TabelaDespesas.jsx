import { formatarData, formatarMoeda } from "../utils/formatadores";

export default function TabelaDespesas({ despesas, onEditar, onDeletar }) {
  if (despesas.length === 0) {
    return <p className="vazio">Nenhuma despesa cadastrada.</p>;
  }

  return (
    <div className="card tabela-wrap">
      <table className="tabela">
        <thead>
          <tr>
            <th></th>
            <th>Descrição</th>
            <th>Valor</th>
            <th>Criado em</th>
            <th>Usuário</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {despesas.map((d) => (
            <tr key={d.id}>
              <td>{d.icone}</td>
              <td>{d.descricao}</td>
              <td>{formatarMoeda(d.valor)}</td>
              <td>{formatarData(d.criado_em)}</td>
              <td>{d.usuarios_id}</td>
              <td className="tabela__acoes">
                <button className="btn btn--secundario" onClick={() => onEditar(d)}>
                  Editar
                </button>
                <button className="btn btn--perigo" onClick={() => onDeletar(d)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
