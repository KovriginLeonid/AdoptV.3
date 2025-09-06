const leftBlock = document.querySelector(".left__block");
const rightBlock = document.querySelector(".right__block");
const textBeetle = document.querySelector(".beetle__textblock");
const textQuotes = document.querySelector(".quotes__block");
const openLeft = document.querySelector(".flower__button");
const openRight = document.querySelector(".butterfly__button");
const openBeetle = document.querySelector(".beetle__button");
const openQuotes = document.querySelector(".quotes__button");
const openShrooms = document.querySelector(".shrooms__button");
const openHome = document.querySelector(".home_button");
const openPipes = document.querySelector(".pipes__button");
const vessel = document.querySelector(".vessel");

let timeout;

const editModal = document.querySelector(".edit-location__modal");
const openModal = document.querySelector(".create-location__button");
const openEditModal = document.querySelector(".location__edit-button");
const closeModal = document.querySelector(".modal__close-button");


openLeft.addEventListener('click', () => {
  leftBlock.classList.toggle('left__block--active');
  openLeft.classList.toggle('flower__button--active');
})

openRight.addEventListener('click', () => {
  rightBlock.classList.toggle('right__block--active');
  openRight.classList.toggle('butterfly__button--active');
})

openBeetle.addEventListener('click', () => {
  textBeetle.classList.toggle('beetle__textblock--active');
  openBeetle.classList.toggle('beetle__button--active');
})

openQuotes.addEventListener('click', () => {
  textQuotes.classList.toggle('quotes__block--active');
  openQuotes.classList.toggle('quotes__button--active');
})

openShrooms.addEventListener('click', () => {
  openShrooms.classList.toggle('shrooms__button--active');
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    openShrooms.classList.remove('shrooms__button--active');
  }, 3000); // 3000 milliseconds = 3 seconds
});

openHome.addEventListener('click', () => {
  openHome.classList.toggle('home_button--active');
})

openPipes.addEventListener('click', () => {
  vessel.classList.toggle('vessel--active');

})


const menuItems = document.querySelectorAll('.menu-item');

let activeIndex = null; // хранит индекс активного пункта

menuItems.forEach((item, index) => {
  item.addEventListener('click', () => {
    if (activeIndex === index) {
      // Если клик по тому же пункту — закрываем подменю и показываем все
      item.classList.remove('active');
      // Убираем класс active у этого пункта
      activeIndex = null;
      // Показываем все пункты
      menuItems.forEach(i => i.classList.remove('hidden'));
    } else {
      // Иначе делаем этот пункт активным
      // Удаляем активность у всех
      menuItems.forEach(i => {
        i.classList.remove('active');
        i.classList.remove('hidden');
      });
      // Устанавливаем активный
      item.classList.add('active');
      // Скрываем все остальные пункты
      menuItems.forEach((i, idx) => {
        if (idx !== index) {
          i.classList.add('hidden');
        }
      });
      activeIndex = index;
    }
  });
});
 // --------------------------------------------------------------------------------------------
let images = [];
let currentIndex = -1;
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const galleryFrame = document.getElementById('galleryFrame');

function showImage(index) {
  if (images.length === 0) return;
  if (index < 0) index = images.length - 1;
  if (index >= images.length) index = 0;
  currentIndex = index;
  modalImage.src = images[currentIndex];
  modal.style.display = 'flex';
}

window.addEventListener('message', (event) => {
  if (event.source !== galleryFrame.contentWindow) return; // безопасность

  if (event.data.action === 'imagesList') {
    images = event.data.images;
  } else if (event.data.action === 'showImage') {
    const src = event.data.src;
    const index = images.indexOf(src);
    if (index !== -1) {
      showImage(index);
    } else {
      // Если картинки нет в списке, можно добавить и открыть
      images.push(src);
      showImage(images.length - 1);
    }
  }
});

// Запрос списка картинок после загрузки iframe
galleryFrame.addEventListener('load', () => {
  galleryFrame.contentWindow.postMessage({ action: 'getImagesList' }, '*');
});

modalImage.addEventListener('click', () => {
  modal.style.display = 'none';
  currentIndex = -1;
});

prevBtn.addEventListener('click', () => {
  showImage(currentIndex - 1);
});

nextBtn.addEventListener('click', () => {
  showImage(currentIndex + 1);
});