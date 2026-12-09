/* 短影音頁｜資料清單＋3D 扇形輪播（中間那支原地播放）＋分類篩選＋全部列表
   新增影片：把一筆資料加進 SHORTS 陣列最前面即可（最新的放最前）。
   - 分類只會顯示「至少有一支影片」的；新分類請同時加進 CATS。
   - draft:true = 預覽用樣片（畫面顯示「樣片」、不連筆記）；已核准的影片用 draft:false。
   - 影片少於 7 支時，輪播會重複排列讓扇形看起來完整（播放與計數仍以真實影片為準）。 */
(()=>{
const CATS=['選址觀念','法規筆記','區域觀察','產業數據','物件開箱'];
const SHORTS=[
 {id:'title-deed-check',draft:false,cat:'法規筆記',date:'2026.12.10',sec:60,
  title:'簽約之前，先看這份謄本',
  sum:'簽約前先調謄本，依序看標示部、所有權部和他項權利部；土地能做什麼，則以使用分區證明為準。',
  points:['01 標示部（位置・面積・建物用途）','02 所有權部（所有權人・權利範圍）','03 他項權利部（抵押權・其他權利）'],
  video:'shorts/06-title-deed-check/video.mp4',poster:'shorts/06-title-deed-check/cover.jpg',note:null},
 {id:'power-capacity',draft:false,cat:'選址觀念',date:'2026.12.10',sec:60,
  title:'廠房的電，夠不夠用？',
  sum:'看廠時別只問有沒有電。先加總設備用電，再對契約容量；要增加用電，得向台電申請，期程也要提早問。',
  points:['01 設備用電','02 契約容量與受電設備','03 向台電申請增加用電'],
  video:'shorts/05-power-capacity/video.mp4',poster:'shorts/05-power-capacity/cover.jpg',note:null},
 {id:'lease-or-buy',draft:false,cat:'選址觀念',date:'2026.12.10',sec:60,
  title:'租廠還是買廠，怎麼判斷？',
  sum:'租或買沒有固定答案。先想要用多久、資金要放哪裡，再確認租廠一樣要符合登記條件。',
  points:['01 使用年限','02 資金配置','03 登記與租約（使用執照・改裝・復原）'],
  video:'shorts/04-lease-or-buy/video.mp4',poster:'shorts/04-lease-or-buy/cover.jpg',note:null},
 {id:'legal-three-checks',draft:false,cat:'法規筆記',date:'2026.12.09',sec:60,
  title:'有權狀的廠房，就能合法設廠嗎？',
  sum:'有權狀不代表就能合法設廠。簽下之前，先把土地使用分區、建築物核准用途和工廠登記三關對過。',
  points:['01 土地使用分區','02 建築物核准用途','03 工廠登記（消防・環保）'],
  video:'shorts/03-legal-three-checks/video.mp4',poster:'shorts/03-legal-three-checks/cover.jpg',note:null},
 {id:'spec-sheet',draft:false,cat:'選址觀念',date:'2026.12.09',sec:60,
  title:'看廠之前，先填好這張規格表',
  sum:'找廠房，先別急著看照片。請老闆先填一張只有五個數字的規格表，再開始篩。',
  points:['使用地類別與分區、建蔽率與容積率','樓板載重與電力容量','淨高與貨車動線'],
  video:'shorts/01-concept-spec-sheet/video.mp4',poster:'shorts/01-concept-spec-sheet/cover.jpg',note:null},
 {id:'data-radar-01',draft:false,cat:'產業數據',date:'2026.12.09',sec:65,
  title:'廠房買氣，往桃中南哪裡走？',
  sum:'用公開統計與公司公告，看今年前三季廠房交易，以及桃園、台中、台南各自的動向。',
  points:['2026 前三季全台廠房交易額 1,920 億元','桃園、台中、台南各有大型購廠案','11 月製造業 PMI 58.6，連續 14 個月擴張'],
  video:'shorts/02-data-radar-vol01/video.mp4',poster:'shorts/02-data-radar-vol01/cover.jpg',note:null},
 {id:'factory-checklist',cat:'選址觀念',date:'2026.12.05',sec:55,
  title:'看廠房，只看現場就夠了嗎？',
  sum:'現場看得到挑高和地坪，看不到的是紙上的用途與合法性。看廠前，先把五件事對一遍。',
  points:['使用執照上的用途','建蔽率、容積率與擴建空間','消防、承重、卸貨動線'],
  video:'articles/factory-checklist/video.mp4',poster:'articles/factory-checklist/cover.jpg',note:'articles/factory-checklist/'},
 {id:'industrial-zoning',cat:'法規筆記',date:'2026.12.05',sec:52,
  title:'同樣叫工業區，為什麼有的能登記工廠？',
  sum:'物件寫「工業區」，不等於什麼工廠都能設。先分清楚土地，再看行業，最後看廠房本身。',
  points:['都市計畫內：甲種、乙種工業區','都市計畫外：看是不是丁種建築用地','土地合法之外，廠房也要合法使用'],
  video:'articles/industrial-zoning/video.mp4',poster:'articles/industrial-zoning/cover.jpg',note:'articles/industrial-zoning/'},
 {id:'taoyuan-taichung-tainan',cat:'區域觀察',date:'2026.12.05',sec:56,
  title:'桃園、台中、台南，擴廠該選哪裡？',
  sum:'用政府統計與園區資料看三地的產業聚落：先找上下游，再選城市。',
  points:['桃園：電子、汽車、化材、航空物流','台中：機械、金屬、電子','台南：電子零組件、金屬、食品'],
  video:'articles/taoyuan-taichung-tainan/video.mp4',poster:'articles/taoyuan-taichung-tainan/cover.jpg',note:'articles/taoyuan-taichung-tainan/'}
];
const AUTO_MS=7000,SHOW=7;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const p2=n=>String(n).padStart(2,'0'),mmss=s=>Math.floor(s/60)+':'+p2(s%60);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const reel=$('#sreel'),meta=$('#sh-meta'),filt=$('#sh-filter'),rows=$('#sh-rows'),cnt=$('#sh-count'),bar=$('#sh-bar'),pz=$('#sh-pause'),note=$('#sh-note');
const tag=s=>s.draft?'<span class="sample">樣片</span>':'';
let cat='全部',list=SHORTS.slice(),ext=[],k=0,vid=null,paused=reduce,hover=false,elapsed=0,last=0;

const cats=CATS.filter(c=>SHORTS.some(s=>s.cat===c));
filt.innerHTML=['全部',...cats].map(c=>`<button type="button" class="chip" aria-pressed="${c==='全部'}" data-cat="${c}">${c}<sup>${c==='全部'?SHORTS.length:SHORTS.filter(s=>s.cat===c).length}</sup></button>`).join('');
rows.innerHTML=SHORTS.map((s,i)=>`<li class="sh-row" data-id="${s.id}"><span class="no" aria-hidden="true">${p2(i+1)}</span><button type="button" class="thumb" data-play="${s.id}" aria-label="播放：${s.title}"><img src="${s.poster}" alt="" width="720" height="1280" loading="lazy"><span class="play" aria-hidden="true"></span></button><div class="tx"><p class="m"><time datetime="${s.date.replace(/\./g,'-')}">${s.date}</time><span>${s.cat}</span><span>約 ${s.sec} 秒</span>${tag(s)}</p><h3>${s.title}</h3><p class="d">${s.sum}</p><ul class="pts">${s.points.map(p=>`<li>${p}</li>`).join('')}</ul></div>${s.note?`<a class="go" href="${s.note}" aria-label="讀完整筆記：${s.title}">讀完整筆記<i></i></a>`:''}</li>`).join('');
if(note)note.hidden=!SHORTS.some(s=>s.draft);

const stop=()=>{if(vid){vid.pause();vid.remove();vid=null}$$('.sv.playing',reel).forEach(e=>e.classList.remove('playing'))};
function layout(){
  const N=ext.length,h=Math.floor(N/2);
  $$('.sv',reel).forEach((el,i)=>{
    const o=((i-k+h)%N+N)%N-h,a=Math.abs(o),s=list[ext[i]];
    el.style.setProperty('--o',o);el.style.setProperty('--a',a);el.style.setProperty('--s',Math.sign(o));
    el.classList.toggle('on',o===0);el.dataset.a=a;
    if(a>SHOW>>1)el.setAttribute('data-far','');else el.removeAttribute('data-far');
    const b=$('.sv-btn',el);b.tabIndex=o===0?0:-1;
    if(o===0){el.removeAttribute('aria-hidden');b.setAttribute('aria-label','播放：'+s.title+(s.draft?'（樣片）':''))}
    else{el.setAttribute('aria-hidden','true');b.setAttribute('aria-label','切換到：'+s.title)}
  });
  const s=list[ext[k]],real=ext[k];
  meta.innerHTML=`<p class="c"><b>${p2(real+1)}</b> ／ ${p2(list.length)}<span>${s.cat}</span><time datetime="${s.date.replace(/\./g,'-')}">${s.date}</time><span>約 ${s.sec} 秒</span>${tag(s)}${s.note?`<a class="nl" href="${s.note}">讀完整筆記 →</a>`:''}</p><h2>${s.title}</h2>`;
  elapsed=0;bar.style.transform='scaleX(0)';
}
function build(){
  stop();
  list=SHORTS.filter(s=>cat==='全部'||s.cat===cat);k=0;
  const reps=list.length>=3?Math.ceil(SHOW/list.length):1;
  ext=Array.from({length:list.length*reps},(_,i)=>i%list.length);
  reel.innerHTML=ext.map((r,i)=>{const s=list[r];return `<div class="sv" data-i="${i}"><button type="button" class="sv-btn"><img src="${s.poster}" alt="" width="720" height="1280" loading="${i<4?'eager':'lazy'}"><span class="sv-no">${p2(r+1)}</span><span class="sv-len">${mmss(s.sec)}</span>${s.draft?'<span class="sv-draft">樣片</span>':''}<span class="play" aria-hidden="true"></span></button></div>`}).join('');
  $$('.sv',reel).forEach((el,i)=>$('.sv-btn',el).addEventListener('click',()=>{i===k?play():go(i)}));
  $$('.sh-row',rows).forEach(r=>r.hidden=!list.some(s=>s.id===r.dataset.id));
  cnt.textContent='共 '+list.length+' 支';
  $$('[data-prev],[data-next]').forEach(b=>b.disabled=list.length<2);
  layout();
}
function go(i){stop();const N=ext.length;k=((i%N)+N)%N;layout()}
function play(){
  const el=$$('.sv',reel)[k],s=list[ext[k]];if(!el||vid)return;
  const v=document.createElement('video');
  v.controls=true;v.playsInline=true;v.preload='auto';v.poster=s.poster;v.src=s.video;
  v.setAttribute('aria-label',s.title+'（影片約 '+s.sec+' 秒）');
  v.addEventListener('ended',stop);
  el.append(v);el.classList.add('playing');vid=v;
  v.play().catch(()=>{});v.focus({preventScroll:true});
}
$$('[data-prev]').forEach(b=>b.onclick=()=>go(k-1));
$$('[data-next]').forEach(b=>b.onclick=()=>go(k+1));
filt.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;cat=b.dataset.cat;$$('.chip',filt).forEach(x=>x.setAttribute('aria-pressed',x===b));build()});
const focusOn=()=>{const b=$('.sv.on .sv-btn',reel);b&&b.focus({preventScroll:true})};
reel.addEventListener('keydown',e=>{if(e.target.tagName==='VIDEO')return;
  if(e.key==='ArrowLeft'){go(k-1);e.preventDefault();focusOn()}
  else if(e.key==='ArrowRight'){go(k+1);e.preventDefault();focusOn()}});
