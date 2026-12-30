const S=SITE,P=document.body.dataset.page,$=id=>document.getElementById(id);
document.documentElement.style.setProperty('--brand',S.colour);
document.title=S.name+' (demo)';
const link=(f,t,k)=>`<a href="${f}" ${P===k?'aria-current="page"':''}>${t}</a>`;
const cards=(list,qty)=>`<div class="grid">${list.map(i=>`<div class="card">${i.icon&&!i.photo?`<div class="icon" aria-hidden="true">${i.icon}</div>`:''}${i.photo?`<img src="${i.photo}" alt="${i.name}">`:''}<h3>${i.name}</h3><p>${i.text}</p>${i.price?`<b>₹${i.price}</b>`:''}${qty?`<label>Quantity<input type="number" min="0" value="0" data-n="${i.name}"></label>`:''}</div>`).join('')}</div>`;
let main='';
if(P==='home')main=`<section class="hero"><h1>${S.tagline}</h1><p>${S.intro}</p><a class="btn" href="contact.html">${S.action}</a><a class="btn ghost" href="items.html">View ${S.listTitle.toLowerCase()}</a><img class="art" src="${S.art}" alt=""></section><h2>${S.listTitle}</h2>${cards(S.items.slice(0,3))}<h2>Why choose us</h2><div class="grid">${S.why.map(t=>`<div class="card">${t}</div>`).join('')}</div>`;
if(P==='items')main=`<h1>${S.listTitle}</h1>${cards(S.items,S.quantities)}<button class="btn" id="go">${S.quantities?'Send enquiry':'Ask a question'}</button><p id="out" role="status"></p>`;
if(P==='contact')main=`<h1>${S.action}</h1><label>Your name<input id="n"></label><label>Date<input type="date" id="d"></label><label>${S.question}<select id="s">${S.options.map(o=>`<option>${o}</option>`).join('')}</select></label><button class="btn" id="go">Send on WhatsApp</button><p id="out" role="status"></p><h2>Visit us</h2><p>${S.address}<br>${S.hours}</p>`;
document.body.innerHTML=`<div class="demo">Demo with made-up details, by OpenDoor Web</div><div class="w"><nav><span class="logo"><img src="${S.logo}" alt="">${S.name}</span>${link('index.html','Home','home')}${link('items.html',S.listTitle,'items')}${link('contact.html','Contact','contact')}</nav><main>${main}</main></div>`;
function send(t){if(S.whatsapp)location.href='https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(t);else $('out').textContent='Demo message:\n'+t}
if($('d'))$('d').min=new Date().toLocaleDateString('en-CA');
if($('go'))$('go').onclick=()=>{
if(P==='contact'){const d=$('d').value;if(!$('n').value.trim()||!d||d<$('d').min){$('out').textContent='Enter your name and an upcoming date.';return}send(`Hello ${S.name}, I am ${$('n').value.trim()}. ${$('s').value}, on ${d.split('-').reverse().join('/')}.`)}
else{const q=[...document.querySelectorAll('[data-n]')].filter(e=>+e.value>0).map(e=>e.value+' × '+e.dataset.n);if(S.quantities&&!q.length){$('out').textContent='Add a quantity to at least one product.';return}send(`Hello ${S.name}, `+(S.quantities?'please share your price for: '+q.join(', '):'I have a question.'))}};

document.querySelector('nav').insertAdjacentHTML('afterend','<div class="themes">Theme '+S.themes.map((c,i)=>`<button style="background:linear-gradient(135deg,${c.join()})" data-c="${i}" aria-label="Colour theme ${i+1}"></button>`).join('')+'</div>');
const paint=i=>S.themes[i]&&['--brand','--c2','--c3'].forEach((v,n)=>document.documentElement.style.setProperty(v,S.themes[i][n]));
paint(0);
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{paint(b.dataset.c);try{localStorage.setItem(S.name,b.dataset.c)}catch(e){}});
try{const c=localStorage.getItem(S.name);if(c)paint(c)}catch(e){}
document.querySelector('main').insertAdjacentHTML('beforeend',(S.phone?`<a class="btn" href="tel:${S.phone}">Call us</a> `:'')+`<a class="btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.address)}" target="_blank" rel="noopener">Get directions</a>`);
if(P!=='contact')document.body.insertAdjacentHTML('beforeend','<a class="btn fab" href="contact.html">💬 Enquire</a>');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('main>h2,main>label,main>.btn,main>details,.card,.story,.band').forEach(el=>{el.classList.add('rv');io.observe(el)})}
document.body.insertAdjacentHTML('afterbegin','<div id="bar"></div>');
addEventListener('scroll',()=>{$('bar').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'},{passive:true});
const h=document.querySelector('.hero h1');if(h){const w=S.tagline.split(' ');h.innerHTML=w.slice(0,-2).join(' ')+' <em>'+w.slice(-2).join(' ')+'</em>'}
if(P==='home'){const g=document.querySelectorAll('.grid');g[g.length-1].classList.add('why');g[g.length-1].insertAdjacentHTML('afterend',`<section class="band"><h2>Begin with a conversation</h2><p>Tell us what you need and we will reply on WhatsApp.</p><a class="btn" href="contact.html">${S.action}</a></section>`)}
if(P==='home'){const band=document.querySelector('.band'),first=document.querySelector('.hero');
first.insertAdjacentHTML('afterend',`<section class="story"><h2>${S.story[0]}</h2><p>${S.story[1]}</p><img src="${S.art}" alt=""></section>`);
band.insertAdjacentHTML('beforebegin',`<h2>How it works</h2><div class="grid why">${S.steps.map(t=>`<div class="card">${t}</div>`).join('')}</div>`);
band.insertAdjacentHTML('afterend',`<h2>Questions people ask</h2>${S.faqs.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}<h2>Visit us</h2><p>${S.address}<br>${S.hours}</p>`)}
document.querySelector('.w').insertAdjacentHTML('beforeend',`<footer><h3>${S.name}</h3><p>${S.intro}</p><p><a href="index.html">Home</a> &nbsp; <a href="items.html">${S.listTitle}</a> &nbsp; <a href="contact.html">Contact</a></p></footer>`);
const f=document.querySelector('.fab');if(f){f.textContent='💬';f.setAttribute('aria-label','Enquire')}

if(P==='home'){const story=document.querySelector('.story'),band=document.querySelector('.band');
story.insertAdjacentHTML('beforebegin',`<div class="stats">${[[S.items.length,S.listTitle],[S.steps.length,'Easy steps'],[3,'Colour themes'],['1 tap','To enquire']].map(x=>`<div><b>${x[0]}</b><br>${x[1]}</div>`).join('')}</div>`);
band.insertAdjacentHTML('beforebegin',`<h2>Gallery</h2><div class="gal">${[1,2,3,4,5,6].map(n=>`<figure><img src="${(S.photos||[])[n-1]||S.art}" alt=""><figcaption>${(S.photos||[])[n-1]?'':'Your photo '+n}</figcaption></figure>`).join('')}</div>
<h2>Two ways to start</h2><div class="grid"><div class="card"><h3>Visit in person</h3><p>${S.address}<br>${S.hours}</p><a class="btn" href="contact.html">${S.action}</a></div><div class="card"><h3>Start from home</h3><p>Send your questions first and plan the next step.</p><a class="btn" href="contact.html">Send a message</a></div></div>`);
band.innerHTML=`<h2>Send an enquiry</h2><p>Fill in two details to prepare your message.</p><label>Your name<input id="hn"></label><label>${S.question}<select id="hs">${S.options.map(o=>`<option>${o}</option>`).join('')}</select></label><button class="btn" id="hgo">Continue on WhatsApp</button><p id="out" role="status"></p>`;
$('hgo').onclick=()=>{const n=$('hn').value.trim();if(!n){$('out').textContent='Enter your name.';return}send(`Hello ${S.name}, I am ${n}. ${$('hs').value}.`)};
band.insertAdjacentHTML('afterend',`<h2>What customers say</h2><p>Sample spaces. Add real reviews with permission.</p><div class="slide">${[1,2,3].map(n=>`<blockquote>Customer review ${n} goes here.<br><small>Customer name</small></blockquote>`).join('')}</div>`);
document.querySelectorAll('.stats,.gal figure,.slide').forEach(e=>{e.classList.add('rv');if('IntersectionObserver' in window){new IntersectionObserver((a,o)=>{if(a[0].isIntersecting){e.classList.add('on');o.disconnect()}}).observe(e)}else e.classList.add('on')});
document.querySelectorAll('main>h2,main>div>.card').forEach(e=>{if(!e.classList.contains('rv'))e.classList.add('on')})}

document.body.insertAdjacentHTML('beforeend','<dialog id="pv"><img alt=""><h3></h3><p></p><button class="btn">Close</button></dialog>');
const pv=$('pv');pv.querySelector('button').onclick=()=>pv.close();
document.querySelectorAll('.card>img').forEach(im=>{const i=S.items.find(x=>x.name===im.alt),b=document.createElement('button');b.className='btn peek';b.textContent='Preview';im.parentElement.append(b);
im.onclick=b.onclick=()=>{pv.querySelector('img').src=i.photo;pv.querySelector('img').alt=i.name;pv.querySelector('h3').textContent=i.name;pv.querySelector('p').textContent=i.text+(i.price?' · ₹'+i.price:'');pv.showModal()}});
document.querySelectorAll('.gal figure').forEach((f,n)=>{const i=S.items[n];if(i)f.querySelector('figcaption').textContent=i.name;else f.remove()});

if(P==='home'){const main=document.querySelector('main');let box=null,n=0;
const colours=[['#e9b949','#231a05'],['#1f4d3a','#f6f1e4'],['#f3d9cf','#3a1710'],['#22315c','#f4efe3'],['#a63d2a','#fff7ee'],['#dfe8d8','#1c2a18']];
[...main.children].forEach(el=>{if(!el.isConnected||el.matches(".hero,.stats,.slide"))return;if(el.matches('h2')&&el.textContent==='What customers say'){el.nextElementSibling.remove();el.remove();return}
if(el.matches('h2,.story,.band')){box=document.createElement('div');box.className='blk';const c=colours[n++%colours.length];box.style.setProperty('--b',c[0]);box.style.setProperty('--f',c[1]);el.before(box)}
if(box)box.append(el)})}
if(!(S.photos||[]).length){const g=document.querySelector('.gal');if(g)g.closest('.blk').remove()}
['--brand','--c2','--c3'].forEach(v=>document.documentElement.style.setProperty(v,'#7a5a10'));
let prev='#fffdf8';document.querySelectorAll('.blk').forEach((b,i)=>{const c=['#f8edd1','#fffdf8','#efdcaa','#ffffff'][i%4];b.style.setProperty('--p',prev);b.style.setProperty('--b',c);b.style.setProperty('--f','#2e2411');prev=c});
const foot=document.querySelector('footer');if(foot)foot.style.marginTop='0';

['--brand','--c2','--c3'].forEach(v=>document.documentElement.style.setProperty(v,'#8a3f1d'));
let last='#f3ece2';document.querySelectorAll('.blk').forEach((b,i)=>{const c=['#e8d9c4', '#f3ece2', '#d9c3a8', '#dfe0dc'][i%4];b.style.setProperty('--p',last);b.style.setProperty('--b',c);b.style.setProperty('--f','#2a211c');last=c});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const parts=[...document.querySelectorAll('.hero,.blk')];let wait=false;
const clamp=x=>Math.max(0,Math.min(1,x));
const fade=()=>{wait=false;const H=innerHeight,end=scrollY+H>=document.documentElement.scrollHeight-4;
parts.forEach(s=>{const r=s.getBoundingClientRect(),enter=end?1:clamp((H-r.top-60)/(H*.35)),leave=clamp((r.bottom-60)/(H*.4)),v=Math.min(enter,leave);
[...s.children].forEach((el,n)=>{el.style.opacity=.12+.88*v;el.style.translate='0 '+(1-enter)*(30+n*14)+'px'})})};
const ask=()=>{if(!wait){wait=true;requestAnimationFrame(fade)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);fade()}

// Full-screen sections on the home page, one at a time
if(P==='home'&&'IntersectionObserver' in window){
const panes=[...document.querySelectorAll('.hero,.blk')],hero=panes[0];
const size=()=>{const t=hero.getBoundingClientRect().top+scrollY;hero.style.scrollMarginTop=t+'px';hero.style.minHeight=(innerHeight-t)+'px'};
size();addEventListener('resize',size);
document.documentElement.classList.add('snap');
const seen=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)),{rootMargin:'-25% 0px -25% 0px'});
panes.forEach(p=>{p.classList.add('pane');seen.observe(p)})}
