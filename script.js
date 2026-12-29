/* ═══ МОДАЛКИ ═══ */
const MODALS={
 cats:{
  tag:'✦ важно знать',
  title:'почему в котокафе нельзя <span class="serif">со своими котиками</span>',
  lead:'Чтобы гостям и постоянным обитателям было комфортно и безопасно, приходить со своими питомцами нельзя. Вот почему это важно:',
  blocks:[
   ['Стресс и агрессия','Наши кошки привыкли к своей среде и распорядку. Появление новых животных вызывает у них стресс и может спровоцировать агрессию.'],
   ['Риск инфекций','Домашний питомец может быть носителем инфекций или паразитов без видимых симптомов — но опасных для наших кошек.'],
   ['Гигиена','Лишние животные нарушают санитарные нормы и мешают персоналу поддерживать чистоту и порядок.'],
   ['Территория и баланс','У каждого котика своё место, где он чувствует себя защищённо. Новички нарушают этот баланс — и гостям некомфортно.'],
   ['Правила заведения','Нарушение запрета может привести к отказу в посещении.']
  ],
  foot:'Соблюдение правил делает наше общение с котиками ещё приятнее и безопаснее <b>❤</b>'
 },
 certificate:{
  tag:'✦ в подарок',
  title:'подарочный сертификат <span class="serif">на любую сумму</span>',
  lead:'Незабываемое время в компании самых милых существ на планете — идеальный подарок для любителей котиков всех возрастов.',
  blocks:[
   ['Как заказать','Напишите нам в VK или MAX, либо позвоните по телефону — мы подскажем детали и оформим сертификат на любую сумму.'],
   ['Кому подойдёт','Сертификат можно подарить человеку любого возраста: ребёнку, другу, коллеге или близкому.'],
   ['Как использовать','Сертификат действует на разовое посещение котокафе. Запись не нужна — просто приходите в часы работы.']
  ],
  foot:'<div class="modal-actions"><a class="modal-action-btn" href="https://vk.com/thekoshki" target="_blank" rel="noopener">Написать в VK</a><a class="modal-action-btn" href="https://max.ru" target="_blank" rel="noopener">Написать в MAX</a><a class="modal-action-btn" href="tel:+79131768770">Позвонить: +7 (913) 176-87-70</a></div>'
 },
 kids:{
  tag:'✦ для родителей',
  title:'дети только <span class="serif">в сопровождении взрослого</span>',
  lead:'Дорогие родители, мы с трепетом ждём маленьких гостей и очень их любим. Но lately всё чаще поступают просьбы «запарковать» у нас деток, пока вы по делам. НО ЭТО ТАК НЕ РАБОТАЕТ!',
  blocks:[
   ['Мы не детский сад','У нас нет сотрудника, который занимается детьми отдельно, а у администратора полно другой работы. Это огромная ответственность, которую мы физически не можем взять на себя.'],
   ['Безопасность','Верить на слово, что ребёнок поведёт себя спокойно без контроля, нельзя — это небезопасно и для него, и для животных.'],
   ['Правило','Ребята до 14 лет находятся у нас в гостях только со взрослыми.'],
   ['Также запрещено','Бегать, кричать, бросать в котиков игрушки, таскать их насильно на руках, совать пальцы в клетки с грызунами.']
  ],
  foot:'Будем рады встретить вас с детками в гостях! <b>Всегда ваши: котики, мягкие животики и их команда 🐾</b>'
 }
};
const modal=document.getElementById('modal');
let lastFocus=null;
function openModal(key){
  const m=MODALS[key];if(!m)return;
  lastFocus=document.activeElement;
  document.getElementById('modalTag').textContent=m.tag;
  document.getElementById('modalTitle').innerHTML=m.title;
  document.getElementById('modalLead').textContent=m.lead;
  document.getElementById('modalBody').innerHTML=m.blocks.map(b=>`<div class="m-block"><b>${b[0]}</b><p>${b[1]}</p></div>`).join('');
  document.getElementById('modalFoot').innerHTML=m.foot;
  modal.classList.add('show');modal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-card').scrollTop=0;
  document.getElementById('modalX').focus({preventScroll:true});
}
function closeModal(){
  if(!modal.classList.contains('show')) return;
  modal.classList.remove('show');modal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
  if(lastFocus && typeof lastFocus.focus==='function') lastFocus.focus({preventScroll:true});
}
document.querySelectorAll('[data-modal]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openModal(b.dataset.modal)}));
document.getElementById('modalX').onclick=closeModal;
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(modal.classList.contains('show')) { closeModal(); return; }
    if(typeof setMenu==='function') setMenu(false);
  }
  if(e.key==='Tab' && modal.classList.contains('show')){
    const focusable=modal.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
    if(!focusable.length) return;
    const first=focusable[0], last=focusable[focusable.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});

