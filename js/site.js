/* Скрипты главной страницы. Данные — в js/content.js */
(function(){
const I=n=>'i/'+n+'.webp';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=v=>{const [y,m,d]=v.split('-').map(Number);return new Date(y,m-1,d)};
const today=iso(new Date());
const st=r=>r.hidden?'hidden':'free';
const freeTxt=()=>'';
const price=r=>r.p;
/* ---------- hero ---------- */
const slides=[
 {img:'media_swiper_sw_f163a',s:'Добро пожаловать',t:'Святогор',u:'Гостиничный комплекс в Муроме'},
 {img:'media_swiper_sw_45d1b',s:'Блюда русской и европейской кухонь',t:'Кафе',u:'Работает ежедневно'},
 {img:'media_swiper_sw_ea8d0',s:'Вас ждут',t:'Уютные номера',u:'со всеми удобствами'},
 {img:'media_swiper_sw_e5cc2',s:'Что может быть лучше',t:'Сауна',u:'Отдых для души и тела'},
 {img:'media_swiper_sw_de62e',s:'Банкетные залы до 150 человек',t:'Идеальная свадьба',u:'Люкс для молодожёнов в подарок'}];
$('slides').innerHTML=slides.map((s,i)=>`<div class="sl${i?'':' on'}"><img src="${I(s.img)}" alt="" ${i?'loading="lazy"':'fetchpriority="high"'}></div>`).join('');
$('dots').innerHTML=slides.map((s,i)=>`<button aria-label="Слайд ${i+1}" class="${i?'':'on'}"></button>`).join('');
let cur=0,timer;
const show=i=>{cur=(i+slides.length)%slides.length;
 document.querySelectorAll('.hero .sl').forEach((e,k)=>e.classList.toggle('on',k===cur));
 document.querySelectorAll('#dots button').forEach((e,k)=>e.classList.toggle('on',k===cur));
 $('h-small').textContent=slides[cur].s;$('h-title').textContent=slides[cur].t;$('h-sub').textContent=slides[cur].u};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const auto=()=>{clearInterval(timer);if(!reduce)timer=setInterval(()=>show(cur+1),5000)};
document.querySelectorAll('#dots button').forEach((b,k)=>b.onclick=()=>{show(k);auto()});
auto();

/* ---------- lightbox ---------- */
const albums={};let lbA=[],lbI=0;
const lbShow=()=>{const it=lbA[lbI];$('lbimg').src=it.src;$('lbimg').alt=it.cap||'';$('lbcap').textContent=(it.cap?it.cap+' · ':'')+(lbI+1)+' / '+lbA.length};
const lbOpen=(name,i)=>{lbA=albums[name];lbI=+i;lbShow();$('lb').classList.add('open');$('lbx').focus()};
const lbClose=()=>$('lb').classList.remove('open');
$('lbx').onclick=lbClose;
$('lbl').onclick=()=>{lbI=(lbI-1+lbA.length)%lbA.length;lbShow()};
$('lbr').onclick=()=>{lbI=(lbI+1)%lbA.length;lbShow()};
$('lb').addEventListener('click',e=>{if(e.target.id==='lb')lbClose()});
addEventListener('keydown',e=>{if(!$('lb').classList.contains('open'))return;
 if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')$('lbl').click();if(e.key==='ArrowRight')$('lbr').click()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(b)lbOpen(b.dataset.lb,b.dataset.i)});
const reg=(name,list)=>{albums[name]=list.map(x=>typeof x==='string'?{src:I(x)}:(x.src?{src:x.src,cap:x.cap}:{src:I(x.img),cap:x.cap}));return name};

/* ---------- rooms ---------- */
const fmt=n=>n.toLocaleString('ru-RU');
const R='Media_rooms_';
const rooms=SITE.rooms;
const groups=[['all','Все номера'],['1','Одноместные'],['2','Двухместные'],['3','Трёхместные'],['f','Семейные и апартаменты']];
let rf='all';
/* сначала показываем только первую строку карточек */
let roomsOpen=false;
const clampRooms=()=>{const list=$('roomlist'),btn=$('roomsmore');
 const cards=[...list.querySelectorAll('.room')].filter(c=>!c.hidden);cards.forEach(c=>c.classList.remove('more'));
 if(!cards.length){btn.hidden=true;return}
 const top=cards[0].offsetTop,per=cards.filter(c=>c.offsetTop===top).length;
 if(!roomsOpen)cards.slice(per).forEach(c=>c.classList.add('more'));
 btn.hidden=cards.length<=per;btn.setAttribute('aria-expanded',roomsOpen);
 btn.textContent=roomsOpen?'Свернуть':`Показать все номера (${cards.length})`};
$('roomsmore').onclick=()=>{roomsOpen=!roomsOpen;clampRooms();if(!roomsOpen)$('rooms').scrollIntoView({behavior:reduce?'auto':'smooth'})};
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;clampRooms()}});
rooms.forEach((r,i)=>reg('room'+i,r.im.map(x=>({img:R+x,cap:r.t}))));
$('roomlist').innerHTML=rooms.map((r,i)=>st(r)==='hidden'?'':`<article class="room" data-g="${r.g}"><div class="car"><div class="strip" tabindex="0" aria-label="Фото: ${r.t}">${r.im.map((x,k)=>`<button data-lb="room${i}" data-i="${k}" aria-label="Открыть фото ${k+1}"><img src="${I(R+x)}" alt="${r.t}" loading="lazy"></button>`).join('')}</div>
  ${r.im.length>1?`<button class="nav prev" aria-label="Предыдущее фото">‹</button><button class="nav next" aria-label="Следующее фото">›</button>`:''}<span class="cnt">${r.im.length} фото</span></div>
  <div class="body"><h3>${r.t}</h3><div class="bed">${r.bed}</div><p>${r.d}</p>
  <details class="am"><summary>Удобства в номере</summary><ul>${r.am.map(x=>`<li>${x}</li>`).join('')}</ul></details>
  ${r.nb?'<p class="note">Завтрак в стоимость не входит</p>':''}
  <div class="price"><b>${fmt(price(r))} ₽</b><span class="mut">/ сутки</span><a class="btn" href="booking/" data-tl-booking-open="true" data-tl-room="${r.tl}" data-fallback="booking/">Забронировать</a></div></div></article>`).join('');
const drawRooms=()=>{
 $('filters').innerHTML=groups.map(([k,l])=>`<button class="chip" data-f="${k}" aria-pressed="${k===rf}">${l}</button>`).join('');
 document.querySelectorAll('#roomlist .room').forEach(a=>{a.hidden=!(rf==='all'||a.dataset.g===rf)});
 clampRooms();
};
drawRooms();
$('filters').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(b){rf=b.dataset.f;drawRooms()}});
$('roomlist').addEventListener('click',e=>{const n=e.target.closest('.nav');if(!n)return;const s=n.parentElement.querySelector('.strip');
 s.scrollBy({left:(n.classList.contains('next')?1:-1)*s.clientWidth,behavior:reduce?'auto':'smooth'})});
