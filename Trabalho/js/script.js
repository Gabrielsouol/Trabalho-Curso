// Controle de abas
const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const tab = this.dataset.tab;

    // Remove active de todos
    tabLinks.forEach(l => l.classList.remove("active"));
    tabContents.forEach(c => c.style.display = "none");

    // Ativa o clicado
    this.classList.add("active");
    document.getElementById(tab).style.display = "block";
  });
});

// Cadastro de professores
const form = document.getElementById("formProfessor");
const tabela = document.getElementById("tabelaProfessores").getElementsByTagName("tbody")[0];

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const cpf = document.getElementById("cpf").value;
  const materia = document.getElementById("materia").value;
  const especializacao = document.getElementById("especializacao").value;
  const telefone = document.getElementById("telefone").value;
  const nascimento = document.getElementById("nascimento").value;
  const endereco = document.getElementById("endereco").value;
  const email = document.getElementById("email").value;

  const novaLinha = tabela.insertRow();

  novaLinha.insertCell(0).textContent = nome;
  novaLinha.insertCell(1).textContent = cpf;
  novaLinha.insertCell(2).textContent = materia;
  novaLinha.insertCell(3).textContent = especializacao;
  novaLinha.insertCell(4).textContent = telefone;
  novaLinha.insertCell(5).textContent = nascimento;
  novaLinha.insertCell(6).textContent = endereco;
  novaLinha.insertCell(7).textContent = email;

  form.reset();
});


// Cadastro de alunos
const formAluno = document.getElementById("formAluno");
const tabelaAlunos = document.getElementById("tabelaAlunos").getElementsByTagName("tbody")[0];

formAluno.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nomeAluno").value;
  const cpf = document.getElementById("cpfAluno").value;
  const curso = document.getElementById("cursoAluno").value;
  const ano = document.getElementById("anoAluno").value;
  const telefone = document.getElementById("telefoneAluno").value;
  const email = document.getElementById("emailAluno").value;

  const novaLinha = tabelaAlunos.insertRow();

  novaLinha.insertCell(0).textContent = nome;
  novaLinha.insertCell(1).textContent = cpf;
  novaLinha.insertCell(2).textContent = nascimento;
  novaLinha.insertCell(3).textContent = ano;
  novaLinha.insertCell(4).textContent = telefone;
  novaLinha.insertCell(5).textContent = email;

  formAluno.reset();
});
