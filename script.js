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

const areaProdutos = document.getElementById("produtos");

function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Mostra os tênis na tela, um cartão para cada um
function mostrarProdutos() {
  areaProdutos.innerHTML = "";

  produtos.forEach((produto) => {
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
    areaProdutos.appendChild(cartao);
  });
}

mostrarProdutos();
