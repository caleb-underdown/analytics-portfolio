const menu=document.querySelector('.menu'), nav=document.querySelector('nav');
function showNav(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  nav.classList.toggle('open',open);
}
menu.onclick=()=>{showNav(!nav.classList.contains('open'));if(nav.classList.contains('open'))nav.querySelector('a').focus()};
document.addEventListener('click',e=>{if(!menu.contains(e.target))showNav(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))showNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){showNav(false);menu.focus()}
});
const links=[...nav.querySelectorAll('a')];
function markSection(){
  const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.33).pop();
  links.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',markSection,{passive:true});markSection();
const audit = document.querySelector('.audit');
const services = [...audit.querySelectorAll('input')];
const dollars = new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0});
function recalculate(){
  const canceled = services.reduce((sum,item)=>sum+(item.checked ? Number(item.value) : 0),0);
  audit.querySelector('s').hidden = canceled === 0;
  document.getElementById('bill').textContent = dollars.format(390-canceled);
  document.getElementById('savings').textContent = dollars.format(canceled*12);
}
audit.addEventListener('change',recalculate);
window.addEventListener('pageshow',recalculate);
recalculate();
let timer;
document.querySelector('#copy').onclick=async()=>{
  const address=document.querySelector('.email a'),notice=document.querySelector('#feedback');
  try{await navigator.clipboard.writeText(address.textContent);notice.textContent='Email address copied.'}
  catch{const range=document.createRange();range.selectNodeContents(address);getSelection().removeAllRanges();getSelection().addRange(range);notice.textContent='Email selected. Use Copy to save it.'}
  clearTimeout(timer);timer=setTimeout(()=>notice.textContent='',3500);
};
document.querySelectorAll(".screen").forEach(el=>new ResizeObserver(()=>el.style.setProperty("--zoom",el.clientWidth/1240)).observe(el))
