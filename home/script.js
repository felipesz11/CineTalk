const filmes = [
    {
        titulo: "The Dark Knight", ano: 2008, diretor: "Christopher Nolan", nota: 4.7, img: "../img/poster-3.jpeg",
        pagina: "../trailers/trailer-batman-cavaleiro-das-trevas.html",
        sinopse: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice."
    },
    {
        titulo: "The Shawshank Redemption", ano: 1994, diretor: "Frank Darabont", nota: 4.8, img: "../img/poster-1.webp",
        pagina: "../trailers/trailer-um-sonho-de-liberdade.html",
        sinopse: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion."
    },
    {
        titulo: "The Godfather", ano: 1972, diretor: "Francis Ford Coppola", nota: 4.8, img: "../img/poster-2.jpeg",
        pagina: "../trailers/trailer-o-poderoso-chefao.html",
        sinopse: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son."
    },
    {
        titulo: "The Godfather Part II", ano: 1974, diretor: "Francis Ford Coppola", nota: 4.7, img: "../img/poster-4.jpeg",
        pagina: "../trailers/trailer-o-poderoso-chefao-parte-ii.html",
        sinopse: "The early life and career of Vito Corleone in 1920s New York is portrayed while his son, Michael, expands and tightens his grip on the family crime syndicate."
    },
    {
        titulo: "12 Angry Men", ano: 1957, diretor: "Sidney Lumet", nota: 4.6, img: "../img/poster-5.jpeg",
        pagina: "../trailers/trailer-12-homens-e-uma-sentenca.html",
        sinopse: "The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to more carefully consider the evidence before jumping to a hasty verdict."
    }
];

const $ = id => document.getElementById(id);
var atual = 0;

const card = (f) => `<a class="card" href="${f.pagina}">
  <div class="poster" style="--cor:url('${f.img}')"></div><small>${f.titulo} • ${f.ano}</small></a>`;
  
function render() {
    const f = filmes[atual];

    $("hero").style.setProperty("--bg", `url('${f.img}')`);
    $("poster").style.setProperty("--cor", `url('${f.img}')`);
    $("poster").href = f.pagina;
    $("titulo").textContent = f.titulo;
    $("titulo").href = f.pagina;
    $("diretor").textContent = `${f.ano} Directed by ${f.diretor}`;
    $("sinopse").textContent = f.sinopse;
    $("nota").innerHTML = `${estrelas(f.nota)}<span>${f.nota}</span>`;
}

// Esse calculo é feito para deixar os filmes em formato circular
function proximo() {
    atual = (atual + 1) % filmes.length;
    render();
}

$("lista").innerHTML = filmes.map(card).join("");
render();