/* ═══ РЕЗИДЕНТЫ ═══ */
const CAT_PHOTOS = {
  chertik:  'https://image.qwenlm.ai/public_source/9e7c1edd-2f05-4602-903f-4495040dfec6/46329d071-3a4c-4553-8f41-4f9fe1ca3dbd8580.png',
  pushok:   'https://image.qwenlm.ai/public_source/9e7c1edd-2f05-4602-903f-4495040dfec6/36329d071-3a4c-4553-8f41-4f9fe1ca3dbd1161.png',
  murka:    'https://image.qwenlm.ai/public_source/9e7c1edd-2f05-4602-903f-4495040dfec6/66329d071-3a4c-4553-8f41-4f9fe1ca3dbd8127.png',
  barsik:   'https://image.qwenlm.ai/public_source/9e7c1edd-2f05-4602-903f-4495040dfec6/56329d071-3a4c-4553-8f41-4f9fe1ca3dbd5274.png',
  snezhana: 'https://image.qwenlm.ai/public_source/9e7c1edd-2f05-4602-903f-4495040dfec6/76329d071-3a4c-4553-8f41-4f9fe1ca3dbd3027.png',
  lili:     'https://image.qwenlm.ai/public_source/9e7c1edd-2f05-4602-903f-4495040dfec6/26329d071-3a4c-4553-8f41-4f9fe1ca3dbd8078.png'
};
const cats=[
 {key:'chertik', name:'Чёртик',breed:'мейн-кун',num:'01',bg:'#33294B',slogan:'Главный <em>чёртик</em> города',face:{fur:'#33294B',ear:'#33294B',eye:'line',eyeColor:'#FBF08F',nose:'#EE7D99',whisk:'#FBF08F',mustache:true}},
 {key:'pushok',  name:'Пушок',breed:'британец',num:'02',bg:'#8B91C7',slogan:'Плюшевый <em>аристократ</em>',face:{fur:'#FFFDF6',ear:'#FFFDF6',eye:'dot',eyeColor:'#33294B',nose:'#EE7D99',whisk:'#8B91C7'}},
 {key:'murka',   name:'Мурка',breed:'шотландец',num:'03',bg:'#EE7D99',slogan:'Мастер <em>коленей</em>',face:{fur:'#FFFDF6',ear:'#FFFDF6',eye:'line',eyeColor:'#33294B',nose:'#EE7D99',whisk:'#EE7D99'}},
 {key:'barsik',  name:'Барсик',breed:'сибиряк',num:'04',bg:'#FBF08F',slogan:'Пушистая <em>шуба</em>',face:{fur:'#EE7D99',ear:'#EE7D99',eye:'dot',eyeColor:'#33294B',nose:'#33294B',whisk:'#FBF08F',mustache:true}},
 {key:'snezhana',name:'Снежана',breed:'сфинкс',num:'05',bg:'#33294B',slogan:'Теплее <em>батареи</em>',face:{fur:'#FBF08F',ear:'#FBF08F',eye:'dot',eyeColor:'#33294B',nose:'#EE7D99',whisk:'none'}},
 {key:'lili',    name:'Лили',breed:'дворовая',num:'06',bg:'#8B91C7',slogan:'Лучшие кошки — <em>свои</em>',face:{fur:'#33294B',ear:'#33294B',eye:'dot',eyeColor:'#FBF08F',nose:'#EE7D99',whisk:'#8B91C7'}}
];
function faceSVG(f){
  const eyes=f.eye==='line'?`<path d="M68 102 q10 10 20 0 M112 102 q10 10 20 0" fill="none" stroke="${f.eyeColor}" stroke-width="7" stroke-linecap="round"/>`:`<circle cx="78" cy="104" r="7" fill="${f.eyeColor}"/><circle cx="122" cy="104" r="7" fill="${f.eyeColor}"/>`;
  const whisk=f.whisk==='none'?'':`<g stroke="${f.whisk}" stroke-width="4" stroke-linecap="round"><path d="M40 122 h-22 M44 132 l-20 8"/><path d="M160 122 h22 M156 132 l20 8"/></g>`;
  const mus=f.mustache?`<path d="M100 128 q-10 14 -26 12 M100 128 q10 14 26 12" fill="none" stroke="${f.eyeColor}" stroke-width="5" stroke-linecap="round"/>`:'';
  return `<svg viewBox="0 0 200 200"><path d="M48 78 L38 26 L86 52 Z M152 78 L162 26 L114 52 Z" fill="${f.ear}" stroke="#33294B" stroke-width="4"/><circle cx="100" cy="112" r="62" fill="${f.fur}" stroke="#33294B" stroke-width="4"/>${eyes}<path d="M100 118 l-7 -6 h14 Z" fill="${f.nose}"/>${mus}${whisk}</svg>`;
}
const stage=document.getElementById('rStage'),dots=document.getElementById('rDots');
let active=0,timer;
cats.forEach((c,i)=>{
  const lightBg = c.bg.toLowerCase() === '#fbf08f';
  const p=document.createElement('div');
  p.className='poster' + (lightBg ? ' poster-light' : '');
  p.style.background=c.bg;
  p.innerHTML=`<div class="p-face p-face-placeholder ${lightBg ? 'light' : ''}"><span>здесь будет фото</span></div>
    <div class="p-breed">${c.breed}</div>
    <div class="p-name">${c.name}<span>♥</span></div>`;
  p.onclick=()=>go(i);stage.appendChild(p);
  const d=document.createElement('button');d.setAttribute('aria-label',c.name);d.onclick=()=>go(i);dots.appendChild(d);
});
const posters=[...stage.querySelectorAll('.poster')];
function layout(){const W=stage.clientWidth,sp=W*0.38;posters.forEach((p,i)=>{let d=((i-active)+cats.length)%cats.length;
  if(d===0){p.style.transform='translateX(0) scale(1)';p.style.opacity=1;p.style.filter='none';p.style.zIndex=30;p.style.pointerEvents='auto'}
  else if(d===1){p.style.transform=`translateX(${-sp}px) scale(.82)`;p.style.opacity=.6;p.style.filter='blur(2px)';p.style.zIndex=20;p.style.pointerEvents='auto'}
  else if(d===2){p.style.transform=`translateX(${-sp*1.9}px) scale(.66)`;p.style.opacity=.32;p.style.filter='blur(4px)';p.style.zIndex=10;p.style.pointerEvents='none'}
  else{p.style.transform=`translateX(${-sp*2.4}px) scale(.6)`;p.style.opacity=0;p.style.filter='blur(6px)';p.style.zIndex=0;p.style.pointerEvents='none'}});
  [...dots.children].forEach((b,i)=>b.classList.toggle('on',i===active));}
