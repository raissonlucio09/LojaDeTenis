// Lista de tênis da loja
const produtos = [
  { id: 1, nome: "Velocity Runner", categoria: "corrida", preco: 499.90 },
  { id: 2, nome: "Air Flex Pro", categoria: "corrida", preco: 649.90 },
  { id: 3, nome: "Street Classic", categoria: "casual", preco: 349.90 },
  { id: 4, nome: "Urban Canvas", categoria: "casual", preco: 279.90 },
  { id: 5, nome: "Court King", categoria: "basquete", preco: 799.90 },
  { id: 6, nome: "Dunk Style High", categoria: "basquete", preco: 699.90 },
  { id: 7, nome: "Marathon Elite", categoria: "corrida", preco: 899.90 },
  { id: 8, nome: "Retro Wave 84", categoria: "casual", preco: 429.90 },
];

let categoriaAtual = "todos";

// Carrinho: guarda os tênis que a pessoa adicionou
const carrinho = [];

const areaProdutos = document.getElementById("produtos");
const campoBusca = document.getElementById("busca");
const quantidadeCarrinho = document.getElementById("quantidade-carrinho");
const lateralCarrinho = document.getElementById("carrinho");
const itensCarrinho = document.getElementById("itens-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Mostra os itens na lateral do carrinho e soma o total
function atualizarCarrinho() {
  quantidadeCarrinho.textContent = carrinho.length;
  itensCarrinho.innerHTML = "";

  if (carrinho.length === 0) {
    itensCarrinho.innerHTML = "<p class='vazio'>Seu carrinho está vazio.</p>";
  }

  carrinho.forEach((produto, posicao) => {
    const item = document.createElement("div");
    item.className = "item-carrinho";
    item.innerHTML = `
      <div>
        <strong>${produto.nome}</strong>
        <small>${formatarPreco(produto.preco)}</small>
      </div>
      <button title="Remover">✕</button>
    `;

    // O ✕ tira só esse item do carrinho
    item.querySelector("button").addEventListener("click", () => {
      carrinho.splice(posicao, 1);
      atualizarCarrinho();
    });

    itensCarrinho.appendChild(item);
  });

  const total = carrinho.reduce((soma, produto) => soma + produto.preco, 0);
  totalCarrinho.textContent = formatarPreco(total);
}

// Coloca um tênis no carrinho e atualiza o número no topo da loja
function adicionarAoCarrinho(produto, botao) {
  carrinho.push(produto);
  atualizarCarrinho();

  // Aviso rápido no próprio botão, depois volta ao texto normal
  botao.textContent = "Adicionado ✓";
  setTimeout(() => {
    botao.textContent = "Adicionar ao carrinho";
  }, 1200);
}

// Mostra os tênis na tela, respeitando a busca e a categoria escolhida
function mostrarProdutos() {
  const busca = campoBusca.value.toLowerCase();
  areaProdutos.innerHTML = "";

  produtos
    .filter((produto) => categoriaAtual === "todos" || produto.categoria === categoriaAtual)
    .filter((produto) => produto.nome.toLowerCase().includes(busca))
    .forEach((produto) => {
      const cartao = document.createElement("article");
      cartao.className = "produto";
      cartao.innerHTML = `
        <div class="sem-foto">${produto.nome}</div>
        <h3>${produto.nome}</h3>
        <p class="categoria">${produto.categoria}</p>
        <p class="ano">Tamanhos 34 ao 44</p>
        <p class="preco">${formatarPreco(produto.preco)}</p>
        <button>Adicionar ao carrinho</button>
      `;

      const botao = cartao.querySelector("button");
      botao.addEventListener("click", () => adicionarAoCarrinho(produto, botao));

      areaProdutos.appendChild(cartao);
    });

  if (areaProdutos.innerHTML === "") {
    areaProdutos.innerHTML = "<p class='vazio'>Nenhum tênis encontrado.</p>";
  }
}

// Botões de categoria: Todos, Corrida, Casual e Basquete
document.querySelectorAll(".categorias button").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".categorias button").forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    categoriaAtual = botao.dataset.categoria;
    mostrarProdutos();
  });
});

// Busca enquanto digita
campoBusca.addEventListener("input", mostrarProdutos);

// Abre e fecha a lateral do carrinho
document.getElementById("botao-carrinho").addEventListener("click", () => {
  lateralCarrinho.classList.remove("fechado");
});
document.getElementById("fechar-carrinho").addEventListener("click", () => {
  lateralCarrinho.classList.add("fechado");
});

// Finalizar: avisa, esvazia o carrinho e fecha a lateral
document.getElementById("finalizar").addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio.");
    return;
  }
  alert("Compra finalizada! Obrigado por comprar na PéNaRua.");
  carrinho.length = 0;
  atualizarCarrinho();
  lateralCarrinho.classList.add("fechado");
});

mostrarProdutos();
atualizarCarrinho();
