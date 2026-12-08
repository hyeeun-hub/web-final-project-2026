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
