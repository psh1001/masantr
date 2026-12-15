const departure = new URLSearchParams(location.search).get('origin') === 'south' ? 'south' : 'north';
const place = departure === 'south' ? '해운동 마산남부시외버스터미널' : '합성동 마산시외버스터미널';
const here = new URLSearchParams(location.search);
const context = new URLSearchParams({origin:departure});
for (const key of ['view','value']) if (here.has(key)) context.set(key,here.get(key));
const title = document.querySelector('.current-terminal');
if (title) title.textContent = place;
const pageName = location.pathname.split('/').pop();
const previous = here.get('previous');
const sectionByPage = {'discounts.html':'refund','carriers.html':'lost','shop-location.html':'facilities'};
const guideSection = document.querySelector('details[id="'+location.hash.slice(1).replace(/[^a-z]/g,'')+'"]');
if (guideSection) {
  guideSection.open = true;
  guideSection.scrollIntoView();
}
for (const link of document.querySelectorAll('.return-link')) {
  link.href = 'terminal.html?' + context + '#' + (link.dataset.section || 'timetable');
  if (pageName==='shop-location.html' && previous==='guide') {
    link.href = 'guide.html?'+context+'#facilities';
    link.textContent = '← 이용 안내';
  }
  if (pageName==='leasing.html' && previous==='shop-location') {
    const args = new URLSearchParams(context);
    if (here.get('via')==='guide') args.set('previous','guide');
    if (here.has('category')) args.set('category',here.get('category'));
    link.href = 'shop-location.html?'+args;
    link.textContent = departure==='north' ? '← 매장·시설 안내' : '← 매장 안내';
  }
}
for (const block of document.querySelectorAll('[data-origin]')) block.hidden = block.dataset.origin !== departure;
for (const link of document.querySelectorAll('[data-local]')) {
  const args = new URLSearchParams(context);
  if (pageName==='guide.html') args.set('previous','guide');
  link.href = link.dataset.local + '.html?' + args;
  if (departure==='north' && link.dataset.local==='shop-location') link.textContent = '매장·시설 안내 →';
  if (link.dataset.local==='guide') link.hash = sectionByPage[pageName] || '';
}
for (const link of document.querySelectorAll('a[target="_blank"]')) link.title = '외부 사이트에서 새 창으로 열기';

