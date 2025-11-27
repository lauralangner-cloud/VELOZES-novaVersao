const filmes = [
  {
    img: "Velozes_e_Furiosos_-_Capa.webp",
    title: "Velozes e Furiosos (2001)",
    text: "O início da saga que apresentou Brian, Dom e o universo das corridas de rua.",
    trailer: "https://youtu.be/1yQftHla-3E?si=Q1el27-6td0dZnlL"
  },
  {
    img: "velozes e furiosos 2.jpg",
    title: "+Velozes +Furiosos (2003)",
    text: "Brian e Roman se unem em Miami para derrubar um chefe do crime.",
    trailer: "https://youtu.be/ONs4_PtakGc?si=6_QvQ0acENDjxCRb"
  },
  {
    img: "velozes e furiosos 3.jpg",
    title: "Desafio em Tóquio (2006)",
    text: "Drift, Tóquio e o icônico Han. Estilo puro.",
    trailer: "https://youtu.be/mXbfYYX0ZkI?si=pmWnNpF0iCUhnCQA"
  },
  {
    img: "velozes e furiosos 4.webp",
    title: "Velozes e Furiosos 4 (2009)",
    text: "O reencontro de Dom e Brian em uma história mais sombria.",
    trailer: "https://youtu.be/a9--AI3ZGaw?si=B1oqzR9CFLzBFPAb"
  },
  {
    img: "velkozes e furiosos 5.jpg",
    title: "Operação Rio (2011)",
    text: "A equipe no Brasil em um dos filmes mais aclamados.",
    trailer: "https://youtu.be/e4tEwEZYELc?si=VLP4B-s0Jk7FT1I7"
  },
  {
    img: "velozes e furiosos 6.jpg",
    title: "Velozes e Furiosos 6 (2013)",
    text: "Owen Shaw entra na história e Letty retorna.",
    trailer: "https://youtu.be/k7M84G5CSuQ?si=1iRRXu0a5vUATFhv"
  },
  {
    img: "velozes e furiosos 7.jpg",
    title: "Velozes e Furiosos 7 (2015)",
    text: "A despedida emocionante de Paul Walker.",
    trailer: "https://youtu.be/41NydONXqoI?si=f2TtA0dPXzYigQH2"
  },
  {
    img: "velozes e furiosos 8.jpg",
    title: "Velozes e Furiosos 8 (2017)",
    text: "Dom manipulado por Cipher e uma das maiores sequências de ação.",
    trailer: "https://youtu.be/h8_l7pUpS7g?si=ATTn5OLBD7ZuAmMo"
  },
  {
    img: "velozese furiosos 9.jpg",
    title: "Velozes e Furiosos 9 (2021)",
    text: "Dom enfrenta seu próprio irmão, Jakob Toretto.",
    trailer: "https://youtu.be/N2dx2M4L8T0?si=VmrG9mefbbHUueOb"
  },
  {
    img: "velozes e furiosos10.jpg",
    title: "Velozes e Furiosos 10 (2023)",
    text: "Dante Reyes chega para buscar vingança pela morte do pai.",
    trailer: "https://youtu.be/a1w9x5U88jU?si=mTb6KDqTeZ1ydTiD"
  }
];

// ---- AQUI ESTÁ O RESTO, SEM CRIAR CARDS ----

// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const modalTrailer = document.getElementById("modal-trailer");
const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  const filme = filmes[index];
  modal.style.display = "flex";
  modalImg.src = filme.img;
  modalTitle.textContent = filme.title;
  modalText.textContent = filme.text;
  modalTrailer.src = filme.trailer;
}

function closeModal() {
  modal.style.display = "none";
  modalTrailer.src = "";
}

function prevFilm() {
  currentIndex = (currentIndex - 1 + filmes.length) % filmes.length;
  openModal(currentIndex);
}

function nextFilm() {
  currentIndex = (currentIndex + 1) % filmes.length;
  openModal(currentIndex);
}

// Eventos
document.addEventListener("click", e => {
  if (e.target.closest(".card")) {
    openModal(parseInt(e.target.closest(".card").dataset.index));
  }
});

closeBtn.addEventListener("click", closeModal);
prevBtn.addEventListener("click", prevFilm);
nextBtn.addEventListener("click", nextFilm);

modal.addEventListener("click", e => {
  if (e.target === modal) closeModal();
});
