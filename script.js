/* =====================================================================
   EDIT YOUR CONTENT HERE
   - ME: your details.  - PROJ: one line per project (add / remove / replace freely).
   - folder must match an id in FOLD.  - imgs: preview images in images/ (first one is the main preview).  - url: adds the link button.  - leave process/research/outcome empty
     and the project shows "file under construction" until you fill them in.
   ===================================================================== */
const ME={name:'Meharr Baalyan',email:'hello@example.com',linkedin:'https://www.linkedin.com/in/-meharrbaalyan',github:'https://github.com/meharrbaalyan',portrait:''/* e.g. 'images/portrait.jpg' */};
const FOLD=[
 {id:'bag',name:'What\'s In My Bag Website',c:'#ff9d6b',pos:'left:3%;top:26%'},
 {id:'nightof',name:'Night Of App Concept',c:'#f0a6b8',pos:'left:3%;top:48%'},
 {id:'fred',name:'Fred again.. Tour Website',c:'#7f9fc4',pos:'right:3%;top:4%'},
 {id:'sun',name:'Sunflowers (Copy Cat)',c:'#f2c230',pos:'right:3%;top:48%'},
 {id:'day',name:'A Day, Itemized',c:'#a58bd6',pos:'right:16%;top:38%'}
];
/* Each project = one desktop folder. Clicking it opens: preview image, short description, button to the live site.
   Put your screenshots in an images/ folder next to this file (file names below). If an image is missing, a coloured placeholder shows instead. */
const PROJ=[
 {id:'bag',folder:'bag',title:'What\'s In My Bag Website',type:'browser',color:'#ff6a2b',imgs:['images/tray-1.jpg','images/tray-2.jpg','images/tray-3.jpg'],url:'https://meharrbaalyan.github.io/Project2.redo.interactionlab/index.html',
  desc:'What\'s in my bag, told as an airport security checkpoint. Ten carry-on objects ride a conveyor bin and each one is screened as CLEARED, INSPECT or REMOVE.'},
 {id:'nightof',folder:'nightof',title:'Night Of App Concept',type:'browser',color:'#c9365a',imgs:['images/grwm-1.jpg'],btn:'Open the prototype ↗',
  url:'https://www.figma.com/proto/6vKeqEIceuz0gdct3XBFKb/Untitled?node-id=5-2&p=f&t=mS5A7V4CVucmXMIY-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A2&show-proto-sidebar=1',
  desc:'A Get Ready With Me app concept for planning a night out. You have two hours and one night, and the app helps you figure it out.'},
 {id:'fred',folder:'fred',title:'Fred again.. Tour Website',type:'browser',color:'#1a6bff',imgs:['images/fred-1.jpg','images/fred-2.jpg'],url:'https://meharrbaalyan.github.io/Fred-again-posters/',
  desc:'An interactive tour poster for Fred again..\'s Places We\'ve Never Been Tour. The poster is a DJ deck: tap a city to drop a beat and drag the wheels to scratch.'},
 {id:'sun',folder:'sun',title:'Sunflowers (Copy Cat)',type:'browser',color:'#f2c230',imgs:['images/sunflowers-1.jpg'],url:'https://meharrbaalyan.github.io/Copycat/',
  desc:'For the Copy Cat assignment, I recreated the artwork Sunflowers as a web page, using HTML and CSS.'},
 {id:'day',folder:'day',title:'A Day, Itemized',type:'browser',color:'#f4719b',imgs:['images/day-2.jpg','images/day-1.jpg'],url:'https://meharrbaalyan.github.io/final/',
  desc:'A day told through the things bought in it. Pay at the card machine with your PIN, and each receipt prints as the day goes on.'}
];
const TRASH=['logo_v1_FINAL_final2.png','lamp_idea_7.sketch','pink_everything.psd','unused_cover_BAD.ai'];

