import { api } from "./api";

export const authService = {
  // O backend espera o campo "senha_hash" (hoje recebe a senha pura).
  login: (email, senha) =>
    api("/auth/login", {
      method: "POST",
      auth: false,
      body: { email, senha_hash: senha },
    }),

  register: ({ nome, email, senha }) =>
    api("/auth/register", {
      method: "POST",
      auth: false,
      body: { nome, email, senha_hash: senha },
    }),
};
