// =========================================
// SERVIDOR DO CRUD DE ALUNOS
// =========================================
// Este arquivo é o "back-end":
// - cria o servidor com Express
// - conecta no banco MySQL
// - define as rotas (URLs) que o front-end usa

// 1) IMPORTAÇÕES: traz as bibliotecas que vamos usar
const express = require("express");       // Framework para criar o servidor e as rotas
const mysql = require("mysql2/promise");  // Biblioteca para conectar no MySQL (versão com async/await)
const cors = require("cors");             // Permite que o front acesse a API
const path = require("path");             // Ajuda a montar caminhos de pastas

// 2) CONFIGURAÇÃO DO SERVIDOR
const app = express();                    // Cria a aplicação Express
const porta = 3000;                       // Porta onde o servidor vai rodar

app.use(cors());                          // Libera acesso de outras origens (CORS)
app.use(express.json());                  // Permite ler JSON enviado no corpo (body) das requisições

// Serve os arquivos da pasta "frontend" (html, css, js)
// Assim, ao abrir http://localhost:3000, o index.html aparece automaticamente
app.use(express.static(path.join(__dirname, "frontend")));

// 3) CONEXÃO COM O BANCO DE DADOS
// Ajuste user/password se o seu MySQL usar outros dados
const conexao = mysql.createPool({
  host: "localhost",       // Onde o MySQL está rodando
  user: "root",            // Usuário do MySQL (mude se necessário)
  password: "senai",       // Senha do MySQL (mude se necessário)
  database: "escola_db",   // Nome do banco criado pelo banco.sql
  port: 3306,              // Porta padrão do MySQL
  waitForConnections: true,
  connectionLimit: 10,     // Máximo de conexões ao mesmo tempo
  queueLimit: 0
});

// =========================================
// 4) ROTAS DA API (CRUD)
// =========================================

// READ - Listar todos os alunos
// GET /alunos -> devolve a lista de alunos
app.get("/alunos", async (req, res) => {
  try {
    // Busca todos os alunos no banco
    const [linhas] = await conexao.query("SELECT * FROM alunos");
    // Responde com status 200 (OK) e a lista em JSON
    res.status(200).json(linhas);
  } catch (erro) {
    console.log("Erro ao buscar alunos:", erro);
    res.status(500).json({ msg: "Erro ao buscar alunos" });
  }
});

// READ - Buscar um aluno pelo ID
// GET /alunos/:id -> devolve um aluno específico
app.get("/alunos/:id", async (req, res) => {
  try {
    const id = req.params.id; // Pega o id que veio na URL
    // O "?" é um parâmetro seguro: evita SQL injection
    const [linhas] = await conexao.query("SELECT * FROM alunos WHERE id = ?", [id]);

    // Se não encontrou nenhum aluno com esse id
    if (linhas.length === 0) {
      return res.status(404).json({ msg: "Aluno não encontrado" });
    }

    // Devolve o primeiro (e único) aluno encontrado
    res.status(200).json(linhas[0]);
  } catch (erro) {
    console.log("Erro ao buscar aluno:", erro);
    res.status(500).json({ msg: "Erro ao buscar aluno" });
  }
});

// CREATE - Cadastrar um novo aluno
// POST /alunos -> recebe os dados e insere no banco
app.post("/alunos", async (req, res) => {
  try {
    // Pega os dados enviados pelo front-end no corpo da requisição
    const { nome, cpf, cep, uf, rua, numero, complemento } = req.body;

    // Validação simples: nome e cpf são obrigatórios
    if (!nome || !cpf) {
      return res.status(400).json({ msg: "Nome e CPF são obrigatórios" });
    }

    // SQL com "?" para cada valor (parâmetros seguros)
    const sql = `
      INSERT INTO alunos (nome, cpf, cep, uf, rua, numero, complemento)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const valores = [nome, cpf, cep, uf, rua, numero, complemento];

    // Executa o INSERT no banco
    const [resultado] = await conexao.execute(sql, valores);

    // Busca o aluno recém-criado para devolver ao front
    const [novo] = await conexao.query("SELECT * FROM alunos WHERE id = ?", [resultado.insertId]);

    // Responde com status 201 (Criado)
    res.status(201).json(novo[0]);
  } catch (erro) {
    console.log("Erro ao cadastrar aluno:", erro);
    res.status(500).json({ msg: "Erro ao cadastrar aluno" });
  }
});

// UPDATE - Atualizar um aluno existente
// PUT /alunos/:id -> atualiza os dados do aluno com aquele id
app.put("/alunos/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { nome, cpf, cep, uf, rua, numero, complemento } = req.body;

    // Validação simples
    if (!nome || !cpf) {
      return res.status(400).json({ msg: "Nome e CPF são obrigatórios" });
    }

    const sql = `
      UPDATE alunos
      SET nome = ?, cpf = ?, cep = ?, uf = ?, rua = ?, numero = ?, complemento = ?
      WHERE id = ?
    `;
    const valores = [nome, cpf, cep, uf, rua, numero, complemento, id];

    // Executa o UPDATE
    const [resultado] = await conexao.execute(sql, valores);

    // Se nenhuma linha foi afetada, o id não existe
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ msg: "Aluno não encontrado" });
    }

    // Busca o aluno atualizado para devolver ao front
    const [atualizado] = await conexao.query("SELECT * FROM alunos WHERE id = ?", [id]);
    res.status(200).json(atualizado[0]);
  } catch (erro) {
    console.log("Erro ao atualizar aluno:", erro);
    res.status(500).json({ msg: "Erro ao atualizar aluno" });
  }
});

// DELETE - Excluir um aluno
// DELETE /alunos/:id -> remove o aluno com aquele id
app.delete("/alunos/:id", async (req, res) => {
  try {
    const id = req.params.id;

    // Executa o DELETE com parâmetro seguro
    const [resultado] = await conexao.execute("DELETE FROM alunos WHERE id = ?", [id]);

    // Se nenhuma linha foi afetada, o id não existe
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ msg: "Aluno não encontrado" });
    }

    res.status(200).json({ msg: "Aluno excluído com sucesso!" });
  } catch (erro) {
    console.log("Erro ao excluir aluno:", erro);
    res.status(500).json({ msg: "Erro ao excluir aluno" });
  }
});

// 5) INICIA O SERVIDOR
// Depois de rodar "node server.js", abra http://localhost:3000 no navegador
app.listen(porta, () => {
  console.log(`Servidor rodando em http://localhost:${porta}`);
});
