// =========================================
// app.js - Lista e exclui alunos (index.html)
// =========================================

// Endereço da API do back-end.
// Como o server.js serve o front, esse endereço funciona ao abrir pelo localhost:3000.
const API = "http://localhost:3000/alunos";

// Pega a referência do <tbody> da tabela, onde as linhas serão inseridas
const tabela = document.getElementById("tabela-alunos");

// Função que busca os alunos no back-end e monta a tabela
async function carregarTabela() {
  try {
    // Faz uma requisição GET para /alunos
    const resposta = await fetch(API);

    // Converte a resposta de JSON para um array de objetos JavaScript
    const alunos = await resposta.json();

    // Se não houver alunos, mostra uma mensagem
    if (alunos.length === 0) {
      tabela.innerHTML = "<tr><td colspan='9'>Nenhum aluno cadastrado.</td></tr>";
      return;
    }

    // Monta as linhas da tabela.
    // Usamos os nomes das colunas exatamente como vêm do banco: id, nome, cpf, etc.
    tabela.innerHTML = alunos.map((aluno) => `
      <tr>
        <td>${aluno.id}</td>
        <td>${aluno.nome}</td>
        <td>${aluno.cpf}</td>
        <td>${aluno.cep || ""}</td>
        <td>${aluno.uf || ""}</td>
        <td>${aluno.rua || ""}</td>
        <td>${aluno.numero || ""}</td>
        <td>${aluno.complemento || ""}</td>
        <td>
          <!-- Link para a página de edição, passando o id pela URL -->
          <a href="editar.html?id=${aluno.id}">Editar</a>
          <!-- Botão que chama a função de excluir passando o id -->
          <button onclick="excluirAluno(${aluno.id})">Excluir</button>
        </td>
      </tr>
    `).join("");

  } catch (erro) {
    // Se der erro (ex: servidor desligado), mostra no console e na tela
    console.error("Erro ao carregar alunos:", erro);
    tabela.innerHTML = "<tr><td colspan='9'>Erro ao carregar alunos. O servidor está rodando?</td></tr>";
  }
}

// Função que exclui um aluno pelo id
async function excluirAluno(id) {
  // Pede confirmação antes de excluir
  const confirmou = confirm("Tem certeza que deseja excluir este aluno?");
  if (!confirmou) return;

  try {
    // Faz uma requisição DELETE para /alunos/:id
    const resposta = await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    const dados = await resposta.json();

    // Se o back-end respondeu com erro, mostra a mensagem
    if (!resposta.ok) {
      alert(dados.msg || "Erro ao excluir aluno.");
      return;
    }

    // Mostra mensagem de sucesso e recarrega a tabela
    alert(dados.msg);
    carregarTabela();
  } catch (erro) {
    console.error("Erro ao excluir aluno:", erro);
    alert("Erro ao excluir aluno.");
  }
}

// Quando a página abrir, carrega a tabela automaticamente
carregarTabela();
