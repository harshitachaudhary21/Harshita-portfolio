const $=s=>document.querySelector(s);
const el=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
// Turns a YouTube, Vimeo or MP4 link into a player
function player(url,title){
  const yt=url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/), vm=url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if(yt||vm) return el('iframe',{title,allow:'autoplay; fullscreen',allowFullscreen:true,src:yt?`https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&playsinline=1`:`https://player.vimeo.com/video/${vm[1]}?autoplay=1${vm[2]?'&h='+vm[2]:''}`});
  return el('video',{src:url,controls:true,autoplay:true,playsInline:true});
}
const still=(p,label)=>p.thumbnail?el('img',{src:p.thumbnail,alt:p.title+' thumbnail',loading:'lazy'}):el('div',{className:'ph'},label);
function media(p,label){
  const box=el('div',{className:'media'},still(p,p.video?'':label));
  if(p.video){const b=el('button',{ariaLabel:'Play '+p.title},el('b'));b.onclick=()=>{
    const v=player(p.video,p.title);
    if(p.format){box.classList.add('fit');v.style.aspectRatio=p.format.replace(':','/');v.classList.toggle('wide',p.format==='16:9'||p.format==='1:1')}
    box.replaceChildren(v)};box.append(b)}
  return box;
}
let noVideoText='Video coming soon';
function open_(p){
  const box=media(p,noVideoText),[a,b]=(p.format||'9:16').split(':');
  $('#mv').style.setProperty('--r',a/b);$('#mv').replaceChildren(box);
  $('#mt').textContent=p.title;$('#mc').textContent=p.category;$('#md').textContent=p.description;
  $('#mp').replaceChildren(...(p.points||[]).map(t=>el('li',{},t)));
  $('#modal').showModal();box.querySelector('button')?.click();document.body.style.overflow='hidden';
}
const OLD={'https://www.instagram.com/harshitachoudhary.200':'https://www.instagram.com/harshitachaudhary.200/','https://www.linkedin.com/in/harshitachaudhary21':'https://www.linkedin.com/in/harshitachaudhary21/'};
function render(D){
  $('#load').hidden=true;const W={heading:"Selected work",comingSoon:"Coming soon",noImage:"Thumbnail coming soon",noVideo:"Video coming soon",viewLabel:"View project",...D.workText};
  noVideoText=W.noVideo;
  $('#work h2').textContent=W.heading;$('#work').style.setProperty('--view',JSON.stringify(W.viewLabel));
  $('#reel').replaceChildren(media({...D.showreel,title:'Showreel'},'Showreel coming soon'));
  const live=(D.projects||[]).filter(p=>p.published!==false&&p.title);
  while(live.length<5)live.push({});
  $('#grid').replaceChildren(...live.map((p,i)=>{
    const frame=el('div',{className:'media'},still(p,p.title?W.noImage:W.comingSoon),el('span',{className:'num'},String(i+1).padStart(2,'0')));
    if(p.category)frame.append(el('span',{className:'tag'},p.category));
    const c=el('button',{className:'card'+(p.title?'':' empty'),disabled:!p.title},frame,el('strong',{},p.title||W.comingSoon),el('small',{},p.description||''));
    c.onclick=()=>open_(p);return c}));
  const C=D.contact||{};for(const k in C)C[k]=OLD[C[k]]||C[k];
  if(C.email)$('#mail').href='mailto:'+C.email;
  for(const id of ['#links','#links2'])$(id).replaceChildren(...[['email',C.email,'mailto:'+C.email],['linkedin','',C.linkedin],['instagram','',C.instagram]].filter(x=>C[x[0]]).map(([k,text,href])=>el('a',{href,...(k==='email'?{}:{target:'_blank',rel:'noopener'})},k==='email'?text:el('span',{},(k==='linkedin'?'in/':'')+href.split('?')[0].split('/').filter(Boolean).pop()))));
  if(D.portrait){$('#portrait').style.backgroundImage=`url("${D.portrait}")`;$('#portrait').textContent=''}
  document.querySelectorAll('#grid .card').forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--d',i*80+'ms');io.observe(c)});
}
const io=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('#about,#showreel,#work,#skills').forEach(s=>{
  io.observe(s);
  s.querySelectorAll('h2,h3,p,li,.rule,.portrait,#reel').forEach((e,i)=>{e.classList.add('rv');e.style.setProperty('--d',Math.min(i,10)*70+'ms');io.observe(e)});
});
fetch('projects.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(render).catch(()=>{$('#load').hidden=false;if(location.protocol!=='file:')$('#load p').textContent='projects.json could not be read. Check it for a missing comma or quote mark.'});
$('#load input').onchange=async e=>{try{render(JSON.parse(await e.target.files[0].text()))}catch{alert('That file could not be read. Choose your projects.json.')}};
const M=$('#modal');const shut=()=>{M.classList.add('closing');setTimeout(()=>{M.classList.remove('closing');M.close()},220)};
$('#close').onclick=shut;M.onclick=e=>{if(e.target===M)shut()};M.oncancel=e=>{e.preventDefault();shut()};
M.onclose=()=>{$('#mv').replaceChildren();document.body.style.overflow=''};
$('#year').textContent=new Date().getFullYear();
const menu=$('#menu'),nav=$('#nav'),toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));nav.onclick=()=>toggle(false);
const spy=()=>{$('header').classList.toggle('solid',scrollY>20);let now='home';document.querySelectorAll('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)now=s.id});
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)now='contact';
  nav.querySelectorAll('a').forEach(a=>{const on=a.hash==='#'+(now==='showreel'?'work':now);a.classList.toggle('on',on);
  if(on){$('#ind').style.width=a.offsetWidth+'px';$('#ind').style.transform=`translateX(${a.offsetLeft}px)`}})};
