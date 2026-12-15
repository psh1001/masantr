// 정적 링크의 기본값을 운영 설정과 동기화합니다.
for (const a of document.querySelectorAll('a[data-contact]')) {
  const key = a.dataset.contact;
  const value = operations.contacts[key];
  if (key==='cinema') {
    a.hidden = !value;
    if (value) a.href = value;
  } else if (key==='operator') a.href = 'mailto:'+value;
  else if (key==='ticket') a.href = value;
  else if (key==='map') a.href = value+encodeURIComponent('마산고속버스터미널 양덕동');
  else {
    a.href = 'tel:'+value.replace(/\D/g,'');
    const label = a.querySelector('span') || a;
    label.textContent = label.textContent.replace(/[0-9-]{8,}/,value);
  }
}
// 공통 화면 설정은 브라우저에만 보관합니다.
(() => {
  const toggle = document.querySelector('.text-size');
  function applySize(large) {
    document.documentElement.classList.toggle('large-type', large);
    toggle.setAttribute('aria-pressed',String(large));
    toggle.textContent = large ? '기본 글씨' : '큰 글씨';
  }
  function restore() {
    try { applySize(localStorage.getItem('terminal-large') === '1'); } catch {}
  }
  restore();
  window.addEventListener('pageshow',restore);
  toggle.onclick = () => {
    const large = !document.documentElement.classList.contains('large-type');
    applySize(large);
    try { localStorage.setItem('terminal-large',large?'1':'0'); } catch {}
  };
  for (const button of document.querySelectorAll('[data-copy]')) {
    const status = document.createElement('small');
    status.setAttribute('role','status');
    button.after(status);
    button.onclick = async () => {
      const field = document.getElementById(button.dataset.copy);
      try {
        await navigator.clipboard.writeText(field.textContent.trim());
        status.textContent = '주소를 복사했습니다.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(field);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = '선택된 주소를 복사해 주세요.';
      }
    };
  }

  const search = document.getElementById('company-search');
  if (search) {
    const table = document.querySelector('section[data-origin]:not([hidden]) table');
    const rows = Array.from(table.rows).slice(1);
    const clean = value => value.replace(/[^가-힣a-z0-9]/gi,'').toLowerCase();
    function filter() {
      const term = clean(search.value);
      let count = 0;
      for (const row of rows) {
        const text = clean(row.textContent);
        const alias = text.includes('코리아와이드경북') ? 'kw경북 코리아경북 경북고속' :
          text.includes('동일익스프레스') ? '동일고속' : '';
        row.hidden = !(text.includes(term) || alias.includes(term));
        if (!row.hidden) count++;
      }
      table.hidden = !count;
      document.getElementById('company-count').textContent = count ? count+'개 연락처' : '검색 결과가 없습니다. 아래 터미널 번호로 문의해 주세요.';
      document.getElementById('carrier-message').hidden = !!term;
    }
    search.addEventListener('input',filter);
    filter();
  }
})();
