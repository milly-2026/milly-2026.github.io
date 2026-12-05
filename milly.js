/* Milly 米粒｜共用互動 v2：逐字揭露、捲動視差、章節索引、捲動場景、LINE 對話框 */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;
if(!reduce) root.classList.add('anim');
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

// 逐字揭露：.split 內文字拆成 .ch
$$('.split').forEach(el=>{
  let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();
      [...c.textContent].forEach(t=>{if(!t.trim()){f.append(t);return}const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=t;f.append(s)});
      c.replaceWith(f)}
    else if(c.nodeType===1&&c.tagName!=='BR') walk(c)})};
  walk(el);el.style.setProperty('--n',i);
});

// 區塊進場
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv').forEach(el=>io.observe(el));

// LINE 對話框
const dlg=$('dialog.lc');
$$('[data-line]').forEach(a=>a.addEventListener('click',e=>{if(dlg){e.preventDefault();dlg.showModal()}}));
dlg&&$('.x',dlg).addEventListener('click',()=>dlg.close());
dlg&&dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

// 台北時間
const clk=$('[data-clock]');
const tick=()=>{if(clk)clk.textContent=new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())};
tick();setInterval(tick,30000);

// 短影音輪播
$$('[data-reel]').forEach(reel=>{
  const items=$$('.v',reel),meta=$(reel.dataset.meta);let k=Math.min(1,items.length-1);
  const draw=()=>{items.forEach((v,i)=>{const o=i-k;v.style.setProperty('--o',o);v.style.setProperty('--a',Math.abs(o))});
    if(meta){const v=items[k];$('.c b',meta).textContent=String(k+1).padStart(2,'0')+' / '+String(items.length).padStart(2,'0');$('.c span',meta).textContent=v.dataset.cat;$('h3',meta).textContent=v.dataset.title}};
  $$('[data-prev]',reel.parentNode).forEach(b=>b.onclick=()=>{k=Math.max(0,k-1);draw()});
  $$('[data-next]',reel.parentNode).forEach(b=>b.onclick=()=>{k=Math.min(items.length-1,k+1);draw()});
  items.forEach((v,i)=>v.addEventListener('click',()=>{k=i;draw()}));draw();
});

// 捲動：進度、頂欄、視差、章節、場景、步驟
const hdr=$('.hdr'),hero=$('.hero'),rail=$$('.rail li'),chs=$$('[data-ch]'),sbl=$('.statusbar [data-label]');
const types=$('.types'),slides=types?$$('.slide',types):[],items=types?$$('.types-copy .item',types):[],tabs=types?$$('.tabs span',types):[];
const steps=$$('.step');
let ticking=false;
const onScroll=()=>{ticking=false;
  const y=scrollY,vh=innerHeight,max=Math.max(1,root.scrollHeight-vh);
  root.style.setProperty('--global',(y/max).toFixed(4));
  if(hdr) hdr.classList.toggle('solid',y>(hero&&innerWidth>760?hero.offsetHeight-80:60));
  if(hero&&!reduce) hero.style.setProperty('--p',clamp(y/hero.offsetHeight).toFixed(4));
  let cur=0;chs.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.45)cur=i});
  rail.forEach((li,i)=>li.classList.toggle('on',i===cur));
  if(sbl&&chs[cur]){const [n,...t]=chs[cur].dataset.ch.split(' ');sbl.innerHTML='<b>'+n+'</b>'+t.join(' ')}
  if(types){const r=types.getBoundingClientRect(),p=clamp(-r.top/(r.height-vh)),n=slides.length,idx=Math.min(n-1,Math.floor(p*n));
    slides.forEach((s,i)=>s.classList.toggle('on',i===idx));items.forEach((s,i)=>s.classList.toggle('on',i===idx));tabs.forEach((s,i)=>s.classList.toggle('on',i===idx));
    types.style.setProperty('--t',idx)}
  let sc=-1;steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.62)sc=i});steps.forEach((s,i)=>s.classList.toggle('on',i===Math.max(0,sc)));
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',onScroll);onScroll();
})();
