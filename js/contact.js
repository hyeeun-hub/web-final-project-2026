// ===== 라이브러리 2 : Flatpickr (픽업 희망일 달력) =====
const datePicker = flatpickr('#pickup-date', {
  locale: 'ko', // 한국어 달력
  dateFormat: 'Y-m-d', // 2026-12-24 형식
  minDate: new Date().fp_incr(3), // 오늘로부터 3일 뒤부터 선택 가능
  disable: [
    function (date) {
      return date.getDay() === 1; // 월요일(휴무일)은 선택할 수 없다
    }
  ],
  disableMobile: true // 모바일에서도 같은 달력을 사용한다
});

// ===== 예약 종류 탭 (조각 케이크 / 주문제작 케이크 / 빵 · 디저트) =====
const orderTabs = document.querySelectorAll('.order-tab');
const orderPanels = document.querySelectorAll('.order-panel');
const customPanel = document.querySelector('.custom-panel'); // 주문제작 케이크 칸
const breadPanel = document.querySelector('.bread-panel'); // 빵 · 디저트 칸

// 탭을 누르면 모든 탭·칸의 active를 지우고, 누른 탭과 같은 순서의 칸에만 active를 붙인다
orderTabs.forEach(function (tab, index) {
  tab.addEventListener('click', function () {
    orderTabs.forEach(function (item) {
      item.classList.remove('active');
    });
    orderPanels.forEach(function (panel) {
      panel.classList.remove('active');
    });
    tab.classList.add('active');
    orderPanels[index].classList.add('active');
    updateOrder(); // 탭이 바뀌면 금액과 사진도 그 칸 기준으로 바꾼다
  });
});

// ===== 예상 금액 + 왼쪽 메뉴 포스터 =====
const totalPrice = document.querySelector('.total-price');
const posterSets = document.querySelectorAll('.poster-set');
const posterCakes = document.querySelectorAll('.poster-cake');
const priceInputs = document.querySelectorAll('.order-panel input[type="radio"]');
const quantityInput = document.querySelector('#quantity');
const minusBtn = document.querySelector('.quantity-group .qty-minus');
const plusBtn = document.querySelector('.quantity-group .qty-plus');
const breadItems = document.querySelectorAll('.bread-item');
const breadInputs = document.querySelectorAll('.bread-item input');
const breadError = document.querySelector('.bread-error');

// 포스터 중 data-set 이름이 같은 것만 보여준다 (cake / custom / bread)
function showPoster(name) {
  posterSets.forEach(function (set) {
    if (set.dataset.set === name) {
      set.classList.add('show');
    } else {
      set.classList.remove('show');
    }
  });
}

// 지금 열린 칸(탭)의 메뉴만 계산한다
// 조각 케이크 : 고른 케이크 가격 × 수량, 케이크 포스터 (고른 케이크를 크게)
// 주문제작 케이크 : 고른 크기 가격 + 모양 추가 금액, 주문제작 포스터
// 빵 · 디저트 : 메뉴마다 가격 × 개수를 모두 더한 값, 빵 포스터
function updateOrder() {
  let total = 0;

  if (breadPanel.classList.contains('active')) {
    breadInputs.forEach(function (input) {
      const count = Number(input.value);
      if (count >= 0 && count <= 10) {
        total = total + Number(input.dataset.price) * count;
      }
    });
    showPoster('bread');
  } else if (customPanel.classList.contains('active')) {
    const size = customPanel.querySelector('input[name="size"]:checked');
    const shape = customPanel.querySelector('input[name="shape"]:checked');
    total = Number(size.dataset.price) + Number(shape.dataset.price);
    showPoster('custom');
  } else {
    const cake = document.querySelector('input[name="cake"]:checked');
    let quantity = Number(quantityInput.value);
    if (quantity < 1 || quantity > 10) {
      quantity = 1; // 잘못된 수량이면 1개 기준으로 보여준다
    }
    total = Number(cake.dataset.price) * quantity;
    showPoster('cake');
    posterCakes.forEach(function (img) {
      if (img.dataset.cake === cake.value) {
        img.classList.add('pick');
      } else {
        img.classList.remove('pick');
      }
    });
  }

  totalPrice.textContent = total.toLocaleString() + '원';
}

priceInputs.forEach(function (input) {
  input.addEventListener('change', updateOrder);
});

// ===== 수량 − / + 버튼 =====
minusBtn.addEventListener('click', function () {
  if (Number(quantityInput.value) > 1) {
    quantityInput.value = Number(quantityInput.value) - 1;
    updateOrder();
  }
});

plusBtn.addEventListener('click', function () {
  if (Number(quantityInput.value) < 10) {
    quantityInput.value = Number(quantityInput.value) + 1;
    updateOrder();
  }
});

// 숫자를 직접 입력해도 금액을 다시 계산한다
quantityInput.addEventListener('input', updateOrder);