/* ===================== desktop engine ===================== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mob=()=>matchMedia('(max-width:720px)').matches;
const mk=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const FN=Object.fromEntries(FOLD.map(f=>[f.id,f.name]));
const ink='#1d1d1f',S=(b,c)=>`<svg viewBox="0 0 32 28" shape-rendering="crispEdges">${b}</svg>`;
const st=`stroke="${ink}" stroke-width="2"`;
const ICO={
 folder:c=>S(`<path d="M2 5h10l3 3h15v17H2z" fill="${c}" ${st}/><path d="M2 11h28" ${st}/>`),
 doc:c=>S(`<path d="M8 1h12l6 6v20H8z" fill="#fffdf6" ${st}/><path d="M20 1v6h6" fill="${c}" ${st}/><path d="M12 13h10M12 17h10M12 21h6" ${st}/>`),
 mail:c=>S(`<rect x="2" y="5" width="28" height="19" fill="${c}" ${st}/><path d="M2 6l14 10L30 6" fill="none" ${st}/>`),
 pc:c=>S(`<rect x="5" y="2" width="22" height="18" rx="2" fill="${c}" ${st}/><rect x="8" y="5" width="16" height="10" fill="#fffdf6" stroke="${ink}"/><path d="M16 20v4M10 26h12" ${st}/>`),
 trash:c=>S(`<path d="M7 8h18l-2 18H9z" fill="${c}" ${st}/><path d="M5 8h22M12 4h8v4h-8z" fill="${c}" ${st}/><path d="M13 12v11M19 12v11" ${st}/>`),
 warn:c=>S(`<path d="M2 5h10l3 3h15v17H2z" fill="${c}" ${st}/><path d="M16 12v7M16 22v1.5" stroke="#fff" stroke-width="3"/>`)
};
const ICONS=[
 ...FOLD.map(f=>({n:f.name,o:'folder:'+f.id,h:ICO.folder(f.c),pos:f.pos})),
 {n:'MY FILES',o:'files',h:`<div class="phs"><img src="images/tray-1.jpg" alt=""><img src="images/fred-2.jpg" alt=""></div>`,pos:'left:15%;top:6%'},
 {n:'THIS COMPUTER',o:'pc',h:ICO.pc('#6f8fb3'),pos:'left:15%;top:62%'}
];
$('#icons').innerHTML=ICONS.map(i=>`<div class="ic" tabindex="0" role="button" data-open="${i.o}" style="${i.pos}">${i.h}<span>${i.n}</span></div>`).join('');

/* windows */
const wins={};let z=10,cnt=0;
function openWin(o){
  let el=wins[o.id];if(el){restore(el);focus(el);return el}
  el=mk(`<div class="win${mob()?' m':''}"><div class="tb"><div class="dots"><button class="d r" aria-label="Close"></button><button class="d y" aria-label="Minimize"></button><button class="d g" aria-label="Expand"></button></div><h3>${o.title}</h3></div><div class="wb">${o.html}</div>${o.fixed?'':'<div class="rz"></div>'}</div>`);
  el.dataset.id=o.id;el.dataset.title=o.title;
  const W=$('#wins'),vw=W.clientWidth,vh=W.clientHeight;
  if(!mob()){const w=Math.min(o.w||560,vw-16),h=Math.min(o.h||400,vh-16),k=(cnt++%7)*26;
    Object.assign(el.style,{width:w+'px',height:h+'px',left:Math.max(8,(vw-w)/2-60+k)+'px',top:Math.max(8,(vh-h)/2-40+k)+'px'})}
  W.appendChild(el);wins[o.id]=el;
  const b=mk(`<button class="tk" data-id="${o.id}">${o.title}</button>`);$('#tasks').appendChild(b);
  focus(el);return el;
}
const tk=id=>$(`.tk[data-id="${id}"]`);
function focus(el){el.style.zIndex=++z;$$('.tk').forEach(t=>t.classList.toggle('on',t.dataset.id===el.dataset.id))}
function restore(el){el.classList.remove('min');tk(el.dataset.id)?.classList.remove('mn')}
function minimize(el){el.classList.add('min');tk(el.dataset.id)?.classList.add('mn');tk(el.dataset.id)?.classList.remove('on')}
function closeWin(el){delete wins[el.dataset.id];tk(el.dataset.id)?.remove();el.classList.add('closing');setTimeout(()=>el.remove(),200)}
function toggleMax(el){const d=el.dataset;if(el.classList.contains('max')){el.classList.remove('max')}else{el.classList.add('max')}}
function drag(e,fn){const el=e.target.closest('.win'),s={x:e.clientX,y:e.clientY,l:el.offsetLeft,t:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight};
  const mv=ev=>fn(el,ev.clientX-s.x,ev.clientY-s.y,s),up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);e.preventDefault()}
