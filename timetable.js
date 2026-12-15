function formatRouteNotes(header, rows) {
  const column = header.cells.length - 1;
  if (!header.cells[column].textContent.replace(/\s/g, '').includes('주요관광지')) return;
  const dataRows = rows.filter(row => row.cells.length === column + 1);
  let hasNotes = false;
  for (const row of dataRows) {
    const cell = row.cells[column];
    for (const br of cell.querySelectorAll('br')) br.replaceWith(' ');
    const raw = Array.from(cell.childNodes, node => node.textContent).join(' ').replace(/\s+/g, ' ').trim();
    cell.replaceChildren();
    const numbered = /[12]\s*\)/.test(raw);
    const parts = numbered ? Array.from(raw.matchAll(/([12])\s*\)\s*([\s\S]*?)(?=[12]\s*\)|$)/g)) : [];
    for (const [,number,text] of parts) {
      const value = text.trim();
      if (!value || /^2$/.test(value)) continue;
      const line = document.createElement('div');
      const label = document.createElement('strong');
      label.textContent = number === '1' ? '주요 관광지' : '환승 방면';
      line.append(label, ' · ' + value);
      cell.append(line);
    }
    if (!numbered) cell.textContent = raw;
    if (cell.textContent) hasNotes = true;
    else { cell.classList.add('empty-note'); cell.textContent = '—'; }
  }
  if (hasNotes) header.cells[column].textContent = '도착지 참고 정보';
  else {
    header.deleteCell(column);
    for (const row of dataRows) row.deleteCell(column);
    for (const row of rows) {
      if (row.cells.length === 1 && row.cells[0].colSpan === column + 1) row.cells[0].colSpan = column;
    }
  }
}
function showStoppingTimes(item, stop, cell) {
  const markedStop = {
    'bugok-changnyeong': '영산',
    'nambunong-haman': '군북',
    'nambunong-chirwon': '대산'
  }[item.id];
  const all = [...cell.querySelectorAll('time')];
  let times;
  if (stop === markedStop || (item.id === 'haman-haman' && ['가야주공','함안중고교'].includes(stop))) {
    times = all.filter(t=>t.dataset.via===stop);
  } else if (item.id==='tongyung-geoje' && ['옥포','장승포'].includes(stop)) {
    times = all.filter(t=>!t.dataset.end);
  }
  if (times?.length) {
    cell.replaceChildren(...times.flatMap(t=>[t,' ']));
    byId('service-notice').textContent = stop + '에 정차하는 출발편만 표시합니다. 이용 날짜의 운행 여부는 터미널에서 확인해 주세요.';
  }
}
function linkCarriers(cell) {
  const blocks = [...cell.querySelectorAll('p')];
  const companies = (blocks.length ? blocks : [cell]).flatMap(el=>el.textContent.split('/'))
    .map(name=>name.trim()).filter(Boolean);
  cell.replaceChildren();
  for (const name of companies) {
    const link = document.createElement('a');
    const args = new URLSearchParams(location.search);
    args.set('origin',origin);
    args.set('carrier',name);
    link.href = 'carriers.html?' + args;
    link.textContent = name;
    link.className = 'carrier-link';
    link.setAttribute('aria-label',name+' 연락처 확인');
    cell.append(link);
  }
}
function fareGrade(label) {
  const grade = label.includes('프리') ? '프리미엄' : label.includes('우등') ? '우등' : '';
  return (label.includes('심야') ? '심야' : '') + grade;
}

function matchesFare(item, destination, text) {
  if (['gimhailban','nongbustime1','nongbustime2','nambunong-haman','nambunong-chirwon'].includes(item.id)) return true;
  if (!destination || item.id==='nambuhaman') return false;
  const label = text.replace(/\s/g,'');
  if (item.serviceGrades && !item.serviceGrades.includes(fareGrade(label))) return false;
  const name = ({동래역:'동래',동래전철역:'동래',노포동:'부산종합터미널',사북:'고한',부산서부터미널:'사상',대전복합:'대전'})[destination] || destination;
  if (item.id==='haman-haman' && name==='함안') return label==='함안';
  if (item.id==='geungbooktime-1' && label==='대구우등') return true;
  const parts = label.replace(/심야|우등|프리미엄|프리/g,'').split(/[()/,，]/);
  return parts.includes(name) || parts.includes('부산'+name);
}

