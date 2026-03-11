const apiURL1 = "http://localhost:5219/api/PlanoTreinos";
const apiURLInstrutor = "http://localhost:5219/api/Instrutores";
const formPlanos = document.getElementById("form-plan");
const divPlanos = document.getElementById("planos");

async function buscarPlanos() {
  try {
    const resposta = await fetch(apiURL1);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();
    divPlanos.innerHTML = "";
    dados.forEach((dado) => {
      let planos = document.createElement("div");
      planos.classList.add("plano");

      planos.innerHTML = `<h2> ${dado.name}</h2>
                   <p>Nome: ${dado.nomeInstrutor} </p>
                   <p>Objetivo: ${dado.objetivo} </p>
                   <p>Titulo: ${dado.titulo} </p> `;

      divPlanos.appendChild(planos);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function carregarInstrutores() {
    try{
        const response = await fetch(apiURLInstrutor);
        if(!response.ok) throw new Error("Falha ao carregar abrigos");
        const dados = await response.json();
        const selectInstrutor = document.getElementById("instrutor");
        console.log("Instrutores encontrados: ", dados);
        
        selectInstrutor.innerHTML = "<option value = '' >Selecione um instrutor </option>";
        dados.forEach((dado) =>{
            const option = document.createElement("option");
            option.value = dado.id;
            option.textContent = dado.name;
            selectInstrutor.appendChild(option);
        });


    }
    catch(error){
        console.error(error);
    }
    
}
carregarInstrutores();

async function cadastrarPlanos(event) {
  event.preventDefault();
  const nome = document.getElementById("NomePlan").value;
  const objetivos = document.getElementById("Objetivo").value;
  const duracao = document.getElementById("Dura").value;
  const instrutorId = document.getElementById("instrutor").value;
  try {
    const resposta = await fetch(apiURL1, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: nome,
        objetivo: objetivos,
        duracao: duracao,
        instrutorId:  instrutorId
      }),
    });
    console.log("Resposta da API:", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar o plano");
    }
    formPlanos.reset();
    await buscarPlanos();
  } catch (error) {
    console.log("Erro ao cadastrar o instrutor:", error);
  }
}
formPlanos.addEventListener("submit", cadastrarPlanos);
buscarPlanos();