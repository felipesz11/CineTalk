const filmes = [
    { id: 1, titulo: "The Shawshank Redemption", tituloPt: "Um Sonho de Liberdade", ano: 1994, generos: ["drama"], nota: 4.8, img: "../img/poster-1.webp", adicionadoEm: "2026-11-22" },
    { id: 2, titulo: "The Godfather", tituloPt: "O Poderoso Chefão", ano: 1972, generos: ["drama"], nota: 4.8, img: "../img/poster-2.jpeg", adicionadoEm: "2026-11-06" },
    { id: 3, titulo: "The Dark Knight", tituloPt: "Batman: O Cavaleiro das Trevas", ano: 2008, generos: ["acao", "drama"], nota: 4.7, img: "../img/poster-3.jpeg", adicionadoEm: "2026-11-16" },
    { id: 4, titulo: "The Godfather Part II", tituloPt: "O Poderoso Chefão II", ano: 1974, generos: ["drama"], nota: 4.7, img: "../img/poster-4.jpeg", adicionadoEm: "2026-11-30" },
    { id: 5, titulo: "12 Angry Men", tituloPt: "12 Homens e uma Sentença", ano: 1957, generos: ["drama"], nota: 4.6, img: "../img/poster-5.jpeg", adicionadoEm: "2026-11-08" },
    { id: 6, titulo: "Schindler's List", tituloPt: "A Lista de Schindler", ano: 1993, generos: ["drama"], nota: 4.6, img: "../img/poster-6.jpeg", adicionadoEm: "2026-11-29" },
    { id: 7, titulo: "The Lord of the Rings: The Return of the King", tituloPt: "O Senhor dos Anéis: O Retorno do Rei", ano: 2003, generos: ["aventura", "acao", "drama"], nota: 4.6, img: "../img/poster-7.jpeg", adicionadoEm: "2026-11-10" },
    { id: 8, titulo: "Pulp Fiction", tituloPt: "Pulp Fiction: Tempo de Violência", ano: 1994, generos: ["acao", "drama"], nota: 4.5, img: "../img/poster-8.jpeg", adicionadoEm: "2026-11-01" },
    { id: 9, titulo: "The Lord of the Rings: The Fellowship of the Ring", tituloPt: "O Senhor dos Anéis: A Sociedade do Anel", ano: 2001, generos: ["aventura", "acao"], nota: 4.5, img: "../img/poster-9.jpeg", adicionadoEm: "2026-11-14" },
    { id: 10, titulo: "Forrest Gump", tituloPt: "Forrest Gump: O Contador de Histórias", ano: 1994, generos: ["drama", "romance", "comedia"], nota: 4.5, img: "../img/poster-10.jpeg", adicionadoEm: "2026-11-09" },
    { id: 11, titulo: "Inception", tituloPt: "A Origem", ano: 2010, generos: ["acao", "aventura"], nota: 4.5, img: "../img/poster-11.jpeg", adicionadoEm: "2026-11-28" },
    { id: 12, titulo: "The Matrix", tituloPt: "Matrix", ano: 1999, generos: ["acao"], nota: 4.4, img: "../img/poster-12.jpeg", adicionadoEm: "2026-11-23" },
    { id: 13, titulo: "Goodfellas", tituloPt: "Os Bons Companheiros", ano: 1990, generos: ["drama"], nota: 4.4, img: "../img/poster-13.jpeg", adicionadoEm: "2026-11-27" },
    { id: 14, titulo: "Interstellar", tituloPt: "Interestelar", ano: 2014, generos: ["aventura", "drama"], nota: 4.4, img: "../img/poster-14.jpeg", adicionadoEm: "2026-11-15" },
    { id: 15, titulo: "Parasite", tituloPt: "Parasita", ano: 2019, generos: ["drama", "comedia"], nota: 4.3, img: "../img/poster-15.jpeg", adicionadoEm: "2026-11-24" },
    { id: 16, titulo: "Saving Private Ryan", tituloPt: "O Resgate do Soldado Ryan", ano: 1998, generos: ["acao", "drama"], nota: 4.4, img: "../img/poster-16.jpeg", adicionadoEm: "2026-11-25" },
    { id: 17, titulo: "Fight Club", tituloPt: "Clube da Luta", ano: 1999, generos: ["drama"], nota: 4.4, img: "../img/poster-17.jpeg", adicionadoEm: "2026-11-20" },
    { id: 18, titulo: "Spirited Away", tituloPt: "A Viagem de Chihiro", ano: 2001, generos: ["anime", "aventura"], nota: 4.4, img: "../img/poster-18.jpeg", adicionadoEm: "2026-11-07" },
    { id: 19, titulo: "Se7en", tituloPt: "Seven: Os Sete Crimes Capitais", ano: 1995, generos: ["terror", "drama"], nota: 4.4, img: "../img/poster-19.jpeg", adicionadoEm: "2026-11-17" },
    { id: 20, titulo: "Gladiator", tituloPt: "Gladiador", ano: 2000, generos: ["acao", "aventura", "drama"], nota: 4.3, img: "../img/poster-20.jpeg", adicionadoEm: "2026-11-26" },
    { id: 21, titulo: "Whiplash", tituloPt: "Whiplash: Em Busca da Perfeição", ano: 2014, generos: ["drama"], nota: 4.3, img: "../img/poster-21.jpeg", adicionadoEm: "2026-11-19" },
    { id: 22, titulo: "The Green Mile", tituloPt: "À Espera de um Milagre", ano: 1999, generos: ["drama"], nota: 4.4, img: "../img/poster-22.jpeg", adicionadoEm: "2026-11-12" },
    { id: 23, titulo: "City of God", tituloPt: "Cidade de Deus", ano: 2002, generos: ["drama", "acao"], nota: 4.4, img: "../img/poster-23.jpeg", adicionadoEm: "2026-11-04" },
    { id: 24, titulo: "The Silence of the Lambs", tituloPt: "O Silêncio dos Inocentes", ano: 1991, generos: ["terror", "drama"], nota: 4.4, img: "../img/poster-24.jpeg", adicionadoEm: "2026-11-18" },
    { id: 25, titulo: "The Empire Strikes Back", tituloPt: "Star Wars: O Império Contra-Ataca", ano: 1980, generos: ["aventura", "acao"], nota: 4.4, img: "../img/poster-25.jpeg", adicionadoEm: "2026-11-03" },
    { id: 26, titulo: "The Lord of the Rings: The Two Towers", tituloPt: "O Senhor dos Anéis: As Duas Torres", ano: 2002, generos: ["aventura", "acao"], nota: 4.4, img: "../img/poster-26.jpeg", adicionadoEm: "2026-11-02" },
    { id: 27, titulo: "Coco", tituloPt: "Viva: A Vida é uma Festa", ano: 2017, generos: ["aventura", "comedia"], nota: 4.2, img: "../img/poster-27.jpeg", adicionadoEm: "2026-11-21" },
    { id: 28, titulo: "Back to the Future", tituloPt: "De Volta para o Futuro", ano: 1985, generos: ["aventura", "comedia"], nota: 4.3, img: "../img/poster-28.webp", adicionadoEm: "2026-11-13" },
    { id: 29, titulo: "Toy Story", tituloPt: "Toy Story", ano: 1995, generos: ["aventura", "comedia"], nota: 4.2, img: "../img/poster-29.jpeg", adicionadoEm: "2026-11-05" },
    { id: 30, titulo: "The Prestige", tituloPt: "O Grande Truque", ano: 2006, generos: ["drama"], nota: 4.3, img: "../img/poster-30.jpeg", adicionadoEm: "2026-11-11" }
];

