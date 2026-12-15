const otherOrigin = north ? 'south' : 'north';
const otherServices = listServices(otherOrigin);
byId('district').textContent = district + ' 출발';
byId('terminal-name').textContent = terminal;
document.title = district + ' ' + terminal + ' | 시간표와 매장';
byId('switch').textContent = (north ? '해운동' : '합성동') + '으로 변경 ↗';
byId('switch').href = 'terminal.html?origin=' + (north ? 'south' : 'north');
byId('address').textContent = address;
const mobileLayout = matchMedia('(max-width:760px)');
function orderTerminalInfo() {
  const first = byId(mobileLayout.matches ? 'location' : 'leasing');
  if (first.previousElementSibling) first.parentElement.prepend(first);
}
orderTerminalInfo();
mobileLayout.addEventListener('change',orderTerminalInfo);
byId('map').href = operations.contacts.map + encodeURIComponent(terminal + (north ? " 합성동" : " 해운동"));
for (const link of document.querySelectorAll('[data-page]')) {
  link.href = link.dataset.page + '.html?origin=' + origin;
}
byId('cinema').hidden = !north || !cinemaUrl;
byId('cinema').href = cinemaUrl;
for (const a of document.querySelectorAll('a[target="_blank"]')) a.title='외부 사이트에서 새 창으로 열기';
const options = byId('options');
function showOptions(items) {
  options.replaceChildren();
  options.hidden = false;
  for (const item of items) options.append(serviceLink(item));
  decorateLinks(options);
  if (!items.length) options.textContent = '일치하는 행선지가 없습니다. 지역을 선택하거나 다른 도착지를 입력해 주세요.';
}
function showAllTimetables() {
  remember('all');
  collapseRegions();
  byId('destination').value = '';
  options.replaceChildren();
  for (const region of new Set(services.map(item => item.region))) {
    const group = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = region;
    group.append(heading);
    for (const item of services.filter(item => item.region === region)) group.append(serviceLink(item));
    options.append(group);
  }
  options.hidden = false;
  decorateLinks(options);
}
byId('all-timetables').onclick = showAllTimetables;
const regions = byId('regions');
function collapseRegions() {
  for (const button of regions.children) button.setAttribute('aria-expanded','false');
}
for (const region of ['경남', ...Object.keys(regionKeys)]) {
  const items = services.filter(item => item.region === region);
  if (!items.length) continue;
  const button = document.createElement('button');
  button.textContent = region;
  button.setAttribute('aria-controls','options');
  button.setAttribute('aria-expanded','false');
  button.onclick = () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    collapseRegions();
    byId('destination').value = '';
    remember(open ? '' : 'region', open ? '' : region);
    if (open) options.hidden = true;
    else {
      button.setAttribute('aria-expanded','true');
      showOptions(items);
    }
  };
  regions.append(button);
}
function normalize(text) {
  return text.normalize('NFC').toLowerCase().replace(/[^가-힣a-z0-9]/g, '');
}

function destinationQuery(value) {
  return normalize(value).replace(/(.+?)(?:버스)?정류[장소]$/, '$1');
}
function aliasStop(item, query) {
  const aliases = item.aliases || [];
  if (item.id.endsWith('busan-2')) {
    if (/^부산동래(역|전철역)?$/.test(query)) return '동래';
    if (aliases.includes(query) || query==='부산종합') return '노포동';
  }
  if (item.id.endsWith('busan-1') && (aliases.includes(query) || query==='부산서부')) return '사상';
  if (item.id==='wonju-gohan' && query==='정선고한') return '고한';
  if (item.id==='milyang' && query==='진영') return '진영공설운동장';
  if (item.id==='namhai' && query==='노량') return '구노량';
  if (item.id==='haiundai' && query==='부산해운대') return '해운대';
}
function searchRoutes(list, query) {
  const exact = [];
  const partial = [];
  for (const item of list) {
    const stops = item.stops || [];
    const terms = [item.name, ...item.name.split(/[·()]/), ...(item.aliases || []), ...stops]
      .map(normalize).filter(Boolean);
    const stop = stops.find(name => normalize(name) === query)
      || stops.find(name => name===aliasStop(item,query))
      || stops.find(name => (query === '거제' + name && item.id === 'tongyung-geoje')
        || (name === 'GS자이' && ['자이아파트','자이a','gs자이아파트'].includes(query)));
    if (stop || terms.includes(query)) exact.push({item, stop});
    else if (terms.some(name => name.includes(query))) {
      const matchingStops = stops.filter(name => normalize(name).includes(query));
      partial.push({item, partial:true, stop: matchingStops.length === 1 ? matchingStops[0] : undefined});
    }
  }
  return exact.length ? exact : partial;
}

