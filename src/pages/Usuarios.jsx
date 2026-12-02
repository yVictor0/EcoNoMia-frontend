import { useEffect, useState } from "react";
import TabelaUsuarios from "../components/TabelaUsuarios";
import Alerta from "../components/Alerta";
import { usuariosService } from "../services/usuariosService";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await usuariosService.listar();
        // Admin recebe "usuarios" (lista); usuário comum recebe "meu_usuario" (objeto).
        if (dados.usuarios) setUsuarios(dados.usuarios);
        else if (dados.meu_usuario) setUsuarios([dados.meu_usuario]);
      } catch (err) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  return (
    <section className="pagina">
      <h1>Usuários</h1>
      <Alerta>{erro}</Alerta>
      {carregando ? <p className="vazio">Carregando...</p> : <TabelaUsuarios usuarios={usuarios} />}
    </section>
  );
}
