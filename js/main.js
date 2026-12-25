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
function open_(p){
  $('#mv').replaceChildren(media(p,'Video coming soon'));
  $('#mt').textContent=p.title;$('#mc').textContent=p.category;$('#md').textContent=p.description;
  $('#mp').replaceChildren(...(p.points||[]).map(t=>el('li',{},t)));
  $('#modal').showModal();document.body.style.overflow='hidden';
}
function render(D){
  $('#load').hidden=true;
  $('#reel').replaceChildren(media({...D.showreel,title:'Showreel'},'Showreel coming soon'));
  const live=(D.projects||[]).filter(p=>p.published!==false&&p.title);
  while(live.length<5)live.push({});
  $('#grid').replaceChildren(...live.map((p,i)=>{
    const frame=el('div',{className:'media'},still(p,p.title?'Thumbnail coming soon':'Coming soon'),el('span',{className:'num'},String(i+1).padStart(2,'0')));
    if(p.category)frame.append(el('span',{className:'tag'},p.category));
    const c=el('button',{className:'card'+(p.title?'':' empty'),disabled:!p.title},frame,el('strong',{},p.title||'Coming soon'),el('small',{},p.description||''));
    c.onclick=()=>open_(p);return c}));
  const C=D.contact||{};
  if(C.email)$('#mail').href='mailto:'+C.email;
  for(const id of ['#links','#links2'])$(id).replaceChildren(...[['email',C.email,'mailto:'+C.email],['linkedin','LinkedIn',C.linkedin],['instagram','Instagram',C.instagram]].filter(x=>C[x[0]]).map(([k,text,href])=>el('a',{href,textContent:text,...(k==='email'?{}:{target:'_blank',rel:'noopener'})})));
  if(D.portrait){$('#portrait').style.backgroundImage=`url("${D.portrait}")`;$('#portrait').textContent=''}
  document.querySelectorAll('#grid .card').forEach((c,i)=>{c.classList.add('rv');c.style.setProperty('--d',i*80+'ms');io.observe(c)});
}
const io=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('#about,#showreel,#work,#skills').forEach(s=>{
  io.observe(s);
  s.querySelectorAll('h2,h3,p,li,.rule,.portrait,#reel').forEach((e,i)=>{e.classList.add('rv');e.style.setProperty('--d',Math.min(i,10)*70+'ms');io.observe(e)});
});
fetch('projects.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(render).catch(()=>$('#load').hidden=false);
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
