const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const TOKEN_KEY = "economia_token";
const USUARIO_KEY = "economia_usuario";

export const armazenamento = {
  getToken: () => localStorage.getItem(TOKEN_KEY),
  getUsuario: () => {
    try {
      return JSON.parse(localStorage.getItem(USUARIO_KEY));
    } catch {
      return null;
    }
  },
  salvar: (token, usuario) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USUARIO_KEY, JSON.stringify(usuario));
  },
  limpar: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USUARIO_KEY);
  },
};

// Função central: todas as chamadas à API passam por aqui.
export async function api(caminho, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = armazenamento.getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Não foi possível conectar na API. Ela está rodando?");
  }

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    // Token expirado/inválido: derruba a sessão
    if (auth && (resposta.status === 401 || resposta.status === 403) && armazenamento.getToken()) {
      const msg = dados.erro || dados.message || "";
      if (msg.includes("TOKEN")) {
        armazenamento.limpar();
        window.dispatchEvent(new Event("economia:sessao-expirada"));
      }
    }
    const erro = new Error(dados.erro || dados.message || `Erro ${resposta.status}`);
    erro.status = resposta.status;
    throw erro;
  }

  return dados;
}

export { API_URL };