const get = id => document.getElementById(id);
if (get('carrier-message') && here.has('carrier')) {
  const company = here.get('carrier');
  const normalizeCompany = text=>text.replace(/\(주\)|주식회사|\s/g,'');
  const query = normalizeCompany(company === '동일고속' ? '동일익스프레스' : company);
  const rows = [...document.querySelectorAll('section:not([hidden]) table tr')].slice(1);
  const same = rows.filter(row=>normalizeCompany(row.cells[0].textContent)===query);
  const candidates = same.length ? same : rows.filter(row=>{
    const full = normalizeCompany(row.cells[0].textContent);
    const short = ['KW경북','코리아경북','경북고속'].includes(query) ? '경북' : query;
    return short.length>=2 && full.includes(short);
  });
  const message = get('carrier-message');
  message.textContent = company+' · '+(same.length ? '아래에 해당 회사를 표시했습니다.' :
    candidates.length ? '이름이 비슷한 회사입니다. 전화하기 전 승차권의 회사명을 확인하세요.' :
    '이 터미널에 등록된 연락처가 없습니다.');
  for (const row of candidates) row.classList.add('carrier-match');
  if (candidates.length) {
    const body = candidates[0].parentElement;
    const first = [...body.rows].find(row=>row.querySelector('td'));
    if (first) for (const row of candidates) body.insertBefore(row,first);
  }
  if (here.has('route')) {
    const args = new URLSearchParams(here);
    args.delete('carrier');
    const back = document.querySelector('[data-local="guide"]');
    back.href = 'timetable.html?'+args+'#times';
    back.textContent = '← 시간표로 돌아가기';
  }
}
function filters(container, labels, select, initial=0) {
  labels.forEach((label,i)=>{
    const b = document.createElement('button');
    b.textContent = label;
    b.onclick = () => {
      for (const child of container.children) child.setAttribute('aria-pressed',String(child===b));
      select(i);
    };
    container.append(b);
  });
  (container.children[initial] || container.firstElementChild)?.click();
}
if (get('categories') && departure==='north') {
  document.title = '매장·시설 안내 | '+place;
  document.querySelector('h1').textContent = '매장·시설 안내';
  document.querySelector('.store-table').hidden = get('other-names').hidden = true;
  const directory = get('shop-groups');
  directory.hidden = get('shop-search').hidden = false;
  const search = get('shop-query');
  const labels = ['전체',...Object.keys(stores.north)];
  const normalize = text=>text.toLowerCase().replace(/\s/g,'');
  let category = 0;
  let selected = here.get('shop');
  function renderDirectory() {
    const query = normalize(search.value);
    directory.replaceChildren();
    let count = 0, example = false;
    for (const group of category ? [labels[category]] : labels.slice(1)) {
      const list = document.createElement('ul');
      for (const name of stores.north[group]) {
        const [position,phone,sample] = shopInfo.north[name];
        if (!normalize([name,group,position].join(' ')).includes(query)) continue;
        const item = document.createElement('li');
        const label = document.createElement('strong');
        const website = northWebsites.get(name);
        if (website) {
          const link = document.createElement('a');
          link.href = website;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.title = name+' 공식 홈페이지 (새 창)';
          link.setAttribute('aria-label',link.title);
          link.textContent = name;
          label.append(link);
        } else label.textContent = name;
        item.append(label);
        const where = document.createElement('span');
        where.textContent = position ? position+(sample?' (예시)':'') : '위치 확인 중';
        if (position && sample) example = true;
        item.append(where);
        if (phone) {
          const call = document.createElement('a');
          call.href = 'tel:'+phone.replace(/\D/g,'');
          call.textContent = phone;
          item.append(call);
        }
        if (name===selected) {
          item.className = 'selected-shop';
          item.tabIndex = -1;
        }
        list.append(item);
        count++;
      }
      if (!list.children.length) continue;
      const heading = document.createElement('h2');
      heading.textContent = group;
      directory.append(heading,list);
    }
    get('shop-count').textContent = count ? count+'곳' : '검색 결과 없음';
    get('shop-note').hidden = !example;
    if (!count) directory.textContent = '다른 검색어나 업종을 선택해 주세요.';
    const match = directory.querySelector('.selected-shop');
    if (match) {
      match.focus({preventScroll:true});
      match.scrollIntoView({block:'center'});
    }
    selected = null;
  }
  filters(get('categories'),labels,index=>{
    category = index;
    const args = new URLSearchParams(context);
    args.set('previous','shop-location');
    if (previous==='guide') args.set('via','guide');
    args.set('category',labels[index]);
    document.querySelector('[data-local="leasing"]').href = 'leasing.html?'+args;
    renderDirectory();
  },labels.indexOf(here.get('category')));
  search.addEventListener('input',renderDirectory);
} else if (get('categories')) {
  const groups = stores[departure];
  const labels = ['전체',...Object.keys(groups)];
  const rows = get('store-rows');
  filters(get('categories'),labels,index=>{
    rows.replaceChildren();
    const args = new URLSearchParams(context);
    args.set('previous','shop-location');
    if (previous==='guide') args.set('via','guide');
    args.set('category',labels[index]);
    document.querySelector('[data-local="leasing"]').href = 'leasing.html?'+args;
    const names = index ? groups[labels[index]] : Object.values(groups).flat();
    const others = [];
    for (const name of names) {
      const [position,phone] = shopInfo[departure][name] || [];
      const cinema = departure==='north' && name==='롯데시네마 마산';
      if (!position && !phone && !cinema) {
        others.push(name);
        continue;
      }
      const row = rows.insertRow();
      row.insertCell().textContent = name;
      row.insertCell().textContent = position || '—';
      const contact = row.insertCell();
      if (phone) {
        const link = document.createElement('a');
        link.textContent = phone;
        link.href = 'tel:'+phone.replace(/-/g,'');
        contact.append(link);
      }
      if (cinema) {
        const link = document.createElement('a');
        link.textContent = '예매하기 ↗';
        link.href = cinemaUrl;
        link.target='_blank';link.rel='noopener';link.title='롯데시네마 마산 새 창으로 열기';
        if (phone) contact.append(document.createElement('br'));
        contact.append(link);
      }
      if (!phone && !cinema) contact.textContent = '—';
    }
    const table = document.querySelector('.store-table');
    table.hidden = !rows.children.length;
    get('shop-note').hidden = !names.some(name=>shopInfo[departure][name]?.[0] && shopInfo[departure][name][2]);
    get('other-names').replaceChildren();
    for (const name of others) {
      const li = document.createElement('li');
      li.textContent = name;
      get('other-names').append(li);
    }
    get('other-names').hidden = !others.length;
    if (!names.length) {
      get('other-names').hidden = false;
      const empty = document.createElement('li');
      empty.textContent = '매장 정보를 준비하고 있습니다.';
      get('other-names').append(empty);
    }
  },labels.indexOf(here.get('category')));
}

