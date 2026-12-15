const byId = id => document.getElementById(id);
const origin = new URLSearchParams(location.search).get('origin') === 'south' ? 'south' : 'north';
const north = origin === 'north';
const district = north ? '합성동' : '해운동';
const terminal = north ? '마산시외버스터미널' : '마산남부시외버스터미널';
const address = '경남 창원시 ' + (north ? '마산회원구 3·15대로 756' : '마산합포구 월영동서로 10');
const regionKeys = {
  '부산·울산': ['busan','ulsan','nambubusan','nambuulsan','haiundai'],
  '대구·경북': ['geungbooktime','pohang','nambudaigu'],
  '대전·충청': ['daijeon','chungtime'],
  '서울·경기·인천': ['ansan','incheon','bucheon','nambuseoul'],
  '강원': ['wonju'], '전북': ['iksan','jeonju'], '전남': ['goangyang','sooncheon']
};
function listServices(departure) {
  return routes[departure].map(item => {
    const key = item.url.split('/').pop().replace('.htm', '');
    const region = Object.keys(regionKeys).find(name => regionKeys[name].includes(key)) || '경남';
    return {...item, key, region};
  });
}
const services = listServices(origin);

function routeUrl(departure, item, stop) {
  const url = new URL('timetable.html', location.href);
  url.searchParams.set('origin', departure);
  url.searchParams.set('route', item.id);
  if (stop) url.searchParams.set('stop', stop);
  return url.href;
}

function serviceLink(item, departure = origin, stop) {
  const link = document.createElement('a');
  link.href = routeUrl(departure, item, stop);
  link.textContent = item.name;
  if (stop && !item.name.includes(stop)) link.textContent += ' (' + stop + ' 경유)';
  if (item.suspended) {
    link.className = 'suspended';
    link.textContent += ' · 운행 중지';
  }
  return link;
}
