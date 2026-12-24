{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const age=$('#age');let ok=false;
try{ok=Number(localStorage.getItem('jnr-18'))>Date.now()-30*864e5}catch(e){}
if(age&&!ok){age.hidden=false;document.body.style.overflow='hidden';$('#age-si').focus();
const main=$$('body>:not(#age):not(script)');main.forEach(e=>e.inert=true);
$('#age-si').onclick=()=>{try{localStorage.setItem('jnr-18',Date.now())}catch(e){}age.hidden=true;document.body.style.overflow='';main.forEach(e=>e.inert=false)}}
const b=$('.burger'),n=$('#menu');
b.onclick=()=>{const o=n.classList.toggle('on');b.setAttribute('aria-expanded',o)};
const q=$('#q');
if(q){const chips=$$('.chips button'),secs=$$('.sab section'),out=$('#cnt');let fam='';
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const rows=$$('.row').map(e=>[e,norm(e.textContent)]);
const run=()=>{const t=norm(q.value.trim());let c=0;
for(const [e,x] of rows){const v=x.includes(t)&&(!fam||e.parentNode.id===fam);e.hidden=!v;c+=v}
secs.forEach(s=>s.hidden=!$('.row:not([hidden])',s));out.textContent=c?c+(c===1?' sabor':' sabores'):'No hay ningún sabor con esa búsqueda. Prueba con otra fruta o borra el filtro.'};
const set=f=>{fam=f;chips.forEach(k=>k.setAttribute('aria-pressed',k.dataset.f===f));run()};
chips.forEach(k=>k.onclick=()=>set(k.dataset.f));q.oninput=run;
const h=()=>{const f=decodeURIComponent(location.hash.slice(1));if(f.startsWith('q=')){q.value=f.slice(2);set('')}else set(chips.some(k=>k.dataset.f===f)?f:'')};
addEventListener('hashchange',h);h()}
}