// ===== 빵 · 디저트 수량 − / + 버튼 (0 ~ 10개) =====
// 줄마다 자기 줄 안의 버튼과 숫자 칸만 찾아서 연결한다
breadItems.forEach(function (item) {
  const input = item.querySelector('input');
  const minus = item.querySelector('.qty-minus');
  const plus = item.querySelector('.qty-plus');

  minus.addEventListener('click', function () {
    if (Number(input.value) > 0) {
      input.value = Number(input.value) - 1;
      updateOrder();
    }
  });

  plus.addEventListener('click', function () {
    if (Number(input.value) < 10) {
      input.value = Number(input.value) + 1;
      updateOrder();
    }
  });

  input.addEventListener('input', updateOrder);
});

// ===== 케이크 예약 폼 검증 =====
const form = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const dateInput = document.querySelector('#pickup-date');
const timeList = document.querySelector('.time-list');
const designInput = document.querySelector('#design');
const successModal = document.querySelector('#success-modal');

// 이메일 형식 : 글자@글자.글자
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 휴대폰 번호 형식 : 010-1234-5678 또는 01012345678
const phonePattern = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;

// 입력칸 아래에 에러 메시지를 보여준다
function showError(input, message) {
  const errorMsg = input.parentElement.querySelector('.error-msg');
  errorMsg.textContent = message;
  input.classList.add('error');
}

// 에러 메시지를 지운다
function clearError(input) {
  const errorMsg = input.parentElement.querySelector('.error-msg');
  errorMsg.textContent = '';
  input.classList.remove('error');
}

// 제출 버튼을 누르면 입력값을 하나씩 검사한다
function validateForm(event) {
  event.preventDefault(); // 실제로 전송되지 않게 막는다
  let isValid = true;

  // 1. 이름
  if (nameInput.value.trim() === '') {
    showError(nameInput, '이름을 입력해 주세요.');
    isValid = false;
  } else {
    clearError(nameInput);
  }

  // 2. 이메일
  if (emailInput.value.trim() === '') {
    showError(emailInput, '이메일을 입력해 주세요.');
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, '이메일 형식이 올바르지 않습니다. (예: example@email.com)');
    isValid = false;
  } else {
    clearError(emailInput);
  }

  // 3. 연락처
  if (phoneInput.value.trim() === '') {
    showError(phoneInput, '연락처를 입력해 주세요.');
    isValid = false;
  } else if (!phonePattern.test(phoneInput.value.trim())) {
    showError(phoneInput, '연락처 형식이 올바르지 않습니다. (예: 010-1234-5678)');
    isValid = false;
  } else {
    clearError(phoneInput);
  }

  // 4. 픽업 날짜
  if (dateInput.value.trim() === '') {
    showError(dateInput, '픽업 날짜를 선택해 주세요.');
    isValid = false;
  } else {
    clearError(dateInput);
  }

  // 5. 픽업 시간 : 시간 버튼 중 하나가 골라져 있어야 한다
  if (timeList.querySelector('input:checked') === null) {
    showError(timeList, '픽업 시간을 선택해 주세요.');
    isValid = false;
  } else {
    clearError(timeList);
  }

  // 6. 디자인 시안 : 주문제작 칸에서 '원하는 모양'을 골랐다면 파일이 꼭 있어야 한다
  const shape = customPanel.querySelector('input[name="shape"]:checked');
  if (customPanel.classList.contains('active') && shape.value === 'free' && designInput.value === '') {
    showError(designInput, '원하는 모양은 디자인 시안을 올려 주세요.');
    isValid = false;
  } else {
    clearError(designInput);
  }

  // 7. 수량 : 조각 케이크 칸에서는 1~10 사이의 정수여야 한다
  const quantity = Number(quantityInput.value);
  const cakePanelOpen = !customPanel.classList.contains('active') && !breadPanel.classList.contains('active');
  if (cakePanelOpen && (quantity < 1 || quantity > 10 || quantity % 1 !== 0)) {
    showError(quantityInput, '수량은 1개부터 10개까지 입력해 주세요.');
    isValid = false;
  } else {
    clearError(quantityInput);
  }

  // 8. 빵 · 디저트 칸 : 개수는 0~10 사이의 정수, 모두 합쳐 1개 이상 골라야 한다
  let breadValid = true;
  let breadCount = 0;
  breadInputs.forEach(function (input) {
    const count = Number(input.value);
    if (count < 0 || count > 10 || count % 1 !== 0) {
      input.classList.add('error');
      breadValid = false;
    } else {
      input.classList.remove('error');
      breadCount = breadCount + count;
    }
  });

  if (!breadPanel.classList.contains('active')) {
    breadError.textContent = ''; // 빵 칸이 닫혀 있으면 검사하지 않는다
  } else if (!breadValid) {
    breadError.textContent = '빵 · 디저트 개수는 0개부터 10개까지 입력해 주세요.';
    isValid = false;
  } else if (breadCount === 0) {
    breadError.textContent = '빵이나 디저트를 1개 이상 골라 주세요.';
    isValid = false;
  } else {
    breadError.textContent = '';
  }

  // 모두 통과하면 완료 모달을 띄우고 폼을 비운다
  if (isValid) {
    openModal(successModal);
    form.reset();
    datePicker.clear(); // 달력에서 고른 날짜도 지운다
    updateOrder(); // 예상 금액과 사진도 처음 값으로 되돌린다
  }
}

form.addEventListener('submit', validateForm);
