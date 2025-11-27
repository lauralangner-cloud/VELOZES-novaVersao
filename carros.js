// =====================================================
// SELECIONA OS ELEMENTOS
// =====================================================
console.log("JS CARREGOU");
const cards = document.querySelectorAll(".card");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const btnPrev = document.getElementById("prev");
const btnNext = document.getElementById("next");
const btnClose = document.getElementById("close");

let currentIndex = 0;

// =====================================================
// ABRE O MODAL COM O CARD CLICADO
// =====================================================
function abrirModal(index) {
  const card = cards[index];

  const img = card.querySelector("img").src;
  const title = card.querySelector("h2").innerText;
  const descricao = card.querySelector(".descricao").innerText;

  modalImg.src = img;
  modalTitle.innerText = title;

  modalText.innerHTML = `
    <p><strong>Piloto:</strong> ${card.querySelector(".piloto").innerText.replace("Piloto: ", "")}</p>
    <p>${descricao}</p>
  `;

  currentIndex = index;
  modal.style.display = "flex";
}

// =====================================================
// FECHAR MODAL
// =====================================================
btnClose.addEventListener("click", () => {
  modal.style.display = "none";
});

// =====================================================
// NAVEGAR ANTERIOR
// =====================================================
btnPrev.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  abrirModal(currentIndex);
});

// =====================================================
// NAVEGAR PRÓXIMO
// =====================================================
btnNext.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % cards.length;
  abrirModal(currentIndex);
});

// =====================================================
// CLIQUE NO CARD → ABRIR MODAL
// =====================================================
cards.forEach((card, index) => {
  card.addEventListener("click", () => abrirModal(index));
});

