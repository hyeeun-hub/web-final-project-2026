// ===== 메뉴 상세 모달 =====
const menuModal = document.querySelector('#menu-modal');
const modalImg = menuModal.querySelector('.modal-img');
const modalTitle = menuModal.querySelector('.modal-title');
const modalDesc = menuModal.querySelector('.modal-desc');
const modalPrice = menuModal.querySelector('.modal-price');
const modalOptions = menuModal.querySelector('.modal-options');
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
const menuCards = document.querySelectorAll('.menu-card');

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

// ===== 오늘의 추천 : 요일마다 다른 메뉴 보여주기 =====
// 배열 순서 = 요일 번호 (0 일요일 ~ 6 토요일)
const todayPicks = [
  { name: '딸기 생크림 케이크', price: '7,000원 (1조각)', img: 'images/menu/strawberry-cake.png', alt: '딸기를 올린 분홍빛 딸기 생크림 케이크 한 조각' },
  { name: '우유식빵', price: '6,500원', img: 'images/menu/milk-bread.png', alt: '가지런히 썰어 놓은 하얀 식빵' },
  { name: '앙버터 소금빵', price: '4,200원', img: 'images/menu/salt-bread.png', alt: '결이 살아 있는 노릇한 버터 빵' },
  { name: '요거트과일모찌', price: '4,500원', img: 'images/menu/fruit-mochi.png', alt: '흰 접시에 담긴 과일 모찌, 단면에 딸기 · 망고 · 귤 · 키위가 보인다' },
  { name: '바스크 치즈케이크', price: '7,000원 (1조각)', img: 'images/menu/basque-cheesecake.png', alt: '윗면을 노릇하게 구운 치즈케이크 한 조각' },
  { name: '티라미수', price: '6,500원', img: 'images/menu/tiramisu.png', alt: '코코아 가루를 뿌린 네모난 티라미수' },
  { name: '시나몬롤', price: '4,800원', img: 'images/menu/cinnamon-roll.png', alt: '하얀 아이싱이 흘러내리는 시나몬롤' }
];
const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

const today = new Date().getDay(); // 오늘 요일 번호 (0 ~ 6)
const pick = todayPicks[today];
const pickImg = document.querySelector('.pick-img');

pickImg.src = pick.img;
pickImg.alt = pick.alt;
document.querySelector('.pick-label').textContent = dayNames[today] + '요일의 추천';
document.querySelector('.pick-name').textContent = pick.name;
document.querySelector('.pick-price').textContent = pick.price;

// ===== 빵 나오는 시간 : 지금 시각에 맞는 빵 표시하기 =====
const bakeItems = document.querySelectorAll('.bake-item');
const bakeStatus = document.querySelector('.bake-status');

// day : 요일 번호 (0 일요일 ~ 6 토요일), minutes : 0시부터 센 분 (예: 09:30 = 570)
function showBakeTime(day, minutes) {
  let nowItem = null; // 나온 지 1시간이 안 된 빵
  let nextItem = null; // 다음에 나올 빵

  // 전에 붙인 표시를 모두 지운다
  bakeItems.forEach(function (item) {
    item.classList.remove('done', 'now', 'next');
    item.querySelector('.bake-badge').textContent = '';
  });

  // 월요일은 휴무, 20:00(1200분)부터는 영업 종료
  if (day === 1) {
    bakeStatus.textContent = '오늘은 쉬는 날이에요. 화요일 08:00에 만나요.';
    return;
  }
  if (minutes >= 1200) {
    if (day === 0) {
      bakeStatus.textContent = '오늘 영업이 끝났어요. 내일은 쉬고 화요일 08:00에 만나요.';
    } else {
      bakeStatus.textContent = '오늘 영업이 끝났어요. 내일 08:00에 만나요.';
    }
    return;
  }

  // 빵마다 나오는 시각과 지금 시각을 비교한다
  bakeItems.forEach(function (item) {
    const bakeMinutes = Number(item.dataset.minutes);
    if (minutes >= bakeMinutes) {
      item.classList.add('done'); // 이미 나온 빵 : 김이 피어오르는 그림을 보여준다
    }
    if (minutes >= bakeMinutes && minutes < bakeMinutes + 60) {
      nowItem = item;
    }
    if (minutes < bakeMinutes && nextItem === null) {
      nextItem = item;
    }
  });

  if (nextItem) {
    const nextTime = nextItem.querySelector('.bake-time').textContent;
    const nextName = nextItem.querySelector('.bake-name').textContent;
    nextItem.classList.add('next');
    nextItem.querySelector('.bake-badge').textContent = '다음 차례';
    bakeStatus.textContent = '다음 빵은 ' + nextTime + ', ' + nextName + '입니다.';
  } else {
    bakeStatus.textContent = '오늘 빵은 모두 나왔어요. 소진되면 일찍 마감합니다.';
  }

  if (nowItem) {
    nowItem.classList.add('now');
    nowItem.querySelector('.bake-badge').textContent = '지금 막 나왔어요';
  }
}

// 지금 시각으로 표시하고, 1분마다 다시 확인한다
function updateBakeTime() {
  const now = new Date();
  // 한 자리 숫자는 앞에 0을 붙인다 (9 → 09)
  const hour = String(now.getHours()).padStart(2, '0');
  const minute = String(now.getMinutes()).padStart(2, '0');
  document.querySelector('.bake-clock').textContent = hour + ':' + minute;
  showBakeTime(now.getDay(), now.getHours() * 60 + now.getMinutes());
}

updateBakeTime();
setInterval(updateBakeTime, 60000);

// ===== 라이브러리 1 : AOS (스크롤 등장 애니메이션) =====
AOS.init({
  duration: 800, // 0.8초 동안 나타난다
  once: true // 한 번 나타난 뒤에는 다시 숨기지 않는다
});
