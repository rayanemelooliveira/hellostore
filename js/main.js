const products = [
  { id: 1, nome: "Pelúcia Sentado", preco_antigo: 299.99, preco: 199.99, categoria: "lancamentos", imagem: "images/peluciakuromi.webp" },
  { id: 2, nome: "Necessaire Rosa", preco: 54.99, categoria: "em-estoque", imagem: "images/prod2.png" },
  { id: 3, nome: "Chaveiro Vermelho", preco: 54.99, categoria: "promocao", imagem: "images/prod3.png" }
];

let cart = [];

function renderProducts() {
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.imagem}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      ${p.preco_antigo ? `<p><s>R$${p.preco_antigo}</s></p>` : ""}
      <p>R$${p.preco}</p>
      <button onclick="addToCart(${p.id})">Comprar</button>
    `;
    document.getElementById(p.categoria).appendChild(card);
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCart();
  alert("Item adicionado ao carrinho!");
}

function updateCart() {
  const cartDiv = document.getElementById("cart-items");
  cartDiv.innerHTML = "";
  let total = 0;
  cart.forEach(p => {
    cartDiv.innerHTML += `<p>${p.nome} - R$${p.preco}</p>`;
    total += p.preco;
  });
  document.getElementById("cart-total").innerText = "Total: R$" + total.toFixed(2);
}

function setupModals() {
  const modals = document.querySelectorAll(".modal");
  const closes = document.querySelectorAll(".close");
  closes.forEach((c, i) => {
    c.onclick = () => modals[i].style.display = "none";
  });

  document.getElementById("btn-atendimento").onclick = () => document.getElementById("modal-atendimento").style.display = "flex";
  document.getElementById("btn-login").onclick = () => document.getElementById("modal-login").style.display = "flex";
  document.getElementById("btn-carrinho").onclick = () => document.getElementById("modal-carrinho").style.display = "flex";
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  setupModals();
});
