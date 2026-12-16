// ===== 메뉴 상세 모달 =====
const menuModal = document.querySelector('#menu-modal');
const modalImg = menuModal.querySelector('.modal-img');
const modalTitle = menuModal.querySelector('.modal-title');
const modalDesc = menuModal.querySelector('.modal-desc');
const modalPrice = menuModal.querySelector('.modal-price');
const modalOptions = menuModal.querySelector('.modal-options');
const menuCards = document.querySelectorAll('.menu-card');

// 카드 어디를 눌러도 그 카드의 내용을 모달에 채우고 연다 (안에 있는 화살표 버튼을 눌러도 같이 실행된다)
menuCards.forEach(function (card) {
  card.addEventListener('click', function () {
    const cardImg = card.querySelector('img');

    modalImg.src = cardImg.src;
    modalImg.alt = cardImg.alt;
    modalTitle.textContent = card.querySelector('.menu-name').textContent;
    modalDesc.textContent = card.querySelector('.menu-desc').textContent;

    // 맛 · 종류 목록이 있는 카드(소금빵 등)는 가격 대신 목록을 모달에 복사해서 보여준다
    const options = card.querySelector('.menu-options');
    if (options) {
      modalOptions.innerHTML = options.innerHTML;
      modalOptions.classList.add('show');
      modalPrice.textContent = '';
    } else {
      modalOptions.innerHTML = '';
      modalOptions.classList.remove('show');
      modalPrice.textContent = card.querySelector('.menu-price').textContent;
    }

    openModal(menuModal);
  });
});

// ===== 메뉴 종류별 탭 =====
const menuTabs = document.querySelectorAll('.menu-tab');

// 탭을 누르면 그 탭의 종류(data-category)와 같은 카드만 보여주고 나머지는 숨긴다
menuTabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    menuTabs.forEach(function (item) {
      item.classList.remove('active');
    });
    tab.classList.add('active');

    const category = tab.dataset.category;
    menuCards.forEach(function (card) {
      if (category === 'all' || card.dataset.category === category) {
        card.classList.remove('hide');
      } else {
        card.classList.add('hide');
      }
    });

    AOS.refresh(); // 카드 위치가 바뀌었으니 스크롤 애니메이션 위치를 다시 계산한다
  });
});

// ===== 라이브러리 1 : AOS (스크롤 등장 애니메이션) =====
AOS.init({
  duration: 800, // 0.8초 동안 나타난다
  once: true // 한 번 나타난 뒤에는 다시 숨기지 않는다
});
