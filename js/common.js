// ===== 햄버거 메뉴 (모바일) =====
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');
const gnbLinks = document.querySelectorAll('.gnb-list a');

// 햄버거 버튼을 누르면 메뉴를 열고 닫는다
function toggleMenu() {
  gnb.classList.toggle('open');
  menuBtn.classList.toggle('active');
}

// 메뉴 안의 링크를 누르면 메뉴를 닫는다
function closeMenu() {
  gnb.classList.remove('open');
  menuBtn.classList.remove('active');
}

menuBtn.addEventListener('click', toggleMenu);

gnbLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});