function adultFareLines(item, destination, rows) {
  if (item.id==='nambuhaman' || !rows.length) return '매표창구 문의';
  const lines = rows.map(row=>{
    const label = row.cells[0].textContent.replace(/\s/g,'');
    const price = row.cells[1].textContent.trim();
    const hours = label.match(/\d\d:\d\d/g);
    const type = (fareGrade(label) || (rows.length>1 ? '일반' : '')) + (hours ? ' '+hours.join('·') : '');
    return (type ? type+' ' : '')+price+(item.id==='nongbustime1'?'부터':'');
  });
  if (item.id==='hapcheon-uiryeong') {
    const extra = {월촌:'5,200원',정암:'5,600원',의령:'6,100원'}[destination];
    if (extra) lines.push('08:10 출발 '+extra);
  }
  return lines.join('\n');
}

// 원본 시간표의 밑줄은 노선에 따라 등급 또는 경유지를 나타냅니다.
function arrangeDepartures(cell,id) {
  if (id==='gimhailban') return; // 배차 간격으로 안내하는 시내버스
  const times=[...cell.querySelectorAll('time')];
  if (!times.length) return;
  const paragraphs=[...cell.querySelectorAll('p')];
  const notes=paragraphs.filter(p=>!p.querySelector('time') && !p.textContent.includes('밑줄'));
  const premiumMark=cell.textContent.includes('밑줄 표시 편은 우등');
  const allPremium=/(모든 시간대|전노선) 우등버스/.test(cell.textContent);
  // 시각 뒤 괄호 속 등급·경유 조건은 원본의 색상 태그와 관계없이 읽습니다.
  const tags=new Map();
  for (const p of paragraphs) {
    const parts=p.textContent.split(/\d\d:\d\d/);
    p.querySelectorAll('time').forEach((t,i)=>{
      const tag=parts[i+1]?.match(/^\s*\(([^)]+)\)/)?.[1];
      if (tag) tags.set(t,tag);
    });
  }
  const grid=document.createElement('div');
  grid.className='departure-grid';
  const slots=times.map(node=>{
    const flags=[];
    const {via,end,days,next}=node.dataset;
    const marked=node.closest('u');
    const tag=tags.get(node);
    if (next) flags.push('익일');
    if (tag && !via) flags.push(tag.replace('심야프리','심야 프리미엄').replace('심야우등','심야 우등'));
    if (allPremium || (marked && premiumMark)) {
      const conditional=id==='busan-1' && ['12:24','15:49','19:18','21:30'].includes(node.textContent);
      flags.push(conditional?'금~일·공휴일 일반, 그 외 우등':'우등');
    }
    if (via) flags.push(via+(id==='bugok-changnyeong'?' 경유':' 방면'));
    if (end) flags.push(end+' 종착');
    if (marked && id==='jeonju-direct') flags.push('진주 경유');
    if (id==='hapcheon-uiryeong') {
      if (node.textContent==='08:10') flags.push('함안·군북 경유','별도 요금');
      else if (marked) flags.push('함안 경유');
    }
    if (days) flags.push(({ '06H':'토·일·공휴일','01456':'목~월' })[days] ||
      [...days].map(d=>d==='H'?'공휴일':'일월화수목금토'[d]).join('·')+'요일');
    const slot=document.createElement('div');
    slot.className='departure-slot';
    slot.append(node);
    if (flags.length) {
      const label=document.createElement('span');
      label.textContent=flags.join(' · ');
      node.dataset.condition=label.textContent;
      slot.append(label);
    }
    return {slot,key:(next?'1':'0')+node.textContent};
  });
  slots.sort((a,b)=>a.key.localeCompare(b.key));
  grid.append(...slots.map(entry=>entry.slot));
  cell.replaceChildren(grid);
  for (const p of notes) {
    p.textContent=p.textContent.trim();
    if (p.textContent) cell.append(p);
  }
}

