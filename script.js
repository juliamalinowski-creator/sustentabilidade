// ========== EFEITO 1: ÁRVORE DE BOAS-VINDAS ==========
// Quando a página carregar, executa essa função
window.addEventListener('load', function() {
    // Pega o elemento da árvore pelo ID (está no HTML)
    const arvore = document.getElementById('arvore-boas-vindas');
    
    // Mostra a árvore (ela já começa visível no CSS, mas vamos garantir)
    arvore.style.display = 'block';
    
    // Define um timer para esconder a árvore depois de 1.5 segundos (1500 milissegundos)
    setTimeout(function() {
        arvore.style.display = 'none';
    }, 1500); // A árvore aparece e some após 1.5s
});

// ========== EFEITO 2: RASTRO DE BRILHOS VERDES ==========
// Seleciona o elemento body onde os brilhos serão adicionados
const body = document.querySelector('body');

// Função que cria o rastro
function criarRastroVerde(event) {
    // Cria um novo elemento <div> para ser o brilho
    const brilho = document.createElement('div');
    
    // Adiciona uma classe para estilizar o brilho
    brilho.className = 'brilho-verde';
    
    // Pega a posição do mouse na página (onde o evento aconteceu)
    const x = event.pageX; // Posição horizontal
    const y = event.pageY; // Posição vertical
    
    // Define a posição do brilho baseado na posição do mouse
    brilho.style.left = (x - 10) + 'px'; // -10 para centralizar o brilho no mouse
    brilho.style.top = (y - 10) + 'px';
    
    // Adiciona o brilho ao corpo da página
    body.appendChild(brilho);
    
    // Remove o brilho depois de 0.5 segundos para não acumular
    setTimeout(function() {
        brilho.remove();
    }, 500);
}

// Adiciona o evento de movimento do mouse à página
// O rastro só aparece se não for um dispositivo touch (celular)
if (!('ontouchstart' in window)) { // Verifica se NÃO é tela de toque
    document.addEventListener('mousemove', criarRastroVerde);
}

// ========== ESTILO DINÂMICO PARA OS BRILHOS ==========
// Como estamos criando os elementos no JS, precisamos garantir que eles tenham um estilo.
// Vamos injetar um CSS dinâmico na página para isso.
const estiloBrilho = document.createElement('style');
estiloBrilho.textContent = `
    .brilho-verde {
        position: absolute; /* Posiciona em relação à página */
        width: 20px;
        height: 20px;
        background-color: var(--verde-claro, #a7d49c); /* Usa a cor verde claro */
        border-radius: 50%; /* Faz a bolinha */
        pointer-events: none; /* Faz com que o brilho não bloqueie os cliques do mouse */
        opacity: 0.7; /* Levemente transparente */
        box-shadow: 0 0 15px 5px var(--verde-claro, #a7d49c); /* Efeito de brilho */
        animation: sumir 0.5s ease-out forwards; /* Chama a animação de sumir */
        z-index: 9999; /* Fica acima de quase tudo */
    }

    @keyframes sumir {
        from {
            opacity: 0.7;
            transform: scale(1); /* Tamanho normal */
        }
        to {
            opacity: 0;
            transform: scale(2); /* Aumenta de tamanho enquanto some */
        }
    }

    /* Estilo para a árvore de boas-vindas */
    #arvore-boas-vindas {
        position: fixed; /* Fixo na tela */
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%); /* Centraliza perfeitamente */
        font-size: 15rem; /* Tamanho gigante */
        z-index: 10000; /* Acima de tudo */
        text-align: center;
        filter: drop-shadow(0 0 30px var(--verde-claro)); /* Brilho ao redor */
        animation: aparecerESumir 1.5s ease-in-out forwards;
        display: none; /* Começa escondida (vamos mostrar no JS) */
    }

    @keyframes aparecerESumir {
        0% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.2); /* Cresce um pouco */
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1);
        }
    }
`;

// Adiciona o estilo dinâmico ao <head> da página
document.head.appendChild(estiloBrilho);