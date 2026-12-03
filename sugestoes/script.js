const botaoEsquerda = document.querySelector('.botao1');
const botaoDireita = document.querySelector('.botao2');

// Seleciona apenas os cards de cima 
const cardsListas = document.querySelectorAll('.listas > div');

// Seleciona apenas os pôsteres de recomendações 
const cardsRecomendacao = document.querySelectorAll('.recomendacao > div');

// Função dos botão
function trocarListas(direcao) {
    cardsListas.forEach(card => {
        card.classList.toggle('oculto');
        card.classList.remove('animar-direita', 'animar-esquerda');

        if (!card.classList.contains('oculto')) {
            void card.offsetWidth;
            const classeAnimacao = direcao === 'direita' ? 'animar-direita' : 'animar-esquerda';
            card.classList.add(classeAnimacao);

            // Remove a classe de animação pro hover funcionar
            setTimeout(() => {
                card.classList.remove(classeAnimacao);
            }, 250);
        }
    });
}


// Função das recomendações de baixo
function trocarRecomendacoesAutomatico() {
    cardsRecomendacao.forEach(item => {
        item.classList.toggle('oculto');
        item.classList.remove('animar-direita');

        if (!item.classList.contains('oculto')) {
            void item.offsetWidth;
            item.classList.add('animar-direita');
        }
    });
}

// Trocar as lista
botaoDireita.addEventListener('click', () => trocarListas('direita'));
botaoEsquerda.addEventListener('click', () => trocarListas('esquerda'));

// Girar as ft
setInterval(trocarRecomendacoesAutomatico, 12000);

// Filmes recomendados

const Botaoshawshank = document.querySelector('#poster-1');
const Botaotgfather = document.querySelector('#poster-2');
const Botaoangryman = document.querySelector('#poster-5');
const Botaobatman = document.querySelector('#poster-3');
const Botaotgfather2 = document.querySelector('#poster-4');

Botaoshawshank.addEventListener('click', () => {
    window.location.href = '/trailers/trailer-um-sonho-de-liberdade.html';
}
)
Botaotgfather.addEventListener('click', () => {
    window.location.href = '/trailers/trailer-o-poderoso-chefao.html';
}
)
Botaoangryman.addEventListener('click', () => {
    window.location.href = '/trailers/trailer-12-homens-e-uma-sentenca.html';
}
)
Botaobatman.addEventListener('click', () => {
    window.location.href = '/trailers/trailer-batman-cavaleiro-das-trevas.html';
}
)
Botaotgfather2.addEventListener('click', () => {
    window.location.href = '/trailers/trailer-o-poderoso-chefao-parte-ii.html';
}
)


// Os filtro pra redirecionar
const rotasCards = {
    top5: '../ranking/ranking.html',
    romance: '../lancamento/lançamento.html?genero=romance',
    aventura: '../lancamento/lançamento.html?genero=aventura',
    acao: '../lancamento/lançamento.html?genero=acao',
    terror: '../lancamento/laçcamento.html?genero=terror',
    anime: '../lancamento/lançamento.html?genero=anime'
};

cardsListas.forEach(card => {
    const classe = Object.keys(rotasCards).find(c => card.classList.contains(c));
    if (classe) {
        card.addEventListener('click', () => {
            window.location.href = rotasCards[classe];
        });
    }
});