function showContact(text) {
  const contact = document.createElement('a');
  contact.href = 'tel:'+operations.contacts.phone.replace(/\D/g,'');
  contact.textContent = '운행 문의 '+operations.contacts.phone;
  const message = document.createElement('p');
  message.textContent = text;
  options.replaceChildren(message, contact);
  options.hidden = false;
  decorateLinks(options);
}

byId('search').onsubmit = event => {
  event.preventDefault();
  if (document.activeElement === input) input.blur();
  runSearch(true);
};
function runSearch(navigate) {
  remember('results', input.value);
  collapseRegions();
  const query = destinationQuery(byId('destination').value);
  if (!query) {
    showAllTimetables();
    return;
  }
  if (/^(마산)?(고속|고속버스|고속터미널|고속버스터미널|고속버스정류장|양덕동)$/.test(query)) {
    const info = document.querySelector('.express').cloneNode(true);
    info.open = true;
    options.replaceChildren(info);
    options.hidden = false;
    return;
  }
  if (query.startsWith('구미')) {
    showContact('구미행은 게시된 시간표에서 운행편을 확인할 수 없습니다. 출발 전에 터미널에 문의해 주세요.');
    return;
  }
  if (/^(해금강|지세포|구조라)/.test(query)) {
    const message = document.createElement('p');
    message.textContent = '해금강·지세포·구조라 방면은 해운동에서 장승포까지 이동한 뒤 시내버스나 택시로 갈아타세요. 고현 종착편은 장승포까지 가지 않습니다.';
    options.replaceChildren(message, serviceLink(routes.south.find(r => r.id === 'tongyung-geoje'), 'south', '장승포'));
    options.hidden = false;
    decorateLinks(options);
    return;
  }
  const matches = searchRoutes(services, query);
  const alternatives = searchRoutes(otherServices, query);
  if (matches.length && matches.every(r=>r.item.suspended) && alternatives.some(r=>!r.item.suspended)) {
    options.replaceChildren(...matches.map(r=>serviceLink(r.item,origin,r.stop)));
    options.hidden = false;
    const label = document.createElement('p');
    label.textContent = (north?'해운동':'합성동')+' 출발편을 확인하세요.';
    options.append(label);
    for (const {item,stop} of alternatives) options.append(serviceLink(item,otherOrigin,stop));
    decorateLinks(options);
    return;
  }
  if (navigate && matches.length === 1 && !matches[0].partial) {
    const {item, stop} = matches[0];
    location.assign(withReturn(routeUrl(origin, item, stop)));
    return;
  }
  const results = matches.length ? matches : alternatives;
  if (!results.length) {
    showContact('일치하는 행선지가 없습니다. 지역을 선택하거나 터미널에 문의해 주세요.');
    return;
  }
  const message = document.createElement('p');
  const otherTerminal = north ? '해운동 마산남부시외버스터미널' : '합성동 마산시외버스터미널';
  message.textContent = matches.length ? '노선을 선택해 주세요.' : otherTerminal + ' 시간표를 확인하세요.';
  options.replaceChildren(message);
  for (const {item, stop} of results) {
    options.append(serviceLink(item, matches.length ? origin : otherOrigin, stop));
  }
  options.hidden = false;
  decorateLinks(options);
};
if (!listedSpaces(origin).length) byId('lease-action').textContent = '입점 문의하기 →';
const rail = byId('brand-list');
if (north) {
  const directory = byId('shop-location');
  directory.textContent = '매장·시설 안내 →';
  const navLink = document.querySelector('nav a[href="#shops"]');
  navLink.dataset.page = 'shop-location';
  navLink.href = directory.href;
  navLink.textContent = '매장·시설';
  const heading = document.createElement('div');
  heading.className = 'shop-heading';
  const title = document.createElement('h2');
  title.textContent = highlights.north.length ? '추천 매장' : '터미널 매장';
  heading.append(title,byId('motion'),directory);
  byId('shops').querySelector('.store-actions').hidden = true;
  byId('shops').prepend(heading);
}
for (const name of storeLine(origin)) {
  const li = document.createElement('li');
  if (!north && rail.children.length%3===0) li.classList.add('serif-name');
  if (highlights[origin].includes(name)) li.classList.add('featured');
  if (north) {
    const link = document.createElement('a');
    link.href = 'shop-location.html?' + new URLSearchParams({origin,shop:name});
    link.className = 'shop-link';
    link.textContent = name;
    const [position,,sample] = shopInfo.north[name];
    if (position && !sample) {
      const locationLabel = document.createElement('small');
      locationLabel.textContent = position;
      link.append(locationLabel);
    }
    li.append(link);
  } else li.textContent = name;
  rail.append(li);
}
function railState() {
  byId('prev-brand').disabled = rail.scrollLeft < 2;
  byId('next-brand').disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
}
for (const [id,direction] of [['prev-brand',-1],['next-brand',1]]) {
  byId(id).onclick = () => {
    const left = direction*rail.clientWidth*0.8;
    if (!rail.scrollBy || matchMedia('(prefers-reduced-motion: reduce)').matches) rail.scrollLeft += left;
    else rail.scrollBy({left,behavior:'smooth'});
  };
}
rail.addEventListener('scroll',railState);
if (window.ResizeObserver) new ResizeObserver(railState).observe(rail);
else window.addEventListener('resize',railState);
railState();

