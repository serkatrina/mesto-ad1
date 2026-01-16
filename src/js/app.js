// Подключение стилей
import '../css/main.css';

// Импорт модулей
import { initialCards } from './cards.js';
import { generateCard } from './modules/photoCard.js';
import { showPopup, hidePopup, setupPopupCloseHandlers } from './modules/popupManager.js';
import { initValidation, resetValidation } from './modules/formValidator.js';

// Конфигурация валидации
const validationConfig = {
  formSelector: '.popup__form',
  inputSelector: '.popup__field',
  submitBtnSelector: '.popup__save-btn',
  disabledBtnClass: 'popup__save-btn_inactive',
  inputErrorClass: 'popup__field_invalid',
  errorActiveClass: 'popup__error_active'
};

// === DOM элементы ===

// Контейнер карточек
const galleryContainer = document.querySelector('.gallery');

// Элементы профиля
const userNameElement = document.querySelector('.profile__title');
const userJobElement = document.querySelector('.profile__subtitle');
const userPhotoElement = document.querySelector('.profile__photo');

// Кнопки
const editProfileBtn = document.querySelector('.profile__edit-btn');
const addPhotoBtn = document.querySelector('.profile__add-btn');
const editAvatarBtn = document.querySelector('.profile__photo-edit');

// Попапы
const editProfilePopup = document.querySelector('#edit-profile-popup');
const addPhotoPopup = document.querySelector('#add-photo-popup');
const viewPhotoPopup = document.querySelector('#view-photo-popup');
const editAvatarPopup = document.querySelector('#edit-avatar-popup');

// Формы
const editProfileForm = editProfilePopup.querySelector('.popup__form');
const addPhotoForm = addPhotoPopup.querySelector('.popup__form');
const editAvatarForm = editAvatarPopup.querySelector('.popup__form');

// Поля профиля
const nameField = editProfileForm.querySelector('.popup__field_content_name');
const jobField = editProfileForm.querySelector('.popup__field_content_job');

// Элементы просмотра фото
const viewPhotoImage = viewPhotoPopup.querySelector('.popup__photo');
const viewPhotoCaption = viewPhotoPopup.querySelector('.popup__caption');

// === Обработчики ===

// Открытие просмотра фото
function openPhotoViewer(title, imageUrl) {
  viewPhotoImage.src = imageUrl;
  viewPhotoImage.alt = title;
  viewPhotoCaption.textContent = title;
  showPopup(viewPhotoPopup);
}

// Отправка формы профиля
function submitProfileForm(event) {
  event.preventDefault();
  userNameElement.textContent = nameField.value;
  userJobElement.textContent = jobField.value;
  hidePopup(editProfilePopup);
}

// Отправка формы добавления фото
function submitPhotoForm(event) {
  event.preventDefault();
  const titleField = addPhotoForm.querySelector('.popup__field_content_title');
  const linkField = addPhotoForm.querySelector('.popup__field_content_link');

  const newCardData = {
    name: titleField.value,
    link: linkField.value
  };

  const newCard = generateCard(newCardData, openPhotoViewer);
  galleryContainer.prepend(newCard);

  addPhotoForm.reset();
  resetValidation(addPhotoForm, validationConfig);
  hidePopup(addPhotoPopup);
}

// Отправка формы аватара
function submitAvatarForm(event) {
  event.preventDefault();
  const avatarField = editAvatarForm.querySelector('.popup__field_content_avatar');
  userPhotoElement.src = avatarField.value;
  editAvatarForm.reset();
  resetValidation(editAvatarForm, validationConfig);
  hidePopup(editAvatarPopup);
}

// === Инициализация ===

// Настройка закрытия попапов
setupPopupCloseHandlers(editProfilePopup);
setupPopupCloseHandlers(addPhotoPopup);
setupPopupCloseHandlers(viewPhotoPopup);
setupPopupCloseHandlers(editAvatarPopup);

// Открытие редактирования профиля
editProfileBtn.addEventListener('click', () => {
  nameField.value = userNameElement.textContent;
  jobField.value = userJobElement.textContent;
  resetValidation(editProfileForm, validationConfig);
  showPopup(editProfilePopup);
});

// Открытие добавления фото
addPhotoBtn.addEventListener('click', () => {
  addPhotoForm.reset();
  resetValidation(addPhotoForm, validationConfig);
  showPopup(addPhotoPopup);
});

// Открытие смены аватара
editAvatarBtn.addEventListener('click', () => {
  editAvatarForm.reset();
  resetValidation(editAvatarForm, validationConfig);
  showPopup(editAvatarPopup);
});

// Обработчики форм
editProfileForm.addEventListener('submit', submitProfileForm);
addPhotoForm.addEventListener('submit', submitPhotoForm);
editAvatarForm.addEventListener('submit', submitAvatarForm);

// Запуск валидации
initValidation(validationConfig);

// Отрисовка начальных карточек
initialCards.forEach(cardData => {
  const card = generateCard(cardData, openPhotoViewer);
  galleryContainer.append(card);
});
