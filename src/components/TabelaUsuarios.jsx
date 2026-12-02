import { formatarData } from "../utils/formatadores";

export default function TabelaUsuarios({ usuarios }) {
  if (usuarios.length === 0) {
    return <p className="vazio">Nenhum usuário encontrado.</p>;
  }

  return (
    <div className="card tabela-wrap">
      <table className="tabela">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Criado em</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nome}</td>
              <td>{u.email}</td>
              <td>{formatarData(u.criado_em)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
