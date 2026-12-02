# EcoNoMia - Front de teste

Front-end em React (Vite) para testar a API EcoNoMia: login, cadastro, despesas e usuários.

## Como rodar

```bash
npm install
cp .env.example .env   # ajuste VITE_API_URL para a porta do seu backend
npm run dev
```

Abra http://localhost:5173

## Estrutura

```
src/
├── components/   # peças reutilizáveis (Navbar, formulários, tabelas, Alerta...)
├── context/      # AuthContext (token e usuário logado)
├── hooks/        # useAuth
├── pages/        # Login, Register, Despesas, Usuarios
├── routes/       # AppRoutes e RotaPrivada
├── services/     # chamadas à API (api, auth, despesas, usuarios)
├── styles/       # CSS global
└── utils/        # formatadores e helpers
```

## Rotas da API usadas

| Método | Rota | Uso |
| --- | --- | --- |
| POST | /auth/login | login (`email`, `senha_hash`) |
| POST | /auth/register | cadastro (`nome`, `email`, `senha_hash`) |
| GET | /despesas | listar |
| POST | /despesas | criar (`icone`, `descricao`, `valor`) |
| PUT | /despesas/:id | atualizar |
| DELETE | /despesas/:id | deletar |
| GET | /usuarios | listar |

## Observações sobre o backend

Ao testar, notei pontos que valem atenção no backend:

- **Senha em texto puro:** o login compara `usuario.senha_hash !== senha_hash` direto, ou seja, a senha é salva e comparada sem hash. Use `bcrypt` (hash no cadastro e `bcrypt.compare` no login).
- **`PUT` e `DELETE` de despesas não têm `autenticarToken`:** qualquer pessoa pode editar/apagar qualquer despesa. Também não checam se a despesa é do usuário logado.
- **Token sem `role`:** o `jwt.sign` do login só inclui `id`, `nome` e `email`. Por isso a checagem de admin só funciona pelo `EMAIL_ADM`.
- **`GET /usuarios` retorna `SELECT *`:** inclui `senha_hash` na resposta.
- **`POST /usuarios` exige token**, mas `/auth/register` não, então o cadastro do front usa `/auth/register`.
- **CORS** está liberado para todos (`cors()`); ok para teste.
