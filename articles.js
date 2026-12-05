/* 文章列表：主題篩選＋關鍵字搜尋 */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const cards=$$('.agrid [data-topic]'),chips=$$('.chip[data-topic]'),box=$('.searchbox input'),empty=$('.empty'),cnt=$('.artcount');
let topic='全部',q='';
const apply=()=>{let n=0;
  cards.forEach(c=>{const ok=(topic==='全部'||c.dataset.topic===topic)&&(!q||c.textContent.replace(/\s+/g,'').toLowerCase().includes(q));c.hidden=!ok;if(ok)n++});
  if(empty)empty.style.display=n?'none':'block';
  if(cnt)cnt.textContent='共 '+n+' 篇';};
chips.forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topic;chips.forEach(x=>x.setAttribute('aria-pressed',x===b));apply()}));
if(box){box.addEventListener('input',()=>{q=box.value.replace(/\s+/g,'').toLowerCase();apply()});
  box.form.addEventListener('submit',e=>{e.preventDefault();const g=$('#all');g&&g.scrollIntoView({behavior:'smooth'})})}
apply();
})();