if (!rail.children.length) byId('shops').querySelector('.rail').hidden = true;
else if (north && window.ResizeObserver) startStoreTicker();

function startStoreTicker() {
  const motion = byId('motion');
  byId('prev-brand').hidden = byId('next-brand').hidden = true;
  rail.classList.add('ticker');
  rail.setAttribute('aria-label','합성동 매장');

  const originals = [...rail.children];
  for (const item of originals) {
    const copy = item.cloneNode(true);
    copy.setAttribute('aria-hidden','true');
    copy.querySelector('a').tabIndex = -1;
    rail.append(copy);
  }

  let loopWidth;
  const measure = () => {
    loopWidth = originals.reduce((sum,node)=>sum+node.getBoundingClientRect().width,0);
    motion.hidden = loopWidth <= rail.clientWidth;
    for (let i=0;i<originals.length;i++) rail.children[originals.length+i].hidden = motion.hidden;
  };
  measure();
  const sizeObserver = new ResizeObserver(measure);
  sizeObserver.observe(rail);
  // 글씨 크기나 글꼴이 바뀌면 매장명 너비도 달라집니다.
  for (const item of originals) sizeObserver.observe(item);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let hovering = false;
  let touching = false;
  let resumeAfter = 0;
  let lastTime = 0;
  let remainder = 0;
  function updateButton() {
    motion.textContent = paused ? '재생' : '일시정지';
    motion.setAttribute('aria-label', '매장 슬라이드 ' + motion.textContent);
  }

  updateButton();
  motion.onclick = () => { paused = !paused; updateButton(); };
  preference.onchange = () => { paused = preference.matches; updateButton(); };
  rail.onpointerenter = event => { hovering = event.pointerType === 'mouse'; };
  rail.onpointerleave = () => { hovering = false; };
  rail.ontouchstart = () => { touching = true; };
  rail.ontouchend = rail.ontouchcancel = () => {
    touching = false;
    resumeAfter = performance.now() + 1800;
  };
  const focusSelector = window.CSS?.supports?.('selector(:focus-visible)') ? ':focus-visible' : ':focus';
  function advance(time) {
    const elapsed = Math.min(time - lastTime, 50);
    lastTime = time;
    if (!motion.hidden && !paused && !hovering && !touching && !rail.matches(focusSelector) && !rail.querySelector(focusSelector) && time > resumeAfter && loopWidth > 0) {
      remainder += elapsed * 0.038;
      const pixels = Math.floor(remainder);
      if (pixels) {
        rail.scrollLeft = (rail.scrollLeft + pixels) % loopWidth;
        remainder -= pixels;
      }
    }
    requestAnimationFrame(advance);
  }
  requestAnimationFrame(advance);
}

