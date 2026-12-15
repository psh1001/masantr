const stores = {north:Object.create(null),south:Object.create(null)};
const highlights = {north:[],south:[]};
const shopInfo = {north:Object.create(null),south:Object.create(null)};
// 합성동 터미널 소재지를 확인한 공식 사이트만 연결합니다.
const northWebsites = new Map([
  ['알라딘중고서점','https://www.aladin.co.kr/usedstore/wstoremain.aspx?offcode=masan'],
  ['나우직업전문학교','https://www.nowit.or.kr/'],
  ['속편한내과','https://www.sok88.com/page/branch_view?group_id=7&idx=30'],
  ['경비원협회교육장','https://www.xn--289ayk374bc7hvla.com/']
]);
const {spaces,contacts} = operations;
const cinemaUrl = contacts.cinema;
const leaseEmail = contacts.email;
const leasePhone = {north:contacts.north,south:contacts.south};
for (const side of ['north','south']) {
  const visible = operations.shops.filter(s=>s.origin===side && s.published);
  for (const shop of visible) {
    const group = stores[side][shop.category] || (stores[side][shop.category]=[]);
    group.push(shop.name);
    shopInfo[side][shop.name] = [shop.position,shop.phone,shop.sample];
  }
  highlights[side] = visible.filter(s=>s.rank>0).sort((a,b)=>a.rank-b.rank).map(s=>s.name);
}
function storeLine(origin) {
  if (origin==='north') {
    const names = highlights.north;
    // 첫 세 곳의 우선 노출을 유지하고 이후 매장은 방문마다 한 칸씩 순환합니다.
    const fixed = names.slice(0,3);
    const rotating = names.slice(3);
    if (rotating.length<2) return names;
    let start = 0;
    try {
      const key = 'masan-shop-offset';
      start = (Number.parseInt(localStorage.getItem(key),10) || 0) % rotating.length;
      localStorage.setItem(key,String((start+1)%rotating.length));
    } catch {
      start = Math.floor(Math.random()*rotating.length);
    }
    return [...fixed,...rotating.slice(start),...rotating.slice(0,start)];
  }
  const names = new Set(Object.values(stores[origin]).flat());
  const priority = highlights[origin].filter(name=>names.delete(name));
  return [...priority,...names];
}

function listedSpaces(origin) {
  const visible = spaces[origin].filter(unit=>unit.published===true);
  const real = visible.filter(unit=>!unit.sample);
  return spaces[origin].some(unit=>!unit.sample) ? real : visible;
}