$('roomlist').addEventListener('keydown',e=>{if(!e.target.classList.contains('strip'))return;const s=e.target;
 if(e.key==='ArrowRight')s.scrollBy({left:s.clientWidth});if(e.key==='ArrowLeft')s.scrollBy({left:-s.clientWidth})});

/* ---------- cafe ---------- */
const cafe=['384b1','4847c','a02f0','50cb8','d9122','407ab','6b8f7','6ddf3','bbc1c'].map(x=>'Media_Pg_cafe_img_'+x);
reg('cafe',cafe.map(x=>({img:x,cap:'Кафе'})));
reg('menu',Array.from({length:9},(_,k)=>({img:'menu_'+(k+1),cap:'Меню кафе'})));
$('cafeimgs').innerHTML=cafe.map((x,k)=>`<button data-lb="cafe" data-i="${k}" aria-label="Фото кафе ${k+1}"><img src="${I(x)}" alt="Кафе Святогор" loading="lazy"></button>`).join('');

/* ---------- halls ---------- */
const halls=[
 {t:'Гранд',ban:'до 150',th:'до 250',sq:'250 м²',sc:'80 м²',im:['suite_grand_img_52f2d','suite_grand_img_d7db9','suite_grand_img_4f583','suite_grand_img_d767e']},
 {t:'Сказка',ban:'до 50',th:'до 70',sq:'70 м²',sc:'нет',im:['suite_tale_img_e001d','suite_tale_img_a072e','suite_tale_img_3dcd5']},
 {t:'Основной',ban:'до 30',th:'—',sq:'40 м²',sc:'нет',im:['suite_main_img_c3747','suite_main_img_81d45','suite_main_img_93761']},
 {t:'Малый',ban:'10–15',th:'—',sq:'18–20 м²',sc:'нет',im:['suite_small_img_46936','suite_small_img_28488']}];