$('#wins').addEventListener('pointerdown',e=>{
  const el=e.target.closest('.win');if(!el)return;focus(el);
  if(mob()||el.classList.contains('max'))return;
  if(e.target.closest('.rz'))drag(e,(w,dx,dy,s)=>{w.style.width=Math.max(290,s.w+dx)+'px';w.style.height=Math.max(170,s.h+dy)+'px'});
  else if(e.target.closest('.tb')&&!e.target.closest('.d'))drag(e,(w,dx,dy,s)=>{w.style.left=s.l+dx+'px';w.style.top=Math.max(0,s.t+dy)+'px'});
});
$('#wins').addEventListener('click',e=>{const el=e.target.closest('.win');if(!el)return;
  if(e.target.closest('.d.r'))closeWin(el);else if(e.target.closest('.d.y'))minimize(el);else if(e.target.closest('.d.g'))toggleMax(el);
  const th=e.target.closest('.thumbs img');if(th){$$('.thumbs img',el).forEach(i=>i.classList.toggle('on',i===th));$('.hero-img',el).src=th.dataset.src}});
$('#tasks').addEventListener('click',e=>{const b=e.target.closest('.tk');if(!b)return;const el=wins[b.dataset.id];if(!el)return;
  if(el.classList.contains('min')){restore(el);focus(el)}else if(+el.style.zIndex===z)minimize(el);else focus(el)});
$('#sd').onclick=()=>{const a=Object.values(wins),any=a.some(w=>!w.classList.contains('min'));a.forEach(w=>any?minimize(w):restore(w))};

/* opening things */
const fileCard=p=>`<div class="fi" tabindex="0" data-open="proj:${p.id}"><div class="th">${cover(p)}</div><b>${p.title}</b></div>`;
const dk=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000<130?'#fff':'#1d1d1f'};
const ini=s=>s.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const cover=p=>p.imgs?`<img data-pid="${p.id}" src="${p.imgs[0]}" alt="">`:`<div class="gen" style="--c:${p.color};color:${dk(p.color)}"><span>${ini(p.title)}</span><em>${p.title}</em></div>`;
function projectView(p){const im=p.imgs||[];
  return`<div class="pvw">${hero(p)}${im.length>1?`<div class="thumbs">${im.map((x,i)=>`<img src="${x}" data-src="${x}" class="${i?'':'on'}" alt="" onerror="this.style.display='none'">`).join('')}</div>`:''}
  <div class="info"><h1>${p.title}</h1><p>${p.desc}</p>${p.url?`<a class="bt" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.btn||'Visit website ↗'}</a>`:''}</div></div>`}
function openFolder(id){const p=PROJ.find(x=>x.id===id);if(!p)return;
  openWin({id:'f:'+id,title:p.title,w:620,h:620,html:projectView(p)})}
