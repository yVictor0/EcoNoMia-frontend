import { api } from "./api";

export const despesasService = {
  listar: () => api("/despesas"),
  buscarPorId: (id) => api(`/despesas/${id}`),
  listarPorUsuario: (usuarioId) => api(`/despesas/usuario/${usuarioId}`),
  criar: ({ icone, descricao, valor }) =>
    api("/despesas", { method: "POST", body: { icone, descricao, valor } }),
  atualizar: (id, { icone, descricao, valor }) =>
    api(`/despesas/${id}`, { method: "PUT", body: { icone, descricao, valor } }),
  deletar: (id) => api(`/despesas/${id}`, { method: "DELETE" }),
};
