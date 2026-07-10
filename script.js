// ===== Кнопка «Тема»: включает и выключает тёмный режим =====
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', function () {
  // БАГ №6: кнопка нажимается, но ничего не меняется.
  // Этот класс не описан в style.css — посмотри, как там называется тёмная тема.
  document.body.classList.toggle('dark');
});


// ===== Кнопка «Показать контакт»: показывает и прячет почту =====
// (Здесь спрятан БАГ №3 из index.html: id кнопки не совпадает.
//  Открой консоль браузера — F12 → Console — и прочитай ошибку.)
const contactBtn = document.getElementById('contact-btn');
const contact = document.getElementById('contact');

contactBtn.addEventListener('click', function () {
  contact.classList.toggle('hidden');
});


// ===== Блок отзывов =====
const reviewsToggleBtn = document.getElementById('reviews-btn');
const reviewsContainer = document.getElementById('reviews-container');
const reviewsList = document.getElementById('reviews-list');
const reviewInput = document.getElementById('review-input');
const addReviewBtn = document.getElementById('add-review-btn');

let reviews = [
  'Отличная визитка!',
  'Красивый дизайн и удобная навигация',
  'Желаю успехов в разработке!'
];

// Функция отображения отзывов
function renderReviews() {
  reviewsList.innerHTML = ''; // Очищаем список

  if (reviews.length === 0) {
    const emptyMessage = document.createElement('li');
    emptyMessage.textContent = 'Пока нет отзывов';
    emptyMessage.style.textAlign = 'center';
    emptyMessage.style.color = '#999';
    emptyMessage.style.borderLeft = 'none';
    reviewsList.appendChild(emptyMessage);
    return;
  }

  reviews.forEach((review, index) => {
    const li = document.createElement('li');
    li.textContent = review;

    // Кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✕';
    deleteBtn.style.cssText = `
      float: right;
      background: none;
      border: none;
      color: #999;
      cursor: pointer;
      font-size: 14px;
      padding: 0 4px;
    `;
    deleteBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      reviews.splice(index, 1);
      renderReviews();
    });

    li.appendChild(deleteBtn);
    reviewsList.appendChild(li);
  });
}

reviewsToggleBtn.addEventListener('click', function() {
  const isHidden = reviewsContainer.classList.toggle('hidden');

  // Меняем текст кнопки
  reviewsToggleBtn.textContent = isHidden ? 'Показать отзывы' : 'Скрыть отзывы';

  if (!isHidden) {
    renderReviews();
  }
});

// Добавление нового отзыва
addReviewBtn.addEventListener('click', function() {
  const text = reviewInput.value.trim();

  if (text === '') {
    alert('Пожалуйста, напишите текст отзыва!');
    return;
  }

  reviews.push(text);
  reviewInput.value = '';

  if (!reviewsContainer.classList.contains('hidden')) {
    renderReviews();
  }
});
reviewInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addReviewBtn.click();
  }
});