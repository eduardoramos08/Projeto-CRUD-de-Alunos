// =========================================
// cadastrar.js - Cadastra um novo aluno
// =========================================

// Endereço da API do back-end
const API = "http://localhost:3000/alunos";

// Pega o formulário pelo id
const form = document.getElementById("form-aluno");

// Função que roda quando o formulário é enviado
async function cadastrarAluno(evento) {
  // Evita que a página recarregue (comportamento padrão do formulário)
  evento.preventDefault();

  // Monta um objeto com os valores digitados nos campos
  const novoAluno = {
    nome: document.getElementById("nome").value.trim(),
    cpf: document.getElementById("cpf").value.trim(),
    cep: document.getElementById("cep").value.trim(),
    uf: document.getElementById("uf").value.trim(),
    rua: document.getElementById("rua").value.trim(),
    numero: document.getElementById("numero").value.trim(),
    complemento: document.getElementById("complemento").value.trim()
  };

  // Validação simples no front-end
  if (!novoAluno.nome || !novoAluno.cpf) {
    alert("Preencha pelo menos Nome e CPF.");
    return;
  }

  try {
    // Envia os dados para a API usando POST
    const resposta = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" }, // Avisa que estamos enviando JSON
      body: JSON.stringify(novoAluno)                   // Converte o objeto para texto JSON
    });

    const dados = await resposta.json();

    // Se deu erro, mostra a mensagem do back-end
    if (!resposta.ok) {
      alert(dados.msg || "Erro ao cadastrar aluno.");
      return;
    }

    // Sucesso: avisa e volta para a lista
    alert(`Aluno "${dados.nome}" cadastrado com sucesso!`);
    window.location.href = "index.html";

  } catch (erro) {
    console.error("Erro ao cadastrar:", erro);
    alert("Erro ao cadastrar aluno. O servidor está rodando?");
  }
}

// "Escuta" o evento de submit do formulário e chama a função cadastrarAluno
form.addEventListener("submit", cadastrarAluno);
