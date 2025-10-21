// Lista de produtos de exemplo
const produtos = [
    { id: 1, nome: "Raquete Fibra Carbono Pro", preco: 599.90, desc: "Potência máxima e controle para jogadores avançados.", imagem: "assets/raquete1.jpg" },
    { id: 2, nome: "Bolas Beach Tennis (Kit 3)", preco: 49.50, desc: "Bolas de feltro de baixa pressão, oficiais para treino e jogo.", imagem: "assets/bolas.jpg" },
    { id: 3, nome: "Raquetes Iniciante Fibra Vidro", preco: 289.00, desc: "Ideal para quem está começando, leve e fácil de manusear.", imagem: "assets/raquete2.jpg" },
    { id: 4, nome: "Grip Overgrip Profissional", preco: 25.00, desc: "Aumenta a aderência e absorve o suor, cores variadas.", imagem: "assets/grip.jpg" },
    { id: 5, nome: "Rede de Beach Tennis Oficial", preco: 180.00, desc: "Rede de polietileno de alta resistência, fácil instalação.", imagem: "assets/rede.jpg" },
    // **ADICIONE MAIS PRODUTOS AQUI, MUDANDO OS CAMINHOS DAS IMAGENS**
];

let carrinho = [];

const produtosGrid = document.querySelector('.produtos-grid');
const contadorCarrinho = document.getElementById('contador-carrinho');

// Função para formatar o preço como moeda brasileira
const formatarPreco = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// 1. Renderizar os Produtos na página
function renderizarProdutos() {
    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('produto-card');

        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p>${produto.desc}</p>
            <div class="preco">${formatarPreco(produto.preco)}</div>
            <button class="btn-comprar" data-id="${produto.id}">Adicionar ao Carrinho</button>
        `;
        produtosGrid.appendChild(card);
    });

    // Adiciona o listener de evento para os botões "Comprar"
    document.querySelectorAll('.btn-comprar').forEach(button => {
        button.addEventListener('click', adicionarAoCarrinho);
    });
}

// 2. Adicionar Produto ao Carrinho
function adicionarAoCarrinho(event) {
    const produtoId = parseInt(event.target.dataset.id);
    const produtoSelecionado = produtos.find(p => p.id === produtoId);

    if (produtoSelecionado) {
        carrinho.push(produtoSelecionado);
        atualizarContadorCarrinho();
        
        // Alerta simples (Em um projeto real, seria um modal ou notificação)
        alert(`✅ ${produtoSelecionado.nome} adicionado ao carrinho!`);
    }
}

// 3. Atualizar o Contador do Carrinho
function atualizarContadorCarrinho() {
    contadorCarrinho.textContent = carrinho.length;
}

// 4. Inicializar a loja e a navegação suave
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
    
    // Implementação de Navegação Suave
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Verifica se o alvo existe antes de rolar
            if (document.querySelector(targetId)) {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});