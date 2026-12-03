const busca = document.getElementById("busca");

// a busca só funciona se o campo existir na página
if (busca) {
    busca.addEventListener("input", function() {
        let texto = busca.value.toLowerCase();

        let filmes = document.querySelectorAll(".cartao-filme");

        filmes.forEach(function(filme) {
            let nome = filme.querySelector("h3").textContent.toLowerCase();

            filme.style.display = nome.includes(texto) ? "block" : "none";
        });
    });
}

let cartoes = document.querySelectorAll(".cartao-filme");

cartoes.forEach(function(cartao) {
    cartao.addEventListener("click", function() {
        cartao.classList.toggle("favorito");
    });
});