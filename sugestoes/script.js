// Função dos botão

const botaoEsquerda = document.querySelector('.botao1');
const botaoDireita = document.querySelector('.botao2');

const cardsListas = document.querySelectorAll('.listas > div');

const cardsRecomendacao = document.querySelectorAll('.recomendacao > div');

botaoDireita.addEventListener('click', () => trocarListas('direita'));
botaoEsquerda.addEventListener('click', () => trocarListas('esquerda'));

function trocarListas(direcao) {
    cardsListas.forEach(card => {
        card.classList.toggle('oculto');
        card.classList.remove('animar-direita', 'animar-esquerda');

        if (!card.classList.contains('oculto')) {
            void card.offsetWidth;
            const classeAnimacao = direcao === 'direita' ? 'animar-direita' : 'animar-esquerda';

            // if(direcao === 'direita') {
            //     card.classList.add('animar-direita');
            // } else {
            //     card.classList.add('animar-esquerda');
            // }
            
            card.classList.add(classeAnimacao);

            setTimeout(() => {
                card.classList.remove(classeAnimacao);
            }, 300);
        }
    });
}

// Linkagem dos cards

const rotasCards = {
    top5: '../ranking/ranking.html',
    romance: '../lancamento/lançamento.html?genero=romance',
    aventura: '../lancamento/lançamento.html?genero=aventura',
    acao: '../lancamento/lançamento.html?genero=acao',
    terror: '../lancamento/lançamento.html?genero=terror',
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

setInterval(trocarRecomendacoesAutomatico, 12000);



