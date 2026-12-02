import { api } from "./api";

export const usuariosService = {
  listar: () => api("/usuarios"),
  buscarPorId: (id) => api(`/usuarios/${id}`),
};