function go(i){active=((i%cats.length)+cats.length)%cats.length;layout();restart()}
function restart(){clearInterval(timer);timer=setInterval(()=>go(active+1),4500)}
document.getElementById('rPrev').onclick=()=>go(active-1);
document.getElementById('rNext').onclick=()=>go(active+1);
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(active+1);if(e.key==='ArrowLeft')go(active-1)});
stage.addEventListener('pointerenter',()=>clearInterval(timer));
stage.addEventListener('pointerleave',restart);
let sx=0, sy=0, st=0;
stage.addEventListener('touchstart',e=>{ const t=e.touches[0]; sx=t.clientX; sy=t.clientY; st=Date.now(); },{passive:true});
stage.addEventListener('touchend',e=>{
  const t=e.changedTouches[0];
  const dx=t.clientX-sx;
  const dy=t.clientY-sy;
  if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2){
    go(active + (dx < 0 ? 1 : -1));
  }
},{passive:true});
window.addEventListener('resize',layout);layout();restart();

/* ═══ ГАЛЕРЕЯ ═══ */
const GAL=[
 {r:'3/4', h:'h-l', y:-30, src:'https://picsum.photos/seed/koshki-g1/800/1066'},
 {r:'4/5', h:'h-m', y:40,  src:'https://picsum.photos/seed/koshki-g2/800/1000'},
 {r:'1/1', h:'h-s', y:-10, src:'https://picsum.photos/seed/koshki-g3/800/800'},
 {r:'3/4', h:'h-l', y:20,  src:'https://picsum.photos/seed/koshki-g4/800/1066'},
 {r:'4/3', h:'h-m', y:-40, src:'https://picsum.photos/seed/koshki-g5/800/600'},
 {r:'2/3', h:'h-l', y:10,  src:'https://picsum.photos/seed/koshki-g6/800/1200'},
 {r:'1/1', h:'h-m', y:30,  src:'https://picsum.photos/seed/koshki-g7/800/800'},
 {r:'3/4', h:'h-l', y:-20, src:'https://picsum.photos/seed/koshki-g8/800/1066'},
 {r:'16/10',h:'h-m',y:15,  src:'https://picsum.photos/seed/koshki-g9/800/500'},
 {r:'2/3', h:'h-l', y:-35, src:'https://picsum.photos/seed/koshki-g10/800/1200'},
 {r:'4/3', h:'h-m', y:25,  src:'https://picsum.photos/seed/koshki-g11/800/600'},
 {r:'1/1', h:'h-s', y:-15, src:'https://picsum.photos/seed/koshki-g12/800/800'},
 {r:'3/4', h:'h-l', y:30,  src:'https://picsum.photos/seed/koshki-g13/800/1066'},
 {r:'4/5', h:'h-m', y:-25, src:'https://picsum.photos/seed/koshki-g14/800/1000'},
 {r:'1/1', h:'h-m', y:10,  src:'https://picsum.photos/seed/koshki-g15/800/800'},
 {r:'3/4', h:'h-l', y:-30, src:'https://picsum.photos/seed/koshki-g16/800/1066'},
 {r:'4/3', h:'h-m', y:20,  src:'https://picsum.photos/seed/koshki-g17/800/600'},
 {r:'2/3', h:'h-l', y:-10, src:'https://picsum.photos/seed/koshki-g18/800/1200'},
 {r:'1/1', h:'h-s', y:35,  src:'https://picsum.photos/seed/koshki-g19/800/800'},
 {r:'3/4', h:'h-l', y:-20, src:'https://picsum.photos/seed/koshki-g20/800/1066'}
];
const galPal=[['#FBF08F','#33294B'],['#EE7D99','#FFFDF6'],['#8B91C7','#FFFDF6'],['#33294B','#FBF08F']];
const strip=document.getElementById('galStrip');
GAL.forEach((g,i)=>{
  const [bg,fg]=galPal[i%galPal.length];
  const fig=document.createElement('figure');
  fig.className='gal-item '+g.h;
  fig.style.aspectRatio=g.r;
  fig.style.marginTop=g.y+'px';
  fig.style.background=bg;
  fig.innerHTML=`<div class="ph" style="color:${fg}"><span class="ph-label">здесь будет фото</span></div>`;
  strip.appendChild(fig);
});
let down=false,startX=0,startL=0;
strip.addEventListener('pointerdown',e=>{down=true;startX=e.clientX;startL=strip.scrollLeft;strip.classList.add('drag');strip.setPointerCapture(e.pointerId)});
strip.addEventListener('pointermove',e=>{if(down)strip.scrollLeft=startL-(e.clientX-startX)});
strip.addEventListener('pointerup',()=>{down=false;strip.classList.remove('drag')});
strip.addEventListener('pointercancel',()=>{down=false;strip.classList.remove('drag')});
strip.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
  const maxScroll = strip.scrollWidth - strip.clientWidth;
  if(maxScroll <= 0) return;
  const next = strip.scrollLeft + e.deltaY;
  if((e.deltaY < 0 && strip.scrollLeft > 0) || (e.deltaY > 0 && strip.scrollLeft < maxScroll)){
    e.preventDefault();
    strip.scrollLeft = next;
  }
},{passive:false});

