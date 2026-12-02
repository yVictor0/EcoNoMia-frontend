import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { authService } from "../services/authService";
import { armazenamento } from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => armazenamento.getUsuario());
  const [token, setToken] = useState(() => armazenamento.getToken());

  const logout = useCallback(() => {
    armazenamento.limpar();
    setUsuario(null);
    setToken(null);
  }, []);

  const login = useCallback(async (email, senha) => {
    const dados = await authService.login(email, senha);
    armazenamento.salvar(dados.token, dados.usuario);
    setToken(dados.token);
    setUsuario(dados.usuario);
    return dados;
  }, []);

  // Quando a API responde "token inválido/expirado", o api.js dispara este evento.
  useEffect(() => {
    const aoExpirar = () => logout();
    window.addEventListener("economia:sessao-expirada", aoExpirar);
    return () => window.removeEventListener("economia:sessao-expirada", aoExpirar);
  }, [logout]);

  const valor = useMemo(
    () => ({ usuario, token, autenticado: Boolean(token), login, logout }),
    [usuario, token, login, logout]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