// remove acentos e deixa minúsculo (pesquisa "acao" encontra "Ação", etc.)
const normalizar = (txt) =>
    txt.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

const $ = (id) => document.getElementById(id);

function criarCard(filme, mostrarDetalhes) {
    const card = document.createElement("div");
    card.className = "filme";

    const img = document.createElement("img");
    img.src = filme.img;
    img.alt = filme.titulo;
    img.loading = "lazy";

    const titulo = document.createElement("h3");
    titulo.textContent = filme.titulo;

    const info = document.createElement("small");
    if (mostrarDetalhes) {
        info.textContent = `${filme.ano} • ★ ${filme.nota.toFixed(1)}`;
    } else {
        info.textContent = String(filme.ano);
    }
    card.append(img, titulo, info);
    return card;
}

//carrossel

const carrossel = $("lista-lancamentos");
const btnEsq = $("seta-esquerda");
const btnDir = $("seta-direita");

// mais recente adicionado -> menos recente
const lancamentos = [...filmes].sort(
    (a, b) => b.adicionadoEm.localeCompare(a.adicionadoEm)
);

lancamentos.forEach((f) => carrossel.appendChild(criarCard(f, false)));

function atualizarSetas() {
    const max = carrossel.scrollWidth - carrossel.clientWidth;
    const podeVoltar = carrossel.scrollLeft > 2;
    const podeAvancar = carrossel.scrollLeft < max - 2;

    btnEsq.classList.toggle("grande", podeVoltar);
    btnDir.classList.toggle("grande", podeAvancar);
    btnEsq.disabled = !podeVoltar;
    btnDir.disabled = !podeAvancar;
}