function files(){openWin({id:'files',title:'My Files/',w:680,h:480,html:`<div class="path">Meharr HD ▸ everything · ${PROJ.length} items</div><div class="fg">${PROJ.map(fileCard).join('')}</div>`})}
const sec=(h,t)=>t?`<div class="sec"><h4>${h}</h4><p>${t}</p></div>`:'';
function hero(p){const src=p.imgs&&p.imgs[0],nar=p.portrait?' narrow':'',
  img=src?`<img class="hero-img" data-pid="${p.id}" src="${src}" alt="${p.title}">`:`<div class="hero-img gen big" style="--c:${p.color};color:${dk(p.color)}"><span>${ini(p.title)}</span><em>${p.title}</em></div>`;
  if(p.type==='browser')return`<div class="frame browser${nar}"><div class="url"><i></i><i></i><i></i><span>${(p.url||'preview').replace(/^https?:\/\//,'').split('?')[0]}</span></div>${img}</div>`;
  if(p.type==='pdf')return`<div class="frame pdf${nar}"><div class="pb"><span>${p.title}</span><span>page 1</span></div><div class="pg">${img}</div></div>`;
  if(p.type==='zine')return`<div class="frame zine${nar}">${img}</div>`;
  return`<div class="frame image${nar}">${img}<div class="cap">${p.title}</div></div>`}
function caseStudy(p){const im=p.imgs||[];
  return`<div class="cs"><div class="pv">${hero(p)}${im.length>1?`<div class="thumbs">${im.map((s,i)=>`<img src="${s}" data-src="${s}" class="${i?'':'on'}" alt="">`).join('')}</div>`:''}</div>
  <div class="tx"><h1>${p.title}</h1>${p.sub?`<div class="role">${p.sub}</div>`:''}<p>${p.desc}</p>${p.url?`<a class="bt" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.btn||'Visit website ↗'}</a>`:''}</div></div>`}
function dialog(id,title,msg,btns){const el=openWin({id,title,w:380,h:210,fixed:1,html:`<div class="dlg"><div class="ex">!</div><p>${msg}</p><div class="bts">${btns.map((b,i)=>`<button class="bt" data-b="${i}">${b.t}</button>`).join('')}</div></div>`});
  $$('[data-b]',el).forEach(b=>b.onclick=()=>{closeWin(el);btns[b.dataset.b].fn&&btns[b.dataset.b].fn()})}
function openProject(id){openFolder(id)}
function about(){const photo=ME.portrait?`<img src="${ME.portrait}" alt="Portrait of ${ME.name}">`:`<svg viewBox="0 0 30 40" style="width:100%;height:100%" shape-rendering="crispEdges"><circle cx="15" cy="16" r="7" fill="#f1ead8" ${st}/><path d="M3 40c0-10 5-14 12-14s12 4 12 14z" fill="#f1ead8" ${st}/></svg><small>portrait.jpg goes here</small>`;
  openWin({id:'about',title:'About Me.doc',w:720,h:540,html:`<div class="ab"><div><div class="pt">${photo}</div></div><div>
  <h1>${ME.name}</h1><div class="role">DESIGNER · PARSONS SCHOOL OF DESIGN</div>
  <p>Hi, I'm Meharr! I design things you can poke at, somewhere between a logo, a website and an object you can hold. I'm a student at Parsons, and I work across brand, interaction and product.</p>
  <p>I'm drawn to everyday things and overlooked documents, like receipts, airport signs and the contents of a bag, and I like turning them into experiences. I've spent a few summers interning at design, eyewear, architecture and manufacturing teams in New Delhi and New York.</p>
  <h5>CREATIVE INTERESTS</h5><div class="tags"><span>Brand identity</span><span>Interaction</span><span>Eyewear</span><span>Fashion + wellness brands</span><span>Everyday objects</span></div>
  <h5>DESIGN SKILLS</h5><div class="tags"><span>Branding</span><span>Marketing</span><span>Web design</span><span>HTML · CSS · JavaScript</span></div>
  <h5>SOFTWARE</h5><div class="tags"><span>Illustrator</span><span>InDesign</span><span>Photoshop</span><span>Figma</span></div>
  <h5>LANGUAGES</h5><div class="tags"><span>English</span><span>Hindi</span></div>
  <h5>SAY HELLO</h5><p><a href="mailto:${ME.email}">${ME.email}</a><br><a href="${ME.linkedin}" target="_blank" rel="noopener">LinkedIn</a> · <a href="${ME.github}" target="_blank" rel="noopener">GitHub</a></p></div></div>`})}
