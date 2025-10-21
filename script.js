// Lista de produtos de exemplo
const produtos = [
    { id: 1, nome: "Raquete Mormaii Vitoria Marchezini", preco: 2499.00, desc: "A raquete Vitória Marchezini é ideal para jogadores que gostam de raquete leve, porém excelentes controle e potência nos golpes.", imagem: "https://mormaiishop.vtexassets.com/arquivos/ids/4304850-1200-auto?v=638653991041400000&width=1200&height=auto&aspect=true" },
    { id: 2, nome: "Raquete de Beach Tennis SHOW", preco: 3099.00, desc: "A raquete de beach tennis SHOW, foi desenvolvida para a campeã Sophia Chow e será lançado com caixa dedicada da Heroe’s.", imagem: "https://heroesbrandsport.com.br/wp-content/uploads/2024/06/800x1020_0005_chow_fronte-jpg.webp" },
    { id: 3, nome: "Raqueteira Mormaii PRO Vitória Marchezini", preco: 978.00, desc: "Está raqueteira permite transportar até 2 raquetes com segurança. Com bolsos e compartimentos extras, você consegue incluir vários outros materiais.", imagem: "https://www.beachtennismormaii.com.br/wp-content/uploads/2024/07/Raqueteira-Vitoria-Marchezini-foto2.jpg" },
    { id: 4, nome: "Top linha vitória marchezini beach tennis Mormaii 2025", preco: 179.00, desc: "Feito em tecido leve de secagem rápida com proteção uv, ideal para prática de esportes livres ou uso casual.", imagem: "https://mormaiishop.vtexassets.com/arquivos/ids/4307513-1200-auto?v=638696354352930000&width=1200&height=auto&aspect=true" },
    { id: 5, nome: "Jaqueta feminina linha vitória marchezini Mormaii ", preco: 319.00, desc: " Feito em tecido leve de secagem rápida com proteção uv ideal para prática de esportes livres ou uso casual.", imagem: "https://mormaiishop.vtexassets.com/arquivos/ids/4290397-1200-auto?v=638482877338070000&width=1200&height=auto&aspect=true" },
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