function rolar(direcao) {
    carrossel.scrollBy({
        left: direcao * carrossel.clientWidth * 0.8,
        behavior: "smooth"
    });
}

btnEsq.addEventListener("click", () => rolar(-1));
btnDir.addEventListener("click", () => rolar(1));
carrossel.addEventListener("scroll", atualizarSetas, { passive: true });
window.addEventListener("resize", atualizarSetas);
window.addEventListener("load", atualizarSetas);
atualizarSetas();

const galeria = $("galeria");
const campoBusca = $("campo-busca");
const selGenero = $("filtro-genero");
const selAno = $("filtro-ano");
const selNota = $("filtro-nota");
const selOutros = $("filtro-outros");
const btnLimpar = $("limpar-filtros");
const vazio = $("sem-resultados");

function passaAno(filme, valor) {
    if (!valor) return true;
    if (valor === "antes-1980") return filme.ano < 1980;
    const inicio = Number(valor);
    return filme.ano >= inicio && filme.ano <= inicio + 9;
}

const ordenacoes = {
    "az": (a, b) => a.titulo.localeCompare(b.titulo),
    "za": (a, b) => b.titulo.localeCompare(a.titulo),
    "nota": (a, b) => b.nota - a.nota || a.id - b.id,
    "ano-novo": (a, b) => b.ano - a.ano || a.id - b.id,
    "ano-antigo": (a, b) => a.ano - b.ano || a.id - b.id,
    "recentes": (a, b) => b.adicionadoEm.localeCompare(a.adicionadoEm)
};

function renderCatalogo() {
    const termo = normalizar(campoBusca.value);
    const genero = selGenero.value;
    const ano = selAno.value;
    const notaMin = Number(selNota.value) || 0;

    let lista = filmes.filter((f) =>
        (!termo || normalizar(f.titulo).includes(termo) || normalizar(f.tituloPt).includes(termo)) &&
        (!genero || f.generos.includes(genero)) &&
        passaAno(f, ano) &&
        f.nota >= notaMin
    );

    if (selOutros.value) lista.sort(ordenacoes[selOutros.value]);

    galeria.replaceChildren(...lista.map((f) => criarCard(f, true)));
    vazio.hidden = lista.length > 0;

    const ativo = termo || genero || ano || notaMin || selOutros.value;
    btnLimpar.hidden = !ativo;
}

[campoBusca].forEach((el) => el.addEventListener("input", renderCatalogo));
[selGenero, selAno, selNota, selOutros].forEach((el) => el.addEventListener("change", renderCatalogo));

btnLimpar.addEventListener("click", () => {
    campoBusca.value = "";
    [selGenero, selAno, selNota, selOutros].forEach((s) => (s.value = ""));
    renderCatalogo();
});

const lupa = document.querySelector(".nav .busca");
if (lupa) {
    lupa.addEventListener("click", () => {
        campoBusca.scrollIntoView({ behavior: "smooth", block: "center" });
        campoBusca.focus({ preventScroll: true });
    });
}

renderCatalogo();

const generoUrl = new URLSearchParams(window.location.search).get("genero");
if (generoUrl && selGenero) {
    const existeOpcao = Array.from(selGenero.options).some((opt) => opt.value === generoUrl);
    if (existeOpcao) {
        selGenero.value = generoUrl;
    }
}

renderCatalogo();