addEventListener('scroll',spy,{passive:true});addEventListener('resize',spy);document.fonts.ready.then(spy);spy();

// Circular photo collage: 8 equal cards orbit clockwise and stay upright
(function(){
  const box=$('#car'),photos=box.dataset.images.split(',').map(x=>x.trim()),N=photos.length;
  const NS='http://www.w3.org/2000/svg',SIZE=172,RADIUS=190,SECONDS_PER_TURN=40,TILT=[-3,2,-2,3,2,4,5,-4];
  const make=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent?.append(e);return e};
  const square={x:-SIZE/2,y:-SIZE/2,width:SIZE,height:SIZE,rx:18};
  const svg=make('svg',{viewBox:'-310 -310 620 620',role:'img','aria-label':'Rotating circle of eight photographs'},box);
  const defs=make('defs',{},svg);
  make('rect',square,make('clipPath',{id:'cardShape'},defs));
  // lets the first card sit on top of the last one, so the overlap runs evenly all the way round
  const mask=make('mask',{id:'wrapOverlap',maskUnits:'userSpaceOnUse',x:-310,y:-310,width:620,height:620},defs);
  make('rect',{x:-310,y:-310,width:620,height:620,fill:'#fff'},mask);
  const hole=make('rect',{...square,class:'hole'},mask);
  const cards=photos.map((src,n)=>{
    const layer=make('g',n===N-1?{mask:'url(#wrapOverlap)'}:{},svg),card=make('g',{class:'photo'},layer),inner=make('g',{'clip-path':'url(#cardShape)'},card);
    make('rect',{...square,fill:'#242422'},inner);
    make('image',{href:src,x:-SIZE/2,y:-SIZE/2,width:SIZE,height:SIZE,preserveAspectRatio:'xMidYMid slice'},inner);
    return card;
  });
  let turn=0,last;
  function draw(){
    cards.forEach((card,n)=>{
      const a=(-101+n*360/N+turn)*Math.PI/180,place=`translate(${RADIUS*Math.cos(a)} ${RADIUS*Math.sin(a)}) rotate(${TILT[n%TILT.length]})`;
      card.setAttribute('transform',place);if(!n)hole.setAttribute('transform',place);
    });
  }
  draw();
  const still=matchMedia('(prefers-reduced-motion:reduce)');
  requestAnimationFrame(function tick(now){
    const dt=Math.min(.05,(now-(last??now))/1000);last=now;
    if(!still.matches){turn=(turn+dt*360/SECONDS_PER_TURN)%360;draw()}
    requestAnimationFrame(tick);
  });
})();
