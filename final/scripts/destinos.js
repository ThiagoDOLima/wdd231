
const gradeDestinos = document.querySelector("#gradeDestinos");
const formBusca = document.querySelector("#formBusca");
const tipoPrograma = document.querySelector("#tipoPrograma");

let destinos = [];

// CARREGAR DESTINOS DO JSON
async function carregarDestinos() {
    try {
        const resposta = await fetch("dados/destinos.json");

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os destinos.");
        }

        destinos = await resposta.json();

        exibirDestinos(destinos);

    } catch (erro) {
        console.error("Erro:", erro);

        gradeDestinos.textContent =
            "Não foi possível carregar os destinos.";
    }
}

// EXIBIR DESTINOS NA GRADE
function exibirDestinos(listaDestinos) {

    gradeDestinos.innerHTML = "";

    if (listaDestinos.length === 0) {
        gradeDestinos.textContent =
            "Nenhum destino encontrado.";
        return;
    }

    listaDestinos.forEach((destino) => {

        const cartao = document.createElement("article");
        cartao.classList.add("cartao-destino");

        const imagem = document.createElement("img");
        imagem.src = destino.imagem;
        imagem.alt = destino.nome;
        imagem.loading = "lazy";

        const nome = document.createElement("h3");
        nome.textContent = destino.nome;

        const distancia = document.createElement("p");
        distancia.textContent = `Distância: ${destino.distancia}`;

        const tempo = document.createElement("p");
        tempo.textContent = `Tempo de viagem: ${destino.tempoViagem}`;

        const custo = document.createElement("p");
        custo.textContent = `Custo estimado: ${destino.custoEstimado}`;

        const link = document.createElement("a");
        link.href = destino.linkDetalhes;
        link.textContent = "Ver detalhes";

        cartao.append(
            imagem,
            nome,
            distancia,
            tempo,
            custo,
            link
        );

        gradeDestinos.appendChild(cartao);
    });
}

// FILTRAR DESTINOS POR CATEGORIA
formBusca.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const categoriaSelecionada = tipoPrograma.value;

    if (categoriaSelecionada === "todos") {
        exibirDestinos(destinos);
        return;
    }

    const destinosFiltrados = destinos.filter((destino) => {
        return destino.categoria === categoriaSelecionada;
    });

    exibirDestinos(destinosFiltrados);
});

// INICIAR
carregarDestinos();