function activeNotices(side, now) {
  const today = new Date(now+9*3600000).toISOString().slice(0,10);
  return operations.notices.filter(n=>n.published && (n.origin===side || n.origin==='both') &&
    (!n.start || n.start<=today) && (!n.end || today<=n.end));
}
let renderedNotices = '';
function refreshNotices() {
  const notices = activeNotices(origin,Date.now());
  const key = JSON.stringify(notices);
  if (key===renderedNotices) return;
  renderedNotices = key;
  for (const old of document.querySelectorAll('[data-announcement]')) old.remove();
  for (const item of notices) {
    const notice = document.createElement('p');
    notice.dataset.announcement = '';
    notice.className = 'change-note';
    const heading = document.createElement('strong');
    const text = (item.label || '')+' '+item.text;
    const stopped = /운행\s*(중지|중단|정지)|운휴|결행/.test(text) && !/해제|운행\s*재개/.test(text);
    const changed = /(?:시간|시각|시간표|운행|일정)\s*변경|\d:\d\d\s*→/.test(text);
    const kind = stopped ? 'stop' : changed ? 'change' : 'general';
    notice.dataset.kind = kind;
    heading.textContent = item.label || {stop:'운행 중지',change:'시각 변경',general:'운행 안내'}[kind];
    let message = item.text;
    if (!item.label && stopped) message = message.replace(/\s*운행\s*중지(?=\s*(·|$))/,'');
    if (!item.label && changed && !stopped) message = message.replace(/\s*출발 시각 변경\s*·/,'');
    notice.append(heading,' ',message.trim() || item.text);
    byId('search').before(notice);
  }
}
refreshNotices();
window.addEventListener('pageshow',refreshNotices);
document.addEventListener('visibilitychange',refreshNotices);
setInterval(refreshNotices,30000);

