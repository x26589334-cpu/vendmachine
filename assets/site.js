(function(){
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  if(burgerBtn && mobileNav){
    burgerBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      burgerBtn.classList.toggle('active', isOpen);
      burgerBtn.setAttribute('aria-expanded', isOpen);
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        burgerBtn.classList.remove('active');
        burgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();

document.querySelectorAll('.faq-q').forEach(q => {
  if(!q.parentElement.classList.contains('faq-item')) return;
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
});

function submitApplyForm(){
  const nameEl = document.getElementById('fName');
  const phoneEl = document.getElementById('fPhone');
  if(!nameEl || !phoneEl) return;
  const name = nameEl.value.trim();
  const phone = phoneEl.value.trim();
  if(!name || !phone){
    alert('업체명(또는 성함)과 연락처를 입력해주세요.');
    return;
  }
  const addressEl = document.getElementById('fAddress');
  const placeEl = document.getElementById('fPlace');
  const bizNumEl = document.getElementById('fBizNum');
  const messageEl = document.getElementById('fMessage');
  const address = addressEl ? addressEl.value.trim() : '';
  const place = placeEl ? placeEl.value : '';
  const bizNum = bizNumEl ? bizNumEl.value.trim() : '';
  const message = messageEl ? messageEl.value.trim() : '';
  const summary =
    '[LK 엘케이 자판기 설치 문의]\n' +
    '업체명/성함: ' + name + '\n' +
    '연락처: ' + phone + '\n' +
    '설치 주소: ' + address + '\n' +
    '설치 장소 유형: ' + place + '\n' +
    '사업자번호: ' + bizNum + '\n' +
    '남기신 말씀: ' + (message || '(없음)');

  fetch('https://script.google.com/macros/s/AKfycbznAb0ZOODlNp-ckR5fvkqtVQijwuJ9Gl0G4KxDrfp-K7zM4fcfMMp5qDhAbwNkvYQG/exec', {
    method: 'POST', mode: 'no-cors',
    body: (function(o){var p=new URLSearchParams();p.set('sheet','인수사이트');p.set('사이트','LK 엘케이');p.set('_form','상담신청');p.set('이름',o.name||'');p.set('연락처',o.phone||'');p.set('지역',o.grade||'');p.set('설치장소',o.subject||'');p.set('내용',o.message||'');p.set('신청페이지',location.href);return p;})({ site: 'LK 엘케이', name: name, phone: phone, grade: address, subject: place, message: '[사업자번호: ' + bizNum + '] ' + (message || '(없음)') })
  }).catch(function(err){ console.error('구글시트 전송 실패:', err); });

  window.open('https://open.kakao.com/o/sZv14RLi', '_blank', 'noopener');

  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(summary).then(function(){
      alert('문의 내용이 복사되었습니다.\n곧 열리는(또는 열린) 카카오톡 채팅창에 붙여넣기(꾹 눌러서 붙여넣기) 해주세요!');
    }).catch(function(){
      alert('아래 오픈채팅에서 다음 내용으로 문의해주세요:\n\n' + summary);
    });
  } else {
    alert('아래 오픈채팅에서 다음 내용으로 문의해주세요:\n\n' + summary);
  }
}

// 방문알림(텔레그램) — 방문·전화버튼·폼 신호를 우리 방문알림 방으로. 스크립트 본문은 Worker 가 내려줌. 설명: 사이트관리/도구/방문알림/README.md
(function(){try{if(navigator.webdriver)return;var s=document.createElement('script');s.async=true;s.src='https://visit-alim.nado-sites.workers.dev/v.js';document.head.appendChild(s);}catch(e){}})();
