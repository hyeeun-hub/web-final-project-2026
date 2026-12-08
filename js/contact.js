// ===== 라이브러리 3 : Flatpickr (픽업 희망일 달력) =====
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

// ===== 케이크 예약 폼 검증 =====
const form = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const dateInput = document.querySelector('#pickup-date');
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

  // 4. 픽업 희망일
  if (dateInput.value.trim() === '') {
    showError(dateInput, '픽업 희망일을 선택해 주세요.');
    isValid = false;
  } else {
    clearError(dateInput);
  }

  // 모두 통과하면 완료 모달을 띄우고 폼을 비운다
  if (isValid) {
    openModal(successModal);
    form.reset();
    datePicker.clear(); // 달력에서 고른 날짜도 지운다
  }
}

form.addEventListener('submit', validateForm);
