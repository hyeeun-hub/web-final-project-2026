// ===== 메뉴 상세 모달 =====
const menuModal = document.querySelector('#menu-modal');
const modalImg = document.querySelector('#menu-modal .modal-img');
const modalTitle = document.querySelector('#menu-modal .modal-title');
const modalDesc = document.querySelector('#menu-modal .modal-desc');
const modalPrice = document.querySelector('#menu-modal .modal-price');
const saltOptions = document.querySelector('.salt-options'); // 소금빵 맛 목록
const mochiOptions = document.querySelector('.mochi-options'); // 모찌 맛 목록
const creamOptions = document.querySelector('.cream-options'); // 생크림 케이크 맛 목록
const menuCards = document.querySelectorAll('.menu-card');

// 카드 어디를 눌러도 그 카드의 사진과 글자를 모달에 넣고 연다
menuCards.forEach(function (card) {
  card.addEventListener('click', function () {
    const cardImg = card.querySelector('img');

    modalImg.src = cardImg.src;
    modalImg.alt = cardImg.alt;
    modalTitle.textContent = card.querySelector('.menu-name').textContent;
    modalDesc.textContent = card.querySelector('.menu-desc').textContent;

    // 전에 열었던 맛 목록과 가격을 먼저 지운다
    saltOptions.classList.remove('show');
    mochiOptions.classList.remove('show');
    creamOptions.classList.remove('show');
    modalPrice.textContent = '';

    // 맛이 여러 개인 카드는 맛 목록을, 나머지 카드는 가격을 보여준다
    if (card.classList.contains('salt')) {
      saltOptions.classList.add('show');
    } else if (card.classList.contains('mochi')) {
      mochiOptions.classList.add('show');
    } else if (card.classList.contains('cream')) {
      creamOptions.classList.add('show');
    } else {
      modalPrice.textContent = card.querySelector('.menu-price').textContent;
    }

    openModal(menuModal);
  });
});

// ===== 메뉴 종류별 탭 =====
const menuTabs = document.querySelectorAll('.menu-tab');
const tabAll = document.querySelector('.tab-all');
const tabBread = document.querySelector('.tab-bread');
const tabDessert = document.querySelector('.tab-dessert');
const tabCake = document.querySelector('.tab-cake');

// 누른 탭(tab)을 표시하고, 종류(name)와 같은 클래스가 있는 카드만 보여준다
function showMenu(tab, name) {
  menuTabs.forEach(function (item) {
    item.classList.remove('active');
  });
  tab.classList.add('active');

  menuCards.forEach(function (card) {
    if (card.classList.contains(name)) {
      card.classList.remove('hide');
    } else {
      card.classList.add('hide');
    }
  });

  AOS.refresh(); // 카드 위치가 바뀌었으니 스크롤 애니메이션 위치를 다시 계산한다
}

tabAll.addEventListener('click', function () {
  showMenu(tabAll, 'menu-card'); // 모든 카드에 있는 클래스라서 전체가 보인다
});

tabBread.addEventListener('click', function () {
  showMenu(tabBread, 'bread');
});

tabDessert.addEventListener('click', function () {
  showMenu(tabDessert, 'dessert');
});

tabCake.addEventListener('click', function () {
  showMenu(tabCake, 'cake');
});

// ===== 라이브러리 1 : AOS (스크롤 등장 애니메이션) =====
AOS.init({
  duration: 800, // 0.8초 동안 나타난다
  once: true // 한 번 나타난 뒤에는 다시 숨기지 않는다
});
