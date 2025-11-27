const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.getElementById('close');

let currentIndex = 0;

cards.forEach(card => {
  card.addEventListener('click', () => {
    currentIndex = parseInt(card.dataset.index);

    modalImg.src = card.querySelector('img').src;
    modalTitle.textContent = card.querySelector('h2').textContent;
    modalText.textContent = card.querySelectorAll('p')[1].textContent;

    modal.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

document.getElementById('prev').addEventListener('click', () => {
  if (currentIndex > 1) {
    currentIndex--;
    updateModal();
  }
});

document.getElementById('next').addEventListener('click', () => {
  if (currentIndex < cards.length) {
    currentIndex++;
    updateModal();
  }
});

function updateModal() {
  const card = document.querySelector(`[data-index="${currentIndex}"]`);

  modalImg.src = card.querySelector('img').src;
  modalTitle.textContent = card.querySelector('h2').textContent;
  modalText.textContent = card.querySelectorAll('p')[1].textContent;
}
