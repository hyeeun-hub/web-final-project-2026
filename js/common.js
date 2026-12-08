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

// ===== 다크모드 =====
const darkToggle = document.querySelector('.dark-toggle');

// 토글 버튼을 누르면 body에 dark 클래스를 넣었다 뺐다 한다
function toggleDarkMode() {
  document.body.classList.toggle('dark');

  // 현재 모드에 맞게 버튼 아이콘과 설명을 바꾼다
  if (document.body.classList.contains('dark')) {
    darkToggle.textContent = '☀️';
    darkToggle.setAttribute('aria-label', '라이트모드 전환');
  } else {
    darkToggle.textContent = '🌙';
    darkToggle.setAttribute('aria-label', '다크모드 전환');
  }
}

darkToggle.addEventListener('click', toggleDarkMode);
