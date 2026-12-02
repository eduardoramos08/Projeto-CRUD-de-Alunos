// =========================================
// editar.js - Carrega e atualiza um aluno
// =========================================

// Endereço da API do back-end
const API = "http://localhost:3000/alunos";

// 1) Descobre qual aluno editar lendo o ?id=... da URL
// Exemplo: editar.html?id=3  ->  id = "3"
const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

// Pega o formulário
const form = document.getElementById("form-aluno");

// 2) Ao abrir a página, busca os dados do aluno e preenche o formulário
async function carregarAluno() {
  // Se não tiver id na URL, não dá para editar
  if (!id) {
    alert("Nenhum aluno selecionado para edição.");
    window.location.href = "index.html";
    return;
  }

  try {
    // Busca o aluno específico: GET /alunos/:id
    const resposta = await fetch(`${API}/${id}`);
    const aluno = await resposta.json();

    if (!resposta.ok) {
      alert(aluno.msg || "Aluno não encontrado.");
      window.location.href = "index.html";
      return;
    }

    // Preenche os campos do formulário com os dados do banco
    document.getElementById("id").value = aluno.id;
    document.getElementById("nome").value = aluno.nome || "";
    document.getElementById("cpf").value = aluno.cpf || "";
    document.getElementById("cep").value = aluno.cep || "";
    document.getElementById("uf").value = aluno.uf || "";
    document.getElementById("rua").value = aluno.rua || "";
    document.getElementById("numero").value = aluno.numero || "";
    document.getElementById("complemento").value = aluno.complemento || "";

  } catch (erro) {
    console.error("Erro ao carregar aluno:", erro);
    alert("Erro ao carregar dados do aluno.");
  }
}

// 3) Ao enviar o formulário, manda os dados atualizados para a API
async function salvarEdicao(evento) {
  evento.preventDefault(); // Evita recarregar a página

  // Monta o objeto com os valores atualizados
  const alunoAtualizado = {
    nome: document.getElementById("nome").value.trim(),
    cpf: document.getElementById("cpf").value.trim(),
    cep: document.getElementById("cep").value.trim(),
    uf: document.getElementById("uf").value.trim(),
    rua: document.getElementById("rua").value.trim(),
    numero: document.getElementById("numero").value.trim(),
    complemento: document.getElementById("complemento").value.trim()
  };

  // Validação simples
  if (!alunoAtualizado.nome || !alunoAtualizado.cpf) {
    alert("Preencha pelo menos Nome e CPF.");
    return;
  }

  try {
    // Envia a atualização: PUT /alunos/:id
    const resposta = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(alunoAtualizado)
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert(dados.msg || "Erro ao atualizar aluno.");
      return;
    }

    alert(`Aluno "${dados.nome}" atualizado com sucesso!`);
    window.location.href = "index.html"; // Volta para a lista

  } catch (erro) {
    console.error("Erro ao atualizar:", erro);
    alert("Erro ao atualizar aluno. O servidor está rodando?");
  }
}

// Liga os eventos: ao abrir carrega, ao enviar salva
form.addEventListener("submit", salvarEdicao);
carregarAluno();