/* ═══ ОТЗЫВЫ ═══ */
const reviews=[
 {q:'Милые, ласковые и ухоженные котики! Помещение очень уютное, персонал вежливый. Отличное место, чтобы провести время.',who:'Анна К.',src:'2GIS',stars:5,init:'А'},
 {q:'Из кошек особенно понравился мейн-кун по кличке Чёртик. Приятная атмосфера, чисто и уютно, есть настольные игры и морские свинки!',who:'Максим П.',src:'2GIS',stars:5,init:'М'},
 {q:'Пришли без записи в выходной — сразу попали к котикам. Чай и печеньки бесплатно, ребёнок счастлив. Оплата в конце, всё удобно.',who:'Семья Петровых',src:'Яндекс Карты',stars:5,init:'С'},
 {q:'Отмечали дочке день рождения — коты были в восторге не меньше, чем она! Имениннице вообще бесплатно. Спасибо за вафельные трубочки.',who:'Ольга В.',src:'VK',stars:5,init:'О'},
 {q:'Лучшее место для первого свидания. Если она не улыбается коту — точно не ваша.',who:'Дмитрий Р.',src:'2GIS',stars:5,init:'Д'},
 {q:'Работаю рядом, захожу на обед. За час успеваю и капучино выпить, и с Барсиком пообниматься. Заряжает лучше, чем сон.',who:'Катя, дизайнер',src:'Яндекс Карты',stars:5,init:'К'},
 {q:'Морские свинки — это неожиданный бонус. Дети в восторге, мы — тоже. Обязательно вернёмся в выходные.',who:'Игорь и Лена',src:'2GIS',stars:5,init:'И'},
 {q:'Атмосфера как дома у друзей, только у друзей ещё и 15 кошек. Персонал знает всех по именам — и котов, и гостей.',who:'Марина С.',src:'VK',stars:5,init:'М'}
];
const revTrack=document.getElementById('revTrack'),revDots=document.getElementById('revDots');
let revIdx=0,revTimer,revVisible=3,revPages=0;
function getVisible(){const w=window.innerWidth;if(w<=860)return 1;if(w<=1024)return 2;return 3;}
reviews.forEach(r=>{const card=document.createElement('div');card.className='rev-card';
  card.innerHTML=`<div class="rev-quote">${r.q}</div><div class="rev-who"><div class="rev-avatar">${r.init}</div><div><div class="rev-name">${r.who}</div><div class="rev-source">${r.src}</div></div></div><div class="rev-stars">${'★'.repeat(r.stars)}</div>`;
  revTrack.appendChild(card);});