const frame = document.querySelector('.gallery-frame');
if (frame) {
  const units = listedSpaces(departure);
  const plan = get('plan');
  let photo = get('photo');
  const inquiry = get('inquiry');
  let slides = [], current = 0;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    const slide = slides[current];
    get('media-error').hidden = true;
    plan.toggleAttribute('hidden', !slide.example);
    photo.hidden = true;
    if (!slide.example) {
      const image = document.createElement('img');
      image.id = 'photo';
      image.alt = slide.alt;
      image.className = slide.plan ? 'drawing' : '';
      image.onerror = () => {
        if (image !== photo || slides[current] !== slide) return;
        image.hidden = true;
        get('media-error').hidden = false;
      };
      photo.replaceWith(image);
      photo = image;
      image.src = slide.src;
    }
    get('slide-name').textContent = slide.label + (slides.length>1 ? ' · '+(current+1)+' / '+slides.length : '');
  }
  function showUnit(index) {
    const unit = units[index];
    const room = unit && !unit.sample ? unit.room : '';
    const subject = [place,'입점 문의',room].filter(Boolean).join(' · ');
    const fields = ['희망 업종', '희망 면적', '입점 예정 시기', '회신 연락처'];
    const body = [subject,'',...fields.map(label=>label+' : ')].join('\r\n');
    inquiry.href = 'mailto:'+leaseEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    get('unit-subject').textContent = room || (departure==='north' ? '합성동' : '해운동')+' 터미널 상가';
    get('space').hidden = !unit;
    get('lease-note').textContent = !unit ? '희망하시는 층과 면적을 알려주시면 입점 가능한 공간을 안내해 드립니다.' :
      unit.sample ? '공간 예시입니다. 사진은 생성 이미지이며 도면·호실·면적은 가상입니다.' : '';
    if (!unit) return;
    get('room').textContent = unit.room;
    get('area').textContent = unit.area+'㎡ (약 '+(unit.area/3.305785).toFixed(1)+'평)';
    slides = (unit.photos || [unit.photo]).filter(Boolean).map((src,i)=>({
      src, label:'공간 사진', alt:unit.room+' 공간 사진 '+(i+1)
    }));
    if (unit.plan) {
      slides.push({src:unit.plan, plan:true, label:'평면도', alt:unit.room+' 평면도'});
    } else if (unit.sample && unit.examplePlan && unit.area===48 && unit.room==='상가동 2층 203호') {
      plan.querySelector('[data-room]').textContent = '203호';
      plan.querySelector('[data-area]').textContent = unit.area+' m²';
      slides.push({example:true,label:'평면도'});
    }
    frame.parentElement.hidden = !slides.length;
    get('prev').hidden = get('next').hidden = slides.length<2;
    frame.tabIndex = slides.length>1 ? 0 : -1;
    frame.setAttribute('aria-label',slides.length>1 ? '사진과 도면, 좌우 방향키로 넘기기' : '입점 공간 자료');
    if (slides.length) showSlide(0);
  }
  if (units.length>1) {
    get('space-list').hidden = false;
    filters(get('space-list'),units.map(u=>u.room),showUnit);
  } else showUnit(0);
  const phone = leasePhone[departure];
  if (phone) {
    get('lease-phone').hidden = false;
    get('lease-phone').textContent = phone;
    get('lease-phone').href = 'tel:'+phone.replace(/-/g,'');
  }
  get('lease-email').textContent = leaseEmail;
  get('copy-email').onclick = async () => {
    try {
      await navigator.clipboard.writeText(leaseEmail);
      get('email-status').textContent = '복사했습니다.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(get('lease-email'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      get('email-status').textContent = '선택된 이메일 주소를 복사해 주세요.';
    }
  };
  function turnPage(step) {
    if (slides.length>1) showSlide(current+step);
  }
  get('prev').onclick = () => turnPage(-1);
  get('next').onclick = () => turnPage(1);
  frame.onkeydown = event => {
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault();
      turnPage(event.key==='ArrowLeft'?-1:1);
    }
  };
  let start;
  frame.addEventListener('touchstart', event => { start = event.touches.length===1 ? event.touches[0] : null; }, {passive:true});
  frame.addEventListener('touchcancel', () => { start = null; });
  frame.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx)>40 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)) turnPage(dx<0?1:-1);
    start = null;
  });
}
