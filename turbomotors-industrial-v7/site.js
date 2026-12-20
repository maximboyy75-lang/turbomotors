const menu=document.querySelector('#menu'),nav=document.querySelector('#navigation');
menu.addEventListener('click',()=>{
 const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const dialog=document.querySelector('#booking');
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const track=document.querySelector('#review-track');
if(document.querySelector('[data-slide]')&&track){
 track.classList.add('carousel');
 document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>{
  const card=track.querySelector('.review');
  track.scrollBy({left:Number(b.dataset.slide)*(card.getBoundingClientRect().width+15),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }));
}
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}
 }),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
const form=document.querySelector('#feedback-form');
if(form){
 const type=new URLSearchParams(location.search).get('type');
 if(type==='business')form.elements.topic.value='Сотрудничество';
 if(type==='review')form.elements.topic.value='Отзыв';
 form.addEventListener('submit',e=>{
  e.preventDefault();const f=new FormData(form);
  const subject='ТурбоМоторс — '+f.get('topic');
  const body='Имя: '+f.get('name')+'\nТелефон: '+(f.get('phone')||'не указан')+'\n\n'+f.get('message');
  location.href='mailto:sochitmturbo@gmail.ru?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 });
}
