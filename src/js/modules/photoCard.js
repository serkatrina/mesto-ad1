// Клонирование шаблона карточки
function cloneCardTemplate() {
  const cardTemplate = document.querySelector('#photo-card-template');
  return cardTemplate.content.querySelector('.gallery__card').cloneNode(true);
}

// Переключение лайка
export function toggleLike(likeBtn) {
  likeBtn.classList.toggle('gallery__like-btn_active');
}

// Удаление карточки из DOM
export function removeCard(cardNode) {
  cardNode.remove();
}

// Генерация карточки
export function generateCard(cardData, onImageClick) {
  const cardNode = cloneCardTemplate();

  const imageElement = cardNode.querySelector('.gallery__photo');
  const titleElement = cardNode.querySelector('.gallery__title');
  const likeBtn = cardNode.querySelector('.gallery__like-btn');
  const removeBtn = cardNode.querySelector('.gallery__remove-btn');

  // Устанавливаем данные
  imageElement.src = cardData.link;
  imageElement.alt = cardData.name;
  titleElement.textContent = cardData.name;

  // Клик по фото
  imageElement.addEventListener('click', () => {
    onImageClick(cardData.name, cardData.link);
  });

  // Клик лайка
  likeBtn.addEventListener('click', () => {
    toggleLike(likeBtn);
  });

  // Клик удаления
  removeBtn.addEventListener('click', () => {
    removeCard(cardNode);
  });

  return cardNode;
}