$('halllist').innerHTML=halls.map((h,i)=>{const a=reg('hall'+i,h.im.map(x=>({img:'Media_pg_'+x,cap:'Зал «'+h.t+'»'})));
 return `<div class="hall"><button data-lb="${a}" data-i="0" aria-label="Фото зала ${h.t}"><img src="${I('Media_pg_'+h.im[0])}" alt="Зал ${h.t}" loading="lazy"></button>
 <div class="b"><h3>«${h.t}»</h3><div class="big">${h.ban}</div><p class="mut" style="margin:0 0 12px">гостей за банкетом · ${h.im.length} фото</p>
 <dl><dt>Площадь зала</dt><dd>${h.sq}</dd><dt>Сцена</dt><dd>${h.sc}</dd><dt>Рассадка «театр»</dt><dd>${h.th}</dd></dl></div></div>`}).join('');

/* ---------- events (акции и мероприятия) ---------- */
const FALLBACK=SITE.events.map((e,k)=>({...e,order:k*10,id:'f'+k}));
const EV=null;
const evImg=e=>typeof e.img==='string'&&/^i\/[\w.-]{1,120}\.(webp|jpe?g|png|gif)$/i.test(e.img)?e.img:'';
const evSorted=()=>(EV??FALLBACK).slice().sort((a,b)=>(+a.order||0)-(+b.order||0));
const evLive=e=>!e.hidden&&!(e.until&&String(e.until)<today);
const paras=t=>String(t||'').split(/\n+/).filter(s=>s.trim()).map(s=>`<p>${esc(s)}</p>`).join('');
const drawEvents=()=>{
 const L=evSorted().filter(evLive);
 const withImg=L.filter(evImg);
 reg('promo',withImg.map(e=>({src:evImg(e),cap:String(e.title||'')})));
 $('promolist').innerHTML=L.length?L.map(e=>{const im=evImg(e),k=withImg.indexOf(e);
  return `<article class="pr">${im?`<button data-lb="promo" data-i="${k}" aria-label="Открыть афишу: ${esc(e.title)}"><img src="${esc(im)}" alt="${esc(e.title)}" loading="lazy"></button>`:''}
  <div class="b"><h3>${esc(e.title)}</h3>${e.sub?`<p class="k">${esc(e.sub)}</p>`:''}${paras(e.text)}${e.note?`<small>${esc(e.note)}</small>`:''}</div></article>`}).join('')
  :'<p class="mut">Сейчас акций и мероприятий нет. Следите за новостями!</p>';
};
drawEvents();

/* ---------- gallery ---------- */
const G='Media_Pg_';
const gal=[
 ['Комплекс','ter',['d6766','6c221','79d92','63de5','878e4','3178d','7fdc3','b7e86','8f87c','f5ace','2c600','01808','65e4d','2f369','e2db0','3b037','e7fef']],
 ['Номера','rooms',['62015','9fe90','95a28','eef2f','7654d','fd867','8dde6','1d6b8','86757','fdb07','711bd','950d9','0e9c7','390c6','9b15a','2456f','07de2','dbbde','e929f','f08c4']],
 ['Кафе','cafe',['384b1','4847c','a02f0','50cb8','d9122','407ab','6b8f7','6ddf3','bbc1c']],
 ['Экскурсии','tours',['601c3','6e112','9fd35','0f80c','d018e','68c14','0e04d','bc23a','3fb8e','8a226','5b3da','18dfc','34ef6','a5aa8','78aa5']],
 ['Отдых и развлечения','rest',['cb61a','eaba4','c53f0']],
 ['Баня','hot',['2071e','99bff','263b1','571ef','c086d','a1950','4d75b']]];
