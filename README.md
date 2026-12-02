# Projeto CRUD de Alunos (versão simples)

Projeto de exemplo para aula de técnico em DS: um CRUD de alunos com **Node.js + Express + MySQL** no back-end e **HTML + JavaScript** no front-end.

## O que o projeto faz

- **C**reate: cadastrar aluno
- **R**ead: listar alunos e buscar por ID
- **U**pdate: editar aluno
- **D**elete: excluir aluno

## Estrutura dos arquivos

```text
Projeto-CRUD-de-Alunos/
├── banco.sql            # Script para criar o banco e a tabela
├── server.js            # Back-end: servidor, conexão com MySQL e rotas
├── package.json         # Dependências e script de start
└── frontend/
    ├── index.html       # Tela de listagem
    ├── app.js           # JS da listagem/exclusão
    ├── cadastrar.html   # Tela de cadastro
    ├── cadastrar.js     # JS do cadastro
    ├── editar.html      # Tela de edição
    └── editar.js        # JS da edição
```

## Como front, back e banco se conectam

1. **Banco (MySQL)**: guarda os dados na tabela `alunos` do banco `escola_db`.
2. **Back-end (`server.js`)**: conecta no MySQL e cria rotas como `GET /alunos`, `POST /alunos`, etc.
3. **Front-end (`frontend/*.js`)**: usa `fetch(...)` para chamar as rotas do back-end e mostrar/salvar dados na tela.

Fluxo exemplo (cadastrar):
`cadastrar.js` → `POST /alunos` → `server.js` → `INSERT` no MySQL → resposta JSON → volta para `index.html`.

## Como rodar

### 1. Criar o banco
1. Abra o MySQL Workbench (ou outro cliente).
2. Execute o arquivo `banco.sql`.

### 2. Conferir usuário/senha do MySQL
No `server.js`, ajuste se necessário:

```js
user: "root",
password: "senai",
```

### 3. Instalar dependências
No terminal, dentro da pasta do projeto:

```bash
npm install
```

### 4. Iniciar o servidor

```bash
npm start
```

### 5. Abrir no navegador

Acesse: [http://localhost:3000](http://localhost:3000)

> Importante: abra pelo `localhost:3000` (servidor), não clicando duas vezes no HTML.

## Rotas da API

| Método | Rota          | O que faz                  |
|--------|---------------|----------------------------|
| GET    | `/alunos`     | Lista todos os alunos      |
| GET    | `/alunos/:id` | Busca um aluno por ID      |
| POST   | `/alunos`     | Cadastra um novo aluno     |
| PUT    | `/alunos/:id` | Atualiza um aluno          |
| DELETE | `/alunos/:id` | Exclui um aluno            |

## Observações para estudo

- O código foi comentado para facilitar o entendimento.
- O projeto usa `mysql2/promise` para poder usar `async/await`.
- As queries usam `?` (parâmetros) para evitar SQL injection.
- O `server.js` também serve a pasta `frontend`, por isso tudo roda na mesma porta.
