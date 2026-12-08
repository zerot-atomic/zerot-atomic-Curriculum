/* Lógica de la página. El contenido se edita en js/datos.js */
/* ---- Enlaces de contacto generados desde CONTACTO (js/datos.js) ---- */
function enlaces(){
  var c=CONTACTO,L=[];
  if(c.correo)L.push(['Correo','mailto:'+c.correo]);
  if(c.telefono)L.push(['Teléfono','tel:'+c.telefono]);
  if(c.whatsapp)L.push(['WhatsApp','https://wa.me/'+c.whatsapp,1]);
  if(c.github)L.push(['GitHub',c.github,1]);
  if(c.linkedin)L.push(['LinkedIn',c.linkedin,1]);
  return L.map(function(x){return '<a href="'+x[1]+'"'+(x[2]?' target="_blank" rel="noopener"':'')+'>'+x[0]+'</a>'}).join('');
}
document.getElementById('soc').innerHTML=enlaces();
document.getElementById('soc2').innerHTML=enlaces();
var big=document.getElementById('big');
if(CONTACTO.correo){big.href='mailto:'+CONTACTO.correo;big.textContent=CONTACTO.correo}else{big.hidden=true}

function chips(a){return '<div class="ch">'+a.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div>'}
function draw(cat){
  var h='';PROYECTOS.forEach(function(p){
    if(cat!=="todos"&&p.c.indexOf(cat)<0)return;
    h+='<article class="c'+(p.ft?' ft':'')+'"><div class="tag">'+p.m+'</div><h3>'+p.t+'</h3><ul>'+p.p.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'+chips(p.s)+(p.l?'<a class="l" href="'+p.l+'" target="_blank" rel="noopener">Ver repositorio</a>':'')+(p.l2?' <a class="l" href="'+p.l2+'" target="_blank" rel="noopener">'+(p.l2t||'Ver más')+'</a>':'')+'</article>';
  });
  document.getElementById('g').innerHTML=h||'<p class="none">No hay proyectos en esta categoría.</p>';
  document.querySelectorAll('#f button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===cat)});
}
var f=document.getElementById('f');
Object.keys(CAT).forEach(function(k){var b=document.createElement('button');b.type='button';b.dataset.c=k;b.textContent=CAT[k];b.onclick=function(){draw(k)};f.appendChild(b)});
draw('todos');
document.getElementById('sk').innerHTML=HABILIDADES.map(function(s){return '<div><h3>'+s[0]+'</h3>'+chips(s[1])+'</div>'}).join('');

var R=["backend","bases de datos","inteligencia artificial","apps móviles","videojuegos","DevOps"],i=0,r=document.getElementById('r');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){setInterval(function(){i=(i+1)%R.length;r.textContent=R[i]},2200)}

var A=[].slice.call(document.querySelectorAll('.links a')),S=[].slice.call(document.querySelectorAll('main section'));
function spy(){var y=scrollY+120,cur='';S.forEach(function(s){if(s.offsetTop<=y)cur='#'+s.id});A.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===cur)})}
addEventListener('scroll',spy,{passive:true});spy();

var root=document.documentElement;
try{var sv=localStorage.getItem('cv-theme');if(sv)root.setAttribute('data-theme',sv)}catch(e){}
document.getElementById('tb').onclick=function(){
  var c=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'),n=c==='dark'?'light':'dark';
  root.setAttribute('data-theme',n);try{localStorage.setItem('cv-theme',n)}catch(e){}
};