let gi=0;
const drawGal=()=>{
 $('galtabs').innerHTML=gal.map((g,k)=>`<button class="chip" data-g="${k}" aria-pressed="${k===gi}">${g[0]} · ${g[2].length}</button>`).join('');
 const [n,f,l]=gal[gi];const a=reg('gal'+gi,l.map(x=>({img:G+f+'_img_'+x,cap:n})));
 $('gal').innerHTML=l.map((x,k)=>`<button data-lb="${a}" data-i="${k}" aria-label="${n}, фото ${k+1}"><img src="${I(G+f+'_img_'+x)}" alt="${n}" loading="lazy"></button>`).join('')};
drawGal();
$('galtabs').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){gi=+b.dataset.g;drawGal()}});

/* ---------- guests & reviews ---------- */
const guests=[['4c107','Анатолий Белый, актёр'],['75a75','Александр Петров, актёр'],['32b48','Евгений Кунгуров, певец'],['0f0f3','Виктория Толстоганова, актриса'],['d2c0d','Александр Литвинов, продюсер'],['ec99d','Юрий Кузнецов, актёр театра и кино, заслуженный артист России'],['cbf17','Группа «Садко»'],['71559','Дина Гарипова'],['87d74','Милена Фадеева, кинорежиссёр'],['3334d','Николай Бурляев, народный артист России'],['2e738','Михаил Путря'],['88a6b','Российский университет дружбы народов'],['da653','Даниил Страхов, актёр'],['8a242','Татьяна Беляева, заслуженный работник культуры РФ, профессор'],['7a1a2','Дмитрий Соловьёв'],['45385','Виктор Бакке, заслуженный работник культуры РФ']];
reg('guests',guests.map(([x,c])=>({img:'Media_feedback_feedback_'+x,cap:c})));
const gcard=(clone)=>guests.map(([x,c],k)=>`<button class="guest" data-lb="guests" data-i="${k}"${clone?' aria-hidden="true" tabindex="-1"':''}><img src="${I('Media_feedback_feedback_'+x)}" alt="${clone?'':c}" loading="lazy"><span>${c}</span></button>`).join('');
$('guestlist').innerHTML=gcard(1)+gcard(0)+gcard(1);
/* бесконечная лента: три копии списка, держим прокрутку в средней */
const gs=$('guestlist'),gn=guests.length;
const gset=()=>gs.children[gn].offsetLeft-gs.children[0].offsetLeft;
const gstep=()=>gs.children[1].offsetLeft-gs.children[0].offsetLeft;
const gfix=()=>{const w=gset();if(!w)return;let x=gs.scrollLeft;
 if(x<w*.5)x+=w;else if(x>w*1.5)x-=w;else return;
 gs.style.scrollSnapType='none';gs.scrollLeft=x;requestAnimationFrame(()=>{gs.style.scrollSnapType=''})};
const gstart=()=>{const w=gset();if(w){gs.style.scrollSnapType='none';gs.scrollLeft=w;requestAnimationFrame(()=>{gs.style.scrollSnapType=''})}};
gstart();addEventListener('load',gstart);
let gt;gs.addEventListener('scroll',()=>{clearTimeout(gt);gt=setTimeout(gfix,140)},{passive:true});
let gw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==gw){gw=innerWidth;gstart()}});
const gmove=d=>gs.scrollBy({left:d*gstep(),behavior:reduce?'auto':'smooth'});
$('gprev').onclick=()=>{gmove(-1);gpause(8000)};
$('gnext').onclick=()=>{gmove(1);gpause(8000)};
/* медленная автопрокрутка, пауза при наведении, касании и фокусе */
let ghold=0,ghover=false;const gpause=ms=>{ghold=Date.now()+ms};
gs.addEventListener('pointerenter',()=>ghover=true);gs.addEventListener('pointerleave',()=>ghover=false);
gs.addEventListener('touchstart',()=>gpause(8000),{passive:true});gs.addEventListener('focusin',()=>gpause(15000));
if(!reduce)setInterval(()=>{if(ghover||Date.now()<ghold||document.hidden||$('lb').classList.contains('open'))return;
 const r=gs.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;gmove(1)},3500);