function renderFullTimes(markup,item) {
  const container = byId('full-times');
  container.innerHTML = markup;
  const [head,...rows] = container.querySelector('table').rows;
  const local = head.cells.length === 5;
  const labels = local ? ['출발','일반 요금','출발지','경유지','도착지']
    : ['도착지','경유지','소요시간','출발시간','운행 회사','관광·환승 안내'];
  if (!local) {
    container.querySelector('table').classList.add('departure-table');
    arrangeDepartures(rows[0].cells[3],item.id);
  }
  for (const row of rows) {
    if (row.cells.length !== labels.length) continue;
    row.className = local ? 'full-local' : 'full-route';
    for (const cell of row.cells) {
      cell.dataset.label = labels[cell.cellIndex];
      if (!cell.textContent.trim()) cell.classList.add('empty-note');
    }
  }
}

function openService(item, stop) {
  document.title = district + ' → ' + item.name + ' | 버스 시간표';
  const result = byId('result');
  const notice = byId('service-notice');
  const alternatives = byId('alternatives');
  byId('result-origin').textContent = district + ' 출발 · 노선별 시간표';
  byId('result-title').textContent = item.name;
  result.hidden = false;
  const [times, fares] = scheduleTables[item.id];
  if (item.suspended) {
    byId('result-title').textContent += ' · 운행 중지';
    notice.textContent = '터미널 공지에 따라 운행이 중지된 노선입니다.';
    byId('times').hidden = true;
    byId('ticket').hidden = true;
    result.querySelector('details').hidden = true;
    alternatives.hidden = false;
    if (item.id === 'nambuulsan') {
      const link = serviceLink(routes.north.find(r => r.id === 'ulsan'), 'north');
      link.textContent = '합성동 출발 울산행 시간표 보기 →';
      alternatives.append(link);
    } else {
      const link = document.createElement('a');
      link.href = 'tel:'+operations.contacts.phone.replace(/\D/g,'');
      link.textContent = '대체 노선 문의 '+operations.contacts.phone;
      alternatives.append(link);
    }
    return;
  }
  byId('times').innerHTML = times;
  // Keep the complete table before applying stop and display filters.
  const fullSchedule = byId('full-schedule');
  fullSchedule.hidden = false;
  fullSchedule.ontoggle = () => {
    if (fullSchedule.open && !byId('full-times').firstElementChild) {
      renderFullTimes(times,item);
    }
  };
  byId('fares').innerHTML = fares;
  const destination = stop || item.endpoint;
  const fareTable = byId('fares').querySelector('table');
  fareTable.classList.add('mobile-fares');
  for (const row of fareTable.rows) {
    if (row.cells[1]?.textContent.includes('원')) {
      row.classList.add('fare-line');
      const labels = ['도착지','일반','중고생','초등생',row.cells.length===6?'유공자 30%':'유공자','유공자 70%'];
      for (const cell of row.cells) cell.dataset.label = labels[cell.cellIndex];
    } else row.classList.add('fare-heading');
    if (row.cells[1]?.textContent.includes('원') && matchesFare(item, destination, row.cells[0].textContent)) {
      row.classList.add('selected-fare');
    }
  }
  if (item.key === 'nambuhaman') {
    notice.textContent = '진동 경유 함안행은 게시된 요금표마다 금액이 다릅니다. 운임은 매표창구 또는 '+operations.contacts.phone+'에서 확인해 주세요.';
    result.querySelector('details').hidden = true;
  }
  if (item.id === 'geungbooktime-2') {
    notice.textContent = '안동행 시간표입니다. 구미행은 게시된 운행편이 없어 터미널에 확인해 주세요.';
    const contact = document.createElement('a');
    contact.href = 'tel:'+operations.contacts.phone.replace(/\D/g,'');
    contact.textContent = '운행 문의 '+operations.contacts.phone;
    alternatives.append(contact);
    alternatives.hidden = false;
  }
  if (item.id === 'geungbooktime-1') {
    notice.textContent = '대구 서부정류장까지 무정차로 운행합니다. 현풍·고령을 경유하는 거창행은 운행 중지 상태입니다.';
  }
  const table = byId('times').querySelector('table');
  const [header, ...rows] = table.rows;
  if (header.cells.length === 5) {
    table.classList.add('local-times');
    for (const row of rows) {
      for (const cell of row.cells) cell.dataset.label = ['출발','일반 요금','출발지','경유지','도착지'][cell.cellIndex];
    }
    const help = document.createElement('a');
    help.href = 'tel:'+operations.contacts.phone.replace(/\D/g,'');
    help.textContent = '운수회사 문의 '+operations.contacts.phone;
    notice.append(' ',help);
  }
  if (header.cells.length === 5 && stop) {
    for (const row of rows) {
      const path = row.cells[3].textContent + '-' + row.cells[4].textContent;
      if (!path.split(/[-.()]/).some(name => name.trim() === stop)) row.remove();
    }
  }
  if (header.cells.length === 6) {
    if (stop) showStoppingTimes(item, stop, rows[0].cells[3]);
    formatRouteNotes(header, rows);
    arrangeDepartures(rows[0].cells[3],item.id);
    table.classList.add('route-table','departure-table');
    const noDuration = rows.every(row => row.cells.length === 1 || !row.cells[2].textContent.trim());
    header.cells[2].hidden = noDuration;
    for (const row of rows) {
      if (row.cells.length !== header.cells.length) continue;
      row.cells[2].hidden = noDuration;
      linkCarriers(row.cells[4]);
      row.classList.add('route-row');
      for (const cell of row.cells) {
        if (!cell.textContent.trim()) {
          cell.classList.add('empty-note');
          cell.textContent = '—';
        }
        cell.dataset.label = header.cells[cell.cellIndex].textContent.replace(/\s+/g, ' ').trim();
      }
    }
  }
  byId('times').scrollLeft = byId('fares').scrollLeft = 0;
  result.querySelector('details').open = false;
  byId('ticket').hidden = ['gimhailban','nongbustime1','nongbustime2','nambunong','nambuhaman'].includes(item.key);
}
const localPreview = location.protocol === 'file:';
if (localPreview) byId('copy-route').textContent = '이 PC용 시간표 주소 복사';
byId('copy-route').onclick = async () => {
  const url = routeUrl(origin, activeRoute, selectedStop);
  const field = byId('share-url');
  field.hidden = true;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    field.value = url;
    field.hidden = false;
    field.focus();
    field.select();
    field.setSelectionRange(0,url.length);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* 주소를 직접 복사할 수 있도록 유지 */ }
    if (!copied) {
      byId('copy-status').textContent = (localPreview ? '이 PC에서만 열립니다. ' : '')+'선택된 주소를 복사해 주세요.';
      return;
    }
    field.hidden = true;
  }
  byId('copy-status').textContent = localPreview ? '이 PC 전용 주소입니다. 다른 기기에서는 열리지 않습니다.' : '시간표 링크를 복사했습니다.';
};
const params = new URLSearchParams(location.search);
const requestedRoute = params.get('route');
const found = services.find(item => item.id === requestedRoute);
const selectedStop = found?.stops?.find(stop => stop === params.get('stop'));
const validOrigin = !params.has('origin') || ['north','south'].includes(params.get('origin'));
const activeRoute = validOrigin && (!params.has('stop') || selectedStop) ? found : null;
const from = ['north','south'].includes(params.get('from')) ? params.get('from') : origin;
const back = new URLSearchParams({origin:from});
for (const key of ['view','value']) if (params.has(key)) back.set(key,params.get(key));
byId('return').href = 'terminal.html?' + back + '#timetable';
if (activeRoute) {
  openService(activeRoute, selectedStop);
} else {
  const missing = byId('missing');
  const choices = document.createElement('div');
  choices.className = 'route-choices';
  missing.hidden = false;
  missing.after(choices);
  const candidates = requestedRoute ? ['north','south'].flatMap(area=>
    routes[area].filter(i=>i.id===requestedRoute || i.group===requestedRoute).map(item=>({item,area}))) : [];
  missing.textContent = !requestedRoute ? '출발 터미널을 선택해 시간표를 찾아보세요.' :
    found && params.has('stop') && !selectedStop ? '정류장을 확인할 수 없습니다. 노선 전체 시간표에서 정차 여부를 확인해 주세요.' :
    candidates.length ? '출발 터미널과 노선을 확인하고 선택해 주세요.' : '해당 노선을 찾지 못했습니다. 터미널을 선택해 다시 검색해 주세요.';
  for (const {item,area} of candidates) {
    const a = serviceLink(item,area,item.stops?.find(stop=>stop===params.get('stop')));
    a.prepend((area==='north'?'합성동':'해운동')+' 출발 · ');
    choices.append(a);
  }
  for (const area of ['north','south']) {
    const a = document.createElement('a');
    a.href = 'terminal.html?origin='+area+'#timetable';
    a.textContent = (area==='north'?'합성동':'해운동')+' 출발 시간표 검색 →';
    choices.append(a);
  }
  if (!requestedRoute && localPreview) {
    const example = serviceLink(routes.north.find(i=>i.id==='busan-1'),'north');
    example.textContent = '예시 보기 · 합성동 → 부산 사상';
    choices.append(example);
  }
}

