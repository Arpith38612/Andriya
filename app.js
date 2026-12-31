'use strict';
const $=id=>document.getElementById(id);
const intro=$('intro'),main=$('main'),song=$('song'),film=$('film');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=n=>Math.min(1,Math.max(0,n));
let musicWanted=false,resumeAfterVideo=false,timeout;
function playSong(){
  musicWanted=true;song.volume=.72;
  song.play().catch(()=>{musicWanted=false;updateMusic()});
}
function pauseSong(){musicWanted=false;song.pause();updateMusic()}
function updateMusic(){
  $('music-toggle').classList.toggle('playing',!song.paused);
  $('music-toggle').setAttribute('aria-pressed',String(!song.paused));
  $('music-toggle').setAttribute('aria-label',song.paused?'Play Apna Bana Le':'Pause Apna Bana Le');
  $('music-label').textContent=song.paused?'Play Apna Bana Le':'Pause Apna Bana Le';
}
song.addEventListener('play',updateMusic);song.addEventListener('pause',updateMusic);
$('music-toggle').addEventListener('click',()=>song.paused?playSong():pauseSong());

function updateClocks(){
  const now=new Date();
  const time=zone=>new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',hour12:true,timeZone:zone}).format(now);
  $('india-time').textContent=time('Asia/Kolkata');$('ireland-time').textContent=time('Europe/Dublin');
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);const get=k=>Number(parts.find(p=>p.type===k)?.value);
  const today=Date.UTC(get('year'),get('month')-1,get('day'));
  $('since-hello').textContent=Math.max(0,Math.floor((today-Date.UTC(2026,6,23))/86400000));
  $('since-yes').textContent=Math.max(0,Math.floor((today-Date.UTC(2026,9,7))/86400000));
}
updateClocks();setInterval(updateClocks,20000);
let filtered=memories.map((_,i)=>i),current=0;
const viewer=$('viewer'),media=$('viewer-media');
function renderAlbum(kind='all'){
  filtered=memories.map((m,i)=>({m,i})).filter(({m})=>kind==='all'||m.type===kind).map(({i})=>i);
  const album=$('album');album.replaceChildren();
  for(const i of filtered){
    const m=memories[i],card=document.createElement('button');
    card.type='button';card.className='memory-card';card.setAttribute('aria-label',`${m.type==='video'?'Play':'View'}: ${m.caption}`);
    const frameEl=document.createElement('div');frameEl.className='memory-frame';const pic=document.createElement('img');pic.src=m.poster||m.src;pic.loading='lazy';pic.alt=m.caption;frameEl.append(pic);
    if(m.type==='video'){const play=document.createElement('span');play.className='play-icon';play.setAttribute('aria-hidden','true');frameEl.append(play);}
    const c=document.createElement('div');c.className='memory-caption';const title=document.createElement('span');title.textContent=m.caption;const kindEl=document.createElement('span');kindEl.className='kind';kindEl.textContent=m.type==='video'?m.duration:'♡';c.append(title,kindEl);card.append(frameEl,c);card.addEventListener('click',()=>openViewer(i));album.append(card);
  }
}
function displayMemory(){
  const m=memories[current];media.replaceChildren();$('viewer-caption').textContent=m.caption;$('viewer-index').textContent=(filtered.indexOf(current)+1)+' / '+filtered.length;
  if(m.type==='video'){
    const v=document.createElement('video');unseal(m.src).then(url=>v.src=url).catch(()=>{v.outerHTML='<p>Could not load. Close and reopen to retry.</p>'});v.poster=m.poster;v.controls=true;v.playsInline=true;v.preload='metadata';
    v.addEventListener('play',()=>{if(!song.paused){resumeAfterVideo=musicWanted;song.pause()}});
    v.addEventListener('ended',()=>{if(resumeAfterVideo&&musicWanted){resumeAfterVideo=false;song.play().catch(()=>{})}});
    media.append(v);
  }else{
    const img=document.createElement('img');img.src=m.src;img.alt=m.caption;media.append(img);
    if(resumeAfterVideo&&musicWanted){resumeAfterVideo=false;song.play().catch(()=>{})}
  }
}
function openViewer(i){current=i;displayMemory();viewer.showModal();document.body.style.overflow='hidden'}
function shiftMemory(step){current=filtered[(filtered.indexOf(current)+step+filtered.length)%filtered.length];displayMemory()}
$('prev-memory').addEventListener('click',()=>shiftMemory(-1));$('next-memory').addEventListener('click',()=>shiftMemory(1));$('close-viewer').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>{media.replaceChildren();document.body.style.overflow='';if(resumeAfterVideo&&musicWanted){resumeAfterVideo=false;song.play().catch(()=>{})}});
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'&&e.target.tagName!=='VIDEO'){e.preventDefault();shiftMemory(-1)}else if(e.key==='ArrowRight'&&e.target.tagName!=='VIDEO'){e.preventDefault();shiftMemory(1)}});
for(const button of document.querySelectorAll('.filter'))button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});renderAlbum(button.dataset.filter)});
Promise.all(memories.map(async m=>{if(m.poster)m.poster=await unseal(m.poster);else if(m.src!=='cover.webp')m.src=await unseal(m.src)})).then(()=>renderAlbum()).catch(()=>{$('album').textContent='Album unavailable. Refresh to retry.'});
