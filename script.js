const formCadastro = document.getElementById("form-group");
const apiURL = "http://localhost:5219/api/Instrutores";
const divCards = document.getElementById("persos");


async function buscarInstrutores() {
  try {
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();
    divCards.innerHTML = "";
    dados.forEach((dado) => {
      let persos = document.createElement("div");
      persos.classList.add("perso");

      persos.innerHTML = `<h2> ${dado.name}</h2>
                   <p>Id: ${dado.id} </p>
                   <p>Especialidade: ${dado.especialidade} </p>
                   <p>Turno: ${dado.turno} </p> `;

      divCards.appendChild(persos);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function cadastrarIntrutores(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value;
  const especialidade = document.getElementById("Especialidade").value;
  const turnos = document.getElementById("Turno").value;
  const salario = document.getElementById("numero").value;
  const anotars = document.getElementById("anotar").value;

  try {
    const resposta = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: nome,
        especialidade: especialidade,
        turno: turnos,
        salario: salario,
        anotacao: anotars,
      }),
    });
    console.log("Resposta da API:", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar o instrutor");
    }
    //const dados = await resposta.json();
    //console.log("Instrutor cadastrado com sucesso:", dados);
    formCadastro.reset();
    await buscarInstrutores();
  } catch (error) {
    console.log("Erro ao cadastrar o instrutor:", error);
  }
}
formCadastro.addEventListener("submit", cadastrarIntrutores);
buscarInstrutores();