// 한국 시각 기준. 토·일 외 추가 운행일은 2026년 12월과 2027년 월력요항 기준.
const extraHolidays = new Set(['2026-12-25','2027-01-01','2027-02-08','2027-02-09',
  '2027-03-01','2027-05-03','2027-05-05','2027-05-13','2027-07-19','2027-08-16',
  '2027-09-14','2027-09-15','2027-09-16','2027-10-04','2027-10-11','2027-12-27']);

function tripState(entries, timestamp) {
  const dayMs = 86400000;
  const local = timestamp + 9*3600000;
  const today = Math.floor(local/dayMs);
  const now = Math.floor(local/60000);
  const date = n => new Date(n*dayMs);
  const label = n => (date(n).getUTCMonth()+1)+'월 '+date(n).getUTCDate()+'일';
  const active = (entry,n) => !entry.days || entry.days.includes(String(date(n).getUTCDay())) ||
    (entry.days.includes('H') && extraHolidays.has(date(n).toISOString().slice(0,10)));
  const current = entries.filter(e=>active(e,today));
  const departures=[];
  for (let n=today-1;n<=today+7 && !departures.length;n++) {
    for (const e of entries) {
      const diff = n*1440+e.minute-now;
      if (diff>0 && active(e,n)) {
        departures.push({...e, diff, date:label(n+Number(e.night)), later:n>today});
        if (departures.length===4) break;
      }
    }
  }
  const [upcoming,...following]=departures;
  return {current,upcoming,following};
}
function showTripSummary(item, stop) {
  const table = byId('times').querySelector('table');
  const rural = table.rows[0].cells.length === 5 && !table.classList.contains('route-table');
  const row = table.rows[1];
  const cells = rural ? [...table.rows].slice(1).map(r => r.cells[0]) : [row.cells[3]];
  const destination = stop || item.endpoint;
  const entries = cells.flatMap(cell=>[...cell.querySelectorAll('time')])
    .filter(node=>!node.dataset.end || !['장승포','옥포'].includes(destination)).map(node=>{
    const time = node.textContent;
    const night = node.dataset.next==='1';
    const minute = Number(time.slice(0,2))*60 + Number(time.slice(3)) + (night?1440:0);
    return {time,night,minute,days:node.dataset.days,node};
  }).sort((a,b)=>a.minute-b.minute);
  const id = item.id;
  const summary = document.createElement('section');
  summary.className = 'trip-summary';
  const next = document.createElement('h2');
  const dl = document.createElement('dl');
  const note = document.createElement('small');
  const basis = document.createElement('div');
  basis.className = 'trip-basis';
  basis.textContent = destination ? destination+' 도착 기준' : '편별 도착지 확인';
  const preview=document.createElement('div');
  preview.className='following-trips';
  const caption=document.createElement('strong');
  caption.textContent='이후 출발';
  const jump=document.createElement('a');
  jump.href='#times';
  jump.textContent='출발 시간표 ↓';
  summary.append(basis,next,preview,dl);
  byId('service-notice').before(summary);
  byId('result').append(note);
  note.className='schedule-source';
  function metric(label, value) {
    const block = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    block.append(dt,dd);
    dl.append(block);
    return dd;
  }
  const first = metric('첫차','—');
  const last = metric('막차','—');
  const durations = rural ? [] : [...row.cells[2].textContent.matchAll(/([가-힣0-9]+)?\s*:?\s*(\d{1,2}):(\d\d)/g)];
  const durationStop = ({구노량:'노량',동래역:'동래',동래전철역:'동래',부산종합터미널:'노포동',충무:'통영',
    사북:'고한',사상:'부산',부산서부터미널:'부산',김해터미널:'김해',대구서부정류장:'대구',대전복합:'대전',서울남부터미널:'서울'})[destination] || destination;
  const duration = n => [n>=60 ? Math.floor(n/60)+'시간':'',n%60 ? n%60+'분':''].filter(Boolean).join(' ');
  const selected = durations.filter(m=>id==='incheon-airport' || m[1]===durationStop || m[1]==='부산'+durationStop);
  const displayTime = selected.map(m=>(id==='incheon-airport'?m[1]+' ':'')+duration(Number(m[2])*60+Number(m[3])));
  if (displayTime.length) metric('예상 소요시간',displayTime.join('\n'));
  else dl.classList.add('no-duration');
  const fares = [...byId('fares').querySelectorAll('tr.selected-fare')];
  const price = metric('성인 요금',adultFareLines(item,destination,fares));
  if (price.textContent.includes('\n')) {
    price.classList.add('grades');
    const lines = price.textContent.split('\n');
    price.replaceChildren();
    for (const line of lines) {
      const grade = document.createElement('span');
      grade.textContent = line;
      if (price.childNodes.length) price.append('\n');
      price.append(grade);
    }
  }
  note.textContent = '자료 확인일 '+(routeChecked[id] || scheduleChecked)+' · 한국 시각 기준 예정표입니다. 실제 운행 여부는 예매처에서 확인하세요.';
  if (item.serviceGrades) note.textContent += ' 상단 요금은 게시된 운행 등급 기준입니다.';
  if (!stop && id==='tongyung-geoje') note.textContent += ' 고현 종착편은 위 요약에서 제외했습니다.';
  if (id==='jinju') note.textContent += ' 공휴일 추가편은 2026년 12월~2027년 달력 기준입니다. 임시공휴일은 별도 확인해 주세요.';
  if (id==='hapcheon-uiryeong') note.textContent += ' 08:10 출발편은 별도 요금이 적용됩니다. 아래 출발시간 안내를 확인하세요.';
  let highlighted;
  function update() {
    const {current,upcoming,following} = tripState(entries,Date.now());
    preview.hidden = !following.length || id==='gimhailban';
    if (!preview.hidden) {
      preview.replaceChildren(caption);
      for (const trip of following) {
        const slot=document.createElement('div');
        const time=document.createElement('b');
        time.textContent=trip.time;
        slot.append(time);
        const raw=trip.node.dataset.condition || '';
        const condition=trip.date===upcoming.date ? raw.replace(/^익일( · )?/,'') : raw;
        if (condition) {
          const label=document.createElement('span');
          label.textContent=condition;
          slot.append(label);
        }
        preview.append(slot);
      }
    }
    if (highlighted) highlighted.removeAttribute('data-upcoming');
    highlighted = null;
    first.textContent = current[0]?.time || '—';
    const end = current[current.length-1];
    last.textContent = end ? (end.night?'익일 ':'') + end.time : '—';
    if (!upcoming) {
      next.textContent = '출발 시각은 상세 시간표를 확인하세요.';
      return;
    }
    if (id==='gimhailban' && !upcoming.later) {
      next.textContent = '약 20~30분 간격 운행 · 첫차 '+first.textContent;
      return;
    }
    const title = !current.length ? '오늘 운행 없음 · 다음 첫차' :
      upcoming.later ? '오늘 운행 종료 · 다음 첫차' : '다음 출발 예정';
    const departureInfo = document.createElement('span');
    departureInfo.textContent = upcoming.date+' '+upcoming.time+
      (upcoming.later?'':' · '+duration(upcoming.diff)+'\u00a0후');
    next.replaceChildren(title+' ',departureInfo);
    const condition=upcoming.node.dataset.condition?.replace(/^익일( · )?/,'');
    if (condition) {
      const detail=document.createElement('em');
      detail.textContent=condition;
      next.append(detail);
    }
    highlighted = upcoming.node;
    highlighted.setAttribute('data-upcoming','');
  }
  basis.append(jump);
  update();
  setInterval(update,10000);
  document.addEventListener('visibilitychange',update);
}
if (activeRoute && !activeRoute.suspended) showTripSummary(activeRoute,selectedStop);
else if (activeRoute) byId('service-notice').append(' 자료 확인일 '+(routeChecked[activeRoute.id] || scheduleChecked));
