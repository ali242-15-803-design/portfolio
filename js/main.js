// Shared script for all pages
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;
$('#year').textContent=new Date().getFullYear();

// Theme (remembered between pages)
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};

// Mobile menu
const nav=$('#nav'),menu=$('#menu');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=()=>setMenu(false);
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// Scroll to top
addEventListener('scroll',()=>$('#top').classList.toggle('show',scrollY>400));
$('#top').onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});

// Placeholder for missing images
$$('.ph img').forEach(i=>{const miss=()=>{i.parentElement.classList.add('missing');i.remove()};i.complete&&!i.naturalWidth?miss():i.onerror=miss});

// Reveal on scroll
if('IntersectionObserver' in window && !calm){root.classList.add('js');const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),o.unobserve(e.target))),{threshold:.05});$$('.reveal').forEach(el=>o.observe(el))}

// Highlight "Career Goals" when that section is opened
const goal=()=>{if(location.hash==='#goals')$$('#nav a').forEach(a=>a.classList.toggle('active',a.hash==='#goals'))};
addEventListener('hashchange',goal);goal();

// Typing effect
const typed=$('#typed');
if(typed&&!calm){const w=['Data Science','Machine Learning','Artificial Intelligence','Data Analysis'];let i=0,n=0,d=1;
(function tick(){typed.textContent=w[i].slice(0,n+=d);let t=d>0?90:45;if(n===w[i].length){d=-1;t=1400}else if(n===0){d=1;i=(i+1)%w.length}setTimeout(tick,t)})()}

// Particles
const c=$('#particles');
if(c&&!calm){const x=c.getContext('2d');let p=[];const size=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;p=Array.from({length:Math.min(60,c.width/20)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,a:Math.random()-.5,b:Math.random()-.5}))};
size();addEventListener('resize',size);
(function draw(){x.clearRect(0,0,c.width,c.height);x.fillStyle='#06B6D488';p.forEach(q=>{q.x=(q.x+q.a*.4+c.width)%c.width;q.y=(q.y+q.b*.4+c.height)%c.height;x.beginPath();x.arc(q.x,q.y,2,0,7);x.fill()});requestAnimationFrame(draw)})()}

// Project filter and modal
$$('[data-filter]').forEach(b=>b.onclick=()=>{let shown=0;$$('[data-filter]').forEach(o=>o.setAttribute('aria-pressed',o===b));$$('.project').forEach(card=>{const ok=b.dataset.filter==='all'||card.dataset.cat.split(' ').includes(b.dataset.filter);card.hidden=!ok;card.style.display=ok?'':'none';shown+=ok});$('#empty').hidden=shown>0});
const modal=$('#modal');
$$('.details').forEach(b=>b.onclick=()=>{$('#m-title').textContent=b.parentElement.querySelector('h3').textContent;$('#m-text').textContent=b.dataset.detail;const g=$('#m-git');g.hidden=!b.dataset.github;g.style.display=g.hidden?'none':'';if(b.dataset.github)g.href=b.dataset.github;modal.showModal()});
if(modal){$('#m-close').onclick=()=>modal.close();modal.onclick=e=>{if(e.target===modal)modal.close()}}

// CV check (only possible on a web server, not on file://)
if(location.protocol.startsWith('http'))$$('a.cv').forEach(a=>a.addEventListener('click',async e=>{e.preventDefault();let ok=false;try{ok=(await fetch(a.href,{method:'HEAD'})).ok}catch(_){}
if(ok){const l=document.createElement('a');l.href=a.href;l.download='Ali_Azher_CV.pdf';l.click()}else{const t=$('#toast');t.textContent='CV not found. Add your file as assets/Ali_Azher_CV.pdf';t.style.display='block';setTimeout(()=>t.style.display='none',5000)}}));

// Contact form: validate, then open the email app
const form=$('#form');
if(form)form.onsubmit=e=>{e.preventDefault();let first;const v={};
['name','email','subject','message'].forEach(id=>{const f=$('#'+id);v[id]=f.value.trim();let m='';if(!v[id])m='Please fill in this field.';else if(id==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v[id]))m='Enter a valid email address.';else if(id==='message'&&v[id].length<10)m='Write at least 10 characters.';f.setAttribute('aria-invalid',!!m);f.parentElement.querySelector('small').textContent=m;if(m&&!first)first=f});
if(first){first.focus();return}
location.href=`mailto:ali242-15-803@diu.edu.bd?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(v.message+'\n\nFrom: '+v.name+' ('+v.email+')')}`;
$('#status').textContent='Not sent yet. Press Send in your email app. If nothing opened, email ali242-15-803@diu.edu.bd directly.'};