function contact(){openWin({id:'contact',title:'Mail',w:640,h:420,html:`<div class="mail"><aside><div><b>● INBOX (1)</b>Meharr<br>Thanks for stopping by!</div></aside><section><div class="kick">FROM: ${ME.name}</div><h2>Thanks for stopping by!</h2><p>If something here caught your eye, I'd love to hear from you. I'm happy to talk about projects, collaborations or internships.</p><p><a class="bt" href="mailto:${ME.email}">Write an email</a><a class="bt" href="${ME.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a><a class="bt" href="${ME.github}" target="_blank" rel="noopener">GitHub ↗</a></p></section></div>`})}
function pc(){openWin({id:'pc',title:'About This Computer',w:460,h:340,html:`<div class="pcl"><p style="margin-bottom:10px;font-size:1rem">This is my little creative computer. Everything on the desktop is mine: one folder for each project. Open a folder to see the site and visit it.</p><b>SYSTEM</b>MeharrOS 1.0<br><b>DESIGNER</b>${ME.name}<br><b>MEMORY</b>${PROJ.length} projects<br><b>STORAGE</b>lots of sketches<br><b>TIP</b>double-click anything</div>`})}
function trash(){openWin({id:'trash',title:'Trash/',w:520,h:340,html:`<div class="path">Discarded sketches and unused ideas · ${TRASH.length} items</div><div class="fg">${TRASH.map((t,i)=>`<div class="fi" tabindex="0" data-toast="That one stays deleted.|${t}"><div class="th"><svg class="sk" viewBox="0 0 100 60" style="height:100%;margin:0" preserveAspectRatio="none"><path d="M${8+i*3} 40 Q30 ${5+i*9} 50 35 T92 ${20+i*6}" fill="none" stroke="${ink}" stroke-width="2"/><path d="M10 52 L${40+i*8} 14 M${50-i*4} 50 L90 ${30-i*3}" fill="none" stroke="#e8553f" stroke-width="2"/></svg></div><b>${t}</b></div>`).join('')}</div><p style="padding:0 16px 16px"><button class="bt" data-toast="Can't empty: they're sentimental.|Trash">Empty Trash</button></p>`})}
function secret(){openWin({id:'secret',title:'DO NOT OPEN',w:420,h:260,fixed:1,html:`<div class="sx"><h2>I SAID DO NOT OPEN!</h2><p>Okay, fine. You found the secret folder. Fun fact: this entire desktop is a single web page.</p><div><button class="bt" data-s="boom">Do it again</button></div></div>`});confetti()}
function openT(t){const[k,v]=t.split(':');({folder:()=>openFolder(v),proj:()=>openProject(v),about,contact,files,pc,trash,secret})[k]?.()}