const revs=[['352ae','Михаил','Отлично!','Отзывчивый персонал, уютная гостиница, чистый и тёплый номер с большой удобной кроватью, прекрасный город. Отличное место для отдыха.'],
 ['db67b','Надежда','Всё хорошо!','Очень вежливый персонал. Удобная двуспальная кровать (один матрас, что важно), хорошие подушки и чистое бельё. С парковкой проблем не было: можно было припарковать машину за территорией (стоянки под видеонаблюдением).'],
 ['9dc0f','Максим','Всё хорошо!','Гостиница находится рядом с центром, в тихом районе. Всё аккуратно, чисто и очень тепло. Доброжелательный персонал, очень радушный хозяин гостиницы, рассказал нам о городе и посоветовал места для экскурсий. Мне и моим друзьям всё понравилось!']];
$('revlist').innerHTML=revs.map(([x,n,h,t])=>`<div class="rev"><img src="${I('Media_feedback_feedback_'+x)}" alt="${n}" loading="lazy"><div><b>${h}</b><p>${t}</p><span class="mut">${n}</span></div></div>`).join('');
reg('awd',['Media_Pg_svid_img_0cd6b','Media_Pg_svid_img_339f0'].map(x=>({img:x,cap:'Свидетельство'})));

/* ---------- scroll animations ---------- */
{
const home=$('home');
if(!reduce&&'IntersectionObserver' in window&&home){
 document.documentElement.classList.add('anim');
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.12});
 const groups=[
  ['#home section:not(.hero) h2, #home .lead, #home .hrow, #home .filters',''],
  ['.facts > div',''],
  ['.rooms > .room',''],['.halls > .hall',''],['.svc > .sv',''],['.promos > .pr','z'],
  ['.gal > button','z'],['.cafeimgs > button','z'],['.revs > .rev',''],['.ct > div',''],
  ['.prices > div','l'],['#about .ph','r'],['#about ul.ticks li','l'],['#cafe ul.ticks li','l'],
  ['.guests',''],['.awards',''],['#halls .cols2 > .sv',''],['#contacts .cols2 > div',''],['#contacts .lead','']];
 const scan=()=>{groups.forEach(([sel,v])=>{const els=[...document.querySelectorAll(sel)].filter(el=>!el.classList.contains('rv')&&!el.closest('.rv'));
  els.forEach((el,k)=>{el.classList.add('rv');if(v)el.classList.add(v);el.style.setProperty('--d',(k%4)*0.09+'s');io.observe(el)})})};
 scan();
 new MutationObserver(()=>scan()).observe(home,{childList:true,subtree:true});
}
/* hero parallax, header shadow, progress bar */
const hero=document.querySelector('.hero'),cap=document.querySelector('.hero .cap'),hdr=$('hdr'),bar=$('sprog');
let tick=false;
const onScroll=()=>{tick=false;const y=scrollY;
 hdr.classList.toggle('scrolled',y>10);
 const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.min(1,y/max):0})`;
 if(!reduce&&hero&&!hero.closest('[hidden]')){const h=hero.offsetHeight;if(y<h){
  document.querySelectorAll('.hero .sl img').forEach(i=>{i.style.transform=`translateY(${y*0.35}px) scale(1.06)`});
  cap.style.transform=`translateY(${y*0.18}px)`;cap.style.opacity=Math.max(0,1-y/(h*0.75))}}};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
/* count-up for numbers in the facts strip */
if(!reduce&&'IntersectionObserver' in window){
 const cio=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
  const b=e.target,txt=b.textContent,m=txt.match(/\d+/);if(!m||+m[0]>=1000)return;const end=+m[0],t0=performance.now(),dur=1400;
  const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(end*(1-Math.pow(1-k,3)));b.textContent=txt.replace(m[0],v);if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step)})},{threshold:.6});
 document.querySelectorAll('.facts b').forEach(b=>cio.observe(b));
}
}


})();