let x0=null;
reel.addEventListener('pointerdown',e=>{x0=e.target.tagName==='VIDEO'?null:e.clientX});
reel.addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>46){go(k+(d<0?1:-1));reel.dataset.swiped='1';setTimeout(()=>delete reel.dataset.swiped,60)}});
reel.addEventListener('click',e=>{if(reel.dataset.swiped){e.stopPropagation();e.preventDefault()}},true);
rows.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(!b)return;
  const idx=list.findIndex(s=>s.id===b.dataset.play);if(idx<0)return;
  go(ext.indexOf(idx));
  $('#top').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  setTimeout(()=>{play();focusOn()},reduce?0:450)});

/* 輕柔自動換片：可暫停；滑過、聚焦、播放中、分頁在背景時自動停；減少動態偏好時預設關閉 */
const setPz=()=>{pz.setAttribute('aria-pressed',paused);$('span',pz).textContent=paused?'繼續輪播':'暫停輪播';pz.classList.toggle('is-paused',paused)};
pz.addEventListener('click',()=>{paused=!paused;setPz()});
reel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
reel.addEventListener('pointerleave',()=>hover=false);
setPz();
function tick(t){
  const dt=Math.min(100,t-last||0);last=t;
  const busy=paused||hover||vid||document.hidden||reel.matches(':focus-within')||list.length<2;
  if(!busy){elapsed+=dt;if(elapsed>=AUTO_MS){go(k+1)}}
  bar.style.transform='scaleX('+(paused||vid?0:Math.min(1,elapsed/AUTO_MS))+')';
  requestAnimationFrame(tick);
}
build();
if(!reduce)requestAnimationFrame(tick);else{$('.sh-prog').classList.add('static')}
})();