const input = byId('destination');
input.autocomplete = 'off';
const hints = document.createElement('div');
hints.id = 'hints';
hints.hidden = true;
hints.setAttribute('aria-label', '추천 행선지');
input.setAttribute('aria-controls', hints.id);
input.closest('form').after(hints);
function closeHints() {
  hints.hidden = true;
  hints.replaceChildren();
}
input.form.addEventListener('submit', closeHints);
input.addEventListener('input', () => {
  closeHints();
  collapseRegions();
  options.hidden = true;
  remember('typing', input.value);
  const query = destinationQuery(input.value);
  if (!query) return;
  const suggestions = new Map();
  function suggest(label, name, departure, key) {
    const text = normalize(label);
    const rank = text === query ? 0 : text.startsWith(query) ? 1 : 2;
    const value = {label, name, departure, rank};
    const prior = suggestions.get(key);
    if (!prior || prior.rank > rank) suggestions.set(key,value);
  }
  for (const list of [services,otherServices]) {
    for (const item of list) {
      const elsewhere = list === otherServices;
      const label = elsewhere ? (north ? '해운동' : '합성동') : district;
      const stops = (item.stops || []).filter(s=>normalize(s).includes(query));
      const exact = searchRoutes([item],query)[0]?.stop;
      if (exact && !stops.includes(exact)) stops.unshift(exact);
      const matches = [item.name,...(item.aliases || [])].filter(s=>normalize(s).includes(query));
      if (!matches.length && !stops.length) continue;
      const key = item.id;
      const suffix = label+' 출발'+(item.suspended?' · 운행 중지':'');
      const add = (title,stop,id) => {
        const link = serviceLink(item,elsewhere ? otherOrigin : origin,stop);
        suggest(title,link,suffix,id);
      };
      const wholeRoute = !exact && (item.aliases || []).some(alias=>normalize(alias)===query);
      if (matches.length && (wholeRoute || !stops.length || (item.name.includes('부산') && query.startsWith('부산')))) {
        add(exact && /busan-2$/.test(key) ? '부산 '+exact : item.name,exact,key);
        continue;
      }
      for (const stop of stops) {
        const multiple = stops.length > 1;
        const title = !multiple && item.name.includes(stop) ? item.name : stop+' · '+item.name;
        add(title,stop,key+':'+normalize(stop));
      }
    }
  }
  for (const word of ['구미','해금강','지세포','구조라','마산고속버스터미널']) {
    if (word.includes(query)) suggest(word,word,'이용 안내',word);
  }
  const choices = [...suggestions.values()].sort((a,b)=>
    Number(a.departure.includes('운행 중지'))-Number(b.departure.includes('운행 중지')) || a.rank-b.rank);
  for (const {label,name,departure} of choices.slice(0,6)) {
    if (typeof name !== 'string') {
      name.textContent = label;
      const small = document.createElement('small');
      small.textContent = departure;
      name.append(small);
      hints.append(name);
      continue;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label+' · '+departure;
    button.onclick = () => {
      input.value = name;
      if (input.form.requestSubmit) input.form.requestSubmit();
      else input.form.querySelector('button').click();
    };
    hints.append(button);
  }
  hints.hidden = !hints.childElementCount;
  decorateLinks(hints);

});
document.addEventListener('click', e => {
  if (e.target !== input && !hints.contains(e.target)) closeHints();
});
document.addEventListener('keydown', e => {
  if (hints.hidden || !(e.target === input || hints.contains(e.target))) return;
  if (e.isComposing || e.keyCode === 229) return;
  const current = e.target;
  if (e.key === 'Escape') { closeHints(); input.focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const next = e.key === 'ArrowDown'
      ? (current === input ? hints.firstChild : current.nextSibling)
      : (current === input ? hints.lastChild : current.previousSibling);
    (next || input).focus();
  }
});

function withReturn(href) {
  const url = new URL(href,location.href);
  const state = history.state || {};
  url.searchParams.set('from',origin);
  for (const key of ['view','value']) {
    if (state[key]) url.searchParams.set(key,state[key]);
    else url.searchParams.delete(key);
  }
  return url.href;
}
function decorateLinks(root) {
  for (const a of root.querySelectorAll('a[href*="timetable.html"]')) a.href = withReturn(a.href);
}
function remember(view,value='') {
  history.replaceState({view,value},'');
  const target = new URL('terminal.html',location.href);
  target.searchParams.set('origin',otherOrigin);
  if (value && view !== 'region') {
    target.searchParams.set('view','results');
    target.searchParams.set('value',value);
  }
  byId('switch').href = target.href;
  for (const a of document.querySelectorAll('[data-page],.shop-link')) a.href = withReturn(a.href);
}
const initial = new URLSearchParams(location.search);
const requestedRoute = initial.get('route');
if (requestedRoute) {
  const url = new URL('timetable.html',location.href);
  url.search = location.search;
  location.replace(url.href);
} else {
  const {view,value=''} = history.state || Object.fromEntries(initial);
  if (view==='all') showAllTimetables();
  else if (view==='region') [...regions.children].find(b=>b.textContent===value)?.click();
  else if (value && ['typing','results'].includes(view)) {
    input.value = value;
    if (view==='typing') {
      input.dispatchEvent(new Event('input'));
    } else runSearch(false);
  }
}
window.addEventListener('pageshow',e=>{
  if (e.persisted && history.state?.view!=='typing') closeHints();
  if (e.persisted && history.state?.view==='results') {
    input.value = history.state.value;
    runSearch(false);
  }
});