function buildRevDots(){
  const maxIdx=Math.max(0,reviews.length-revVisible);
  const pages=maxIdx+1;
  if(pages===revPages) return;
  revPages=pages;
  revDots.innerHTML='';
  for(let i=0;i<pages;i++){
    const b=document.createElement('button');
    b.setAttribute('aria-label',`Показать отзывы, позиция ${i+1}`);
    b.onclick=()=>{revGo(i);revRestart()};
    revDots.appendChild(b);
  }
}
function revLayout(){
  revVisible=getVisible();
  buildRevDots();
  const maxIdx=Math.max(0,reviews.length-revVisible);
  if(revIdx>maxIdx) revIdx=maxIdx;
  const cardW=revTrack.children[0].getBoundingClientRect().width;
  const gap=parseFloat(getComputedStyle(revTrack).gap)||22;
  revTrack.style.transform=`translateX(-${revIdx*(cardW+gap)}px)`;
  [...revDots.children].forEach((b,i)=>b.classList.toggle('on',i===revIdx));
}
function revGo(i){const maxIdx=Math.max(0,reviews.length-revVisible);revIdx=Math.max(0,Math.min(i,maxIdx));revLayout();}
function revNext(){const maxIdx=Math.max(0,reviews.length-revVisible);revGo(revIdx>=maxIdx?0:revIdx+1)}
function revPrev(){const maxIdx=Math.max(0,reviews.length-revVisible);revGo(revIdx<=0?maxIdx:revIdx-1)}
document.getElementById('revPrev').onclick=()=>{revPrev();revRestart()};
document.getElementById('revNext').onclick=()=>{revNext();revRestart()};
const revEl=document.getElementById('revCarousel');
revEl.addEventListener('pointerenter',()=>clearInterval(revTimer));
revEl.addEventListener('pointerleave',revRestart);
let rsx=0, rsy=0;
revEl.addEventListener('touchstart',e=>{ const t=e.touches[0]; rsx=t.clientX; rsy=t.clientY; },{passive:true});
revEl.addEventListener('touchend',e=>{
  const t=e.changedTouches[0];
  const dx=t.clientX-rsx;
  const dy=t.clientY-rsy;
  if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2){
    if(dx < 0) revNext(); else revPrev();
    revRestart();
  }
},{passive:true});
function revRestart(){clearInterval(revTimer);revTimer=setInterval(revNext,5500)}
window.addEventListener('resize',revLayout);
window.addEventListener('load',revLayout);
revLayout();revRestart();

