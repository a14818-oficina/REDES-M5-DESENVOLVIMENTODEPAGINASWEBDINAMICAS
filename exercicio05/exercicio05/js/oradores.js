const lista = document.querySelector("#lista");
const campoPesquisa = document.querySelector("#pesquisa");
const campoTema = document.querySelector("#tema");
const total = document.querySelector("#total");
const limpar = document.querySelector("#limpar");
const oradores = [
  { nome: "Ana Silva", tema: "IA", empresa: "TechLab" },
  { nome: "João Costa", tema: "Web", empresa: "DevHub" },
  { nome: "Maria Lopes", tema: "IA", empresa: "DataLab" },
  { nome: "Rui Santos", tema: "Cibersegurança", empresa: "SecureLab" },
  { nome: "Sofia Martins", tema: "Web", empresa: "CodeHouse" },
  { nome: "Pedro Ferreira", tema: "Cibersegurança", empresa: "CyberTech" }
];
const empresas = oradores.map(orador => orador.empresa);

console.log("=== Lista de Empresas ===");
console.log(empresas);

oradores.forEach((orador, indice) => {
  console.log(`${indice + 1}. ${orador.nome}`);
});

const oradoresIA = oradores.filter(orador => orador.tema === "IA");

console.log("=== Oradores de IA ===");

oradoresIA.forEach((orador, indice) => {
    console.log(`${indice + 1}. ${orador.nome}`);
});


function apresentarOradores(dados) {
  lista.replaceChildren();
  total.textContent = `${dados.length} resultado(s)`;

  if (dados.length === 0) {
    const aviso = document.createElement("p");
    aviso.textContent = "Nenhum orador encontrado.";
    lista.append(aviso);
    return;
  }

  dados.forEach(orador => {
    const cartao = document.createElement("article");
    cartao.classList.add("cartao");
    const nome = document.createElement("h2");
    nome.textContent = orador.nome;
    const tema = document.createElement("h4");
    tema.textContent = orador.tema;
    const empresa = document.createElement("p");
    empresa.textContent = orador.empresa;
    cartao.append(nome, tema, empresa);
    lista.append(cartao);
  });
}

function atualizar() {
  const pesquisa = campoPesquisa.value.trim().toLowerCase();
  const tema = campoTema.value;

  const resultados = oradores.filter(orador => {
    const nomeValido = orador.nome.toLowerCase()
      .startsWith(pesquisa);
    const temaValido = tema === "" || orador.tema === tema;
    return nomeValido && temaValido;
  });

  
  apresentarOradores(resultados);
}

campoPesquisa.addEventListener("input", atualizar);
campoTema.addEventListener("change", atualizar);

limpar.addEventListener("click", () => {
  campoPesquisa.value = "";
  campoTema.value = "";
  atualizar();
});

atualizar(); // Apresentar os dados ao abrir a página
