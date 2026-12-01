console.log("agradecimento.js carregado");

const params = new URLSearchParams(window.location.search);

const rotulosAssunto = {
    sugestao: "Sugerir um destino",
    roteiro: "Pedir ajuda com um roteiro",
    outro: "Outro assunto"
};

const rotulosPrograma = {
    natureza: "Natureza",
    historia: "História",
    gastronomia: "Gastronomia"
};

function preencher(id, valor) {
    const el = document.getElementById(id);
    if (el) el.textContent = valor;
}

// Dados principais
const nome = params.get("nome");
if (nome) preencher("r-nome", nome.split(" ")[0]);

preencher("r-email", params.get("email") || "—");
preencher("r-assunto", rotulosAssunto[params.get("assunto")] || "—");
preencher("r-mensagem", params.get("mensagem") || "—");

// Dados opcionais da viagem
const destino = params.get("destino");
const programas = params.getAll("programa");
const pessoas = params.get("pessoas");
const criancas = params.get("criancas");

if (destino || programas.length || pessoas || criancas) {
    document.getElementById("bloco-viagem").hidden = false;
    preencher("r-destino", destino || "—");
    preencher("r-programa", programas.map(p => rotulosPrograma[p] || p).join(", ") || "—");
    preencher("r-pessoas", pessoas || "—");
    preencher("r-criancas", criancas ? "Sim" : "Não");
}

// Data e hora do envio
const ts = params.get("timestamp");
const data = ts ? new Date(ts) : new Date();

preencher("r-data", data.toLocaleString("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
}));

// Mensagem personalizada conforme o assunto
if (params.get("assunto") === "sugestao" && destino) {
    preencher("r-resumo", `Recebemos sua sugestão de ${destino}. Vamos avaliar para incluir no site!`);
} else if (params.get("assunto") === "roteiro") {
    preencher("r-resumo", "Recebemos seu pedido de roteiro e vamos responder por e-mail.");
}


// Redirecionamento automático para a página inicial
const TEMPO_ESPERA = 10; // segundos
let restante = TEMPO_ESPERA;

const elSegundos = document.getElementById("segundos");
const elContagem = document.getElementById("contagem");
const botaoCancelar = document.getElementById("cancelar-redirecionamento");

elSegundos.textContent = restante;

const intervalo = setInterval(() => {
    restante--;
    elSegundos.textContent = restante;

    if (restante <= 0) {
        clearInterval(intervalo);
        window.location.replace("index.html");
    }
}, 1000);

botaoCancelar.addEventListener("click", () => {
    clearInterval(intervalo);
    elContagem.textContent = "Redirecionamento cancelado.";
});