/* clicks: single click selects, double click opens (a tap opens on touch) */
let moved=false;
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-open]');
  if(t){if(moved){moved=false;return}$$('.sel').forEach(x=>x.classList.remove('sel'));t.classList.add('sel');if(mob()||e.pointerType==='touch')openT(t.dataset.open);return}
  const ts=e.target.closest('[data-toast]');if(ts){const[a,b]=ts.dataset.toast.split('|');notify(b,a);return}
  const s=e.target.closest('[data-s]');if(s){const k=s.dataset.s;$('#sm').classList.remove('on');k==='boom'?confetti():k==='restart'?restart():openT(k==='files'?'files':k);return}
  if(!e.target.closest('#start'))$('#sm').classList.remove('on');
  if(!e.target.closest('.ic,.fi'))$$('.sel').forEach(x=>x.classList.remove('sel'));
});
document.addEventListener('dblclick',e=>{const t=e.target.closest('[data-open]');if(t)openT(t.dataset.open)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'){const t=e.target.closest&&e.target.closest('[data-open]');if(t)openT(t.dataset.open)}});
$('#start').onclick=()=>$('#sm').classList.toggle('on');

/* drag desktop icons around */
$('#icons').addEventListener('pointerdown',e=>{const ic=e.target.closest('.ic');moved=false;if(!ic||mob())return;
  const dr=$('#desk').getBoundingClientRect(),r=ic.getBoundingClientRect(),ox=e.clientX-r.left,oy=e.clientY-r.top;let sx=e.clientX,sy=e.clientY,on=false;
  const mv=ev=>{if(!on&&Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;if(!on){on=true;moved=true;Object.assign(ic.style,{right:'auto',bottom:'auto'})}
    ic.style.left=Math.min(dr.width-112,Math.max(0,ev.clientX-dr.left-ox))+'px';ic.style.top=Math.min(dr.height-80,Math.max(0,ev.clientY-dr.top-oy))+'px'};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});

/* extras */
let ntT;function notify(title,msg,fn){const n=$('#nt');$('b',n).textContent=title;$('span',n).textContent=msg||'';n.onclick=()=>{n.classList.remove('on');fn&&fn()};n.classList.add('on');clearTimeout(ntT);ntT=setTimeout(()=>n.classList.remove('on'),6500)}
const PAL=['#e8553f','#e8b04a','#8fc7a5','#6f8fb3','#f0a6b8','#a58bd6'];
function confetti(){for(let i=0;i<70;i++){const c=document.createElement('i');c.className='cf';c.style.cssText=`left:50%;top:45%;background:${PAL[i%6]};--dx:${(Math.random()-.5)*90}vw;--dy:${(Math.random()-.2)*70}vh;--r:${Math.random()*720}deg`;document.body.appendChild(c);setTimeout(()=>c.remove(),1800)}}
function welcome(){const el=openWin({id:'welcome',title:'Welcome.txt',w:430,h:250,fixed:1,html:`<div class="wel"><h2>HELLO! WELCOME TO MY DESKTOP.</h2><p>Feel free to look around.</p><div><button class="bt" id="enter">ENTER DESKTOP</button></div></div>`});
  $('#enter',el).onclick=()=>{closeWin(el);}}
function restart(){Object.values(wins).forEach(closeWin);PROJ.forEach(p=>p.seen=0);setTimeout(welcome,350)}
const clk=()=>$('#clk').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});clk();setInterval(clk,15000);
/* cursor sparkles (mouse only) */
let lt=0;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.timeStamp-lt<45)return;lt=e.timeStamp;const t=document.createElement('i');t.className='tr';t.style.cssText=`left:${e.clientX+6}px;top:${e.clientY+6}px;background:${PAL[(Math.random()*6)|0]}`;document.body.appendChild(t);setTimeout(()=>t.remove(),600)});
/* screensaver after a minute of nothing */
let idle,raf;const ss=$('#ss'),sb=$('b',ss);
function saver(){ss.style.display='block';let x=40,y=40,dx=2.2,dy=1.7;(function f(){x+=dx;y+=dy;if(x<0||x>ss.clientWidth-sb.offsetWidth)dx*=-1;if(y<0||y>ss.clientHeight-sb.offsetHeight)dy*=-1;sb.style.cssText=`left:${x}px;top:${y}px;color:${PAL[(x/90|0)%6]}`;raf=requestAnimationFrame(f)})()}
const bump=()=>{clearTimeout(idle);if(ss.style.display==='block'){ss.style.display='none';cancelAnimationFrame(raf)}idle=setTimeout(saver,60000)};
['pointermove','pointerdown','keydown','touchstart'].forEach(v=>addEventListener(v,bump,{passive:true}));bump();
addEventListener('error',e=>{const i=e.target;if(!i||i.tagName!=='IMG'||!i.dataset.pid)return;const p=PROJ.find(x=>x.id===i.dataset.pid);if(!p)return;const big=i.classList.contains('hero-img');
  const d=mk(`<div class="gen${big?' big':''}" style="--c:${p.color};color:${dk(p.color)}"><span>${ini(p.title)}</span><em>${p.title}</em></div>`);if(big)d.classList.add('hero-img');i.replaceWith(d)},true);
welcome();