const nome = document.getElementById("nome");
const imagem = document.getElementById("imagem");
const raridade = document.getElementById("raridade");
const selecao = document.getElementById("selecao");
const repetida = document.getElementById("repetida");

const btnAdicionar = document.getElementById("btnAdicionar");
const colecao = document.getElementById("colecao");

const totalItens = document.getElementById("totalItens");
const totalRepetidos = document.getElementById("totalRepetidos");
const itensUnicos = document.getElementById("itensUnicos");

const pesquisa = document.getElementById("pesquisa");

function atualizarContadores() {

    const cards = document.querySelectorAll(".card");

    const repetidos = document.querySelectorAll(".textoRepetida");

    totalItens.textContent = cards.length;
    totalRepetidos.textContent = repetidos.length;
    itensUnicos.textContent = cards.length - repetidos.length;
}

btnAdicionar.addEventListener("click", () => {

    if(nome.value === "" || imagem.value === ""){
        alert("Preencha todos os campos!");
        return;
    }

    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = imagem.value;

    const info = document.createElement("div");
    info.classList.add("info");

    const titulo = document.createElement("h3");
    titulo.textContent = nome.value;

    const raridadeTexto = document.createElement("p");
    raridadeTexto.textContent = raridade.value;
    raridadeTexto.classList.add("raridade");

    if(raridade.value === "Comum"){
        raridadeTexto.classList.add("comum");
    }

    if(raridade.value === "Rara"){
        raridadeTexto.classList.add("rara");
    }

    if(raridade.value === "Lendária"){
        raridadeTexto.classList.add("lendaria");
    }

    info.appendChild(titulo);
info.appendChild(raridadeTexto);

const bandeiras = {
    "Argentina":"🇦🇷",
    "Austrália":"🇦🇺",
    "Áustria":"🇦🇹",
    "Bélgica":"🇧🇪",
    "Brasil":"🇧🇷",
    "Canadá":"🇨🇦",
    "Camarões":"🇨🇲",
    "Colômbia":"🇨🇴",
    "Costa Rica":"🇨🇷",
    "Croácia":"🇭🇷",
    "Dinamarca":"🇩🇰",
    "Egito":"🇪🇬",
    "Equador":"🇪🇨",
    "Espanha":"🇪🇸",
    "Estados Unidos":"🇺🇸",
    "França":"🇫🇷",
    "Gana":"🇬🇭",
    "Holanda":"🇳🇱",
    "Inglaterra":"🏴",
    "Irã":"🇮🇷",
    "Itália":"🇮🇹",
    "Japão":"🇯🇵",
    "Coreia do Sul":"🇰🇷",
    "Marrocos":"🇲🇦",
    "México":"🇲🇽",
    "Nigéria":"🇳🇬",
    "Noruega":"🇳🇴",
    "Nova Zelândia":"🇳🇿",
    "Panamá":"🇵🇦",
    "Paraguai":"🇵🇾",
    "Peru":"🇵🇪",
    "Polônia":"🇵🇱",
    "Portugal":"🇵🇹",
    "Senegal":"🇸🇳",
    "Sérvia":"🇷🇸",
    "Suécia":"🇸🇪",
    "Suíça":"🇨🇭",
    "Tunísia":"🇹🇳",
    "Turquia":"🇹🇷",
    "Ucrânia":"🇺🇦",
    "Uruguai":"🇺🇾",
    "Venezuela":"🇻🇪",
    "Chile":"🇨🇱",
    "Arábia Saudita":"🇸🇦",
    "Catar":"🇶🇦",
    "Emirados Árabes Unidos":"🇦🇪",
    "Argélia":"🇩🇿",
    "África do Sul":"🇿🇦"
};

const pais = document.createElement("p");
pais.textContent = `${bandeiras[selecao.value]} ${selecao.value}`;

info.appendChild(pais);

    if(repetida.checked){

        const rep = document.createElement("p");
        rep.textContent = "FIGURINHA REPETIDA";
        rep.classList.add("textoRepetida");

        info.appendChild(rep);
    }

    const botoes = document.createElement("div");
    botoes.classList.add("botoes");

    const btnFavorito = document.createElement("button");
    btnFavorito.textContent = "⭐ Favorito";
    btnFavorito.classList.add("btnFav");

    btnFavorito.addEventListener("click", () => {
        card.classList.toggle("favorito");
    });

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "🗑 Excluir";
    btnExcluir.classList.add("btnExcluir");

    btnExcluir.addEventListener("click", () => {
        card.remove();
        atualizarContadores();
    });

    botoes.appendChild(btnFavorito);
    botoes.appendChild(btnExcluir);

    info.appendChild(botoes);

    card.appendChild(img);
    card.appendChild(info);

    colecao.appendChild(card);

    atualizarContadores();

    nome.value = "";
    imagem.value = "";
    repetida.checked = false;
});

pesquisa.addEventListener("input", () => {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const titulo = card.querySelector("h3")
        .textContent
        .toLowerCase();

        const textoPesquisa =
        pesquisa.value.toLowerCase();

        if(titulo.includes(textoPesquisa)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }

    });

});