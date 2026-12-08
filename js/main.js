// ===== 메뉴 상세 모달 =====
const menuModal = document.querySelector('#menu-modal');
const modalImg = menuModal.querySelector('.modal-img');
const modalTitle = menuModal.querySelector('.modal-title');
const modalDesc = menuModal.querySelector('.modal-desc');
const modalPrice = menuModal.querySelector('.modal-price');
const moreBtns = document.querySelectorAll('.menu-more');

// '자세히 보기' 버튼을 누르면, 그 버튼이 들어 있는 카드의 내용을 모달에 채우고 연다
moreBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const card = btn.closest('.menu-card');
    const cardImg = card.querySelector('img');

    modalImg.src = cardImg.src;
    modalImg.alt = cardImg.alt;
    modalTitle.textContent = card.querySelector('.menu-name').textContent;
    modalDesc.textContent = card.querySelector('.menu-desc').textContent;
    modalPrice.textContent = card.querySelector('.menu-price').textContent;

    openModal(menuModal);
  });
});

// ===== 라이브러리 1 : Swiper (고객 후기 슬라이더) =====
const reviewSwiper = new Swiper('.review-swiper', {
  slidesPerView: 1, // 모바일·태블릿 : 한 번에 1개
  spaceBetween: 24,
  loop: true, // 마지막 후기 다음에 처음으로 돌아간다
  autoplay: {
    delay: 4000, // 4초마다 자동으로 넘어간다
    disableOnInteraction: false
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  },
  breakpoints: {
    1024: {
      slidesPerView: 2 // PC : 한 번에 2개
    }
  }
});

// ===== 라이브러리 2 : AOS (스크롤 등장 애니메이션) =====
AOS.init({
  duration: 800, // 0.8초 동안 나타난다
  once: true // 한 번 나타난 뒤에는 다시 숨기지 않는다
});