/* ═══ ОСТАЛЬНОЕ ═══ */
const burger=document.getElementById('burger'),links=document.getElementById('links');
function setMenu(open){
  links.classList.toggle('open',open);
  document.body.classList.toggle('menu',open);
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}
burger.onclick=()=>setMenu(!links.classList.contains('open'));
links.querySelectorAll('a').forEach(a=>a.onclick=()=>setMenu(false));
document.querySelector('.logo').addEventListener('click',()=>setMenu(false));
window.addEventListener('resize',()=>{if(window.innerWidth>860) setMenu(false)});

document.querySelectorAll('.f-q').forEach(q=>{
  q.setAttribute('aria-expanded','false');
  q.onclick=()=>{
    const item=q.parentElement,open=item.classList.contains('open');
    document.querySelectorAll('.f-item').forEach(i=>{i.classList.remove('open');i.querySelector('.f-q').setAttribute('aria-expanded','false');i.querySelector('.f-a').style.maxHeight=0});
    if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true');const a=item.querySelector('.f-a');a.style.maxHeight=a.scrollHeight+'px'}
  };
});

const menuToggle=document.getElementById('menuToggle');
const menuPanel=document.getElementById('menuPanel');
if(menuToggle && menuPanel){
  menuToggle.addEventListener('click',()=>{
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    menuPanel.classList.toggle('open', !open);
    menuPanel.setAttribute('aria-hidden', String(open));
    menuToggle.querySelector('.menu-toggle-text').textContent = open ? 'открыть меню' : 'скрыть меню';
    menuPanel.style.maxHeight = open ? '0px' : (menuPanel.scrollHeight + 40) + 'px';
  });
  window.addEventListener('resize',()=>{
    if(menuToggle.getAttribute('aria-expanded') === 'true'){
      menuPanel.style.maxHeight = (menuPanel.scrollHeight + 40) + 'px';
    }
  });
}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
// правила (раскрытие)
document.querySelectorAll('.rule-toggle').forEach(btn => {
  const body = document.getElementById(btn.getAttribute('aria-controls'));
  const box = btn.closest('.rule-collapsible');
  if (!body || !box) return;
  const set = (open) => {
    box.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      body.style.maxHeight = body.scrollHeight + 40 + 'px';
      // after transition, allow natural height to avoid clipping
      const onEnd = (e) => {
        if (e.propertyName !== 'max-height') return;
        if (box.classList.contains('open')) body.style.maxHeight = 'none';
        body.removeEventListener('transitionend', onEnd);
      };
      body.addEventListener('transitionend', onEnd);
    } else {
      // if it was 'none', set a fixed px first so transition works
      body.style.maxHeight = body.scrollHeight + 'px';
      requestAnimationFrame(() => { body.style.maxHeight = '0px'; });
    }
  };
  body.style.maxHeight = '0px';
  btn.addEventListener('click', () => set(!box.classList.contains('open')));
  window.addEventListener('resize', () => {
    if (box.classList.contains('open')) {
      body.style.maxHeight = 'none';
      const h = body.scrollHeight;
      body.style.maxHeight = h + 'px';
    }
  });
});