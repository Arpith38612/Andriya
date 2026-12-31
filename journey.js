(()=>{
const v=$('journey'),board=$('board'),caption=$('captionFly');
let resume=false;
function play(){v.parentElement.scrollIntoView({block:'center',behavior:'instant'});v.play().catch(()=>board.textContent='Tap the video to play')}
board.onclick=()=>{if(!v.paused)return v.pause();if(v.ended)v.currentTime=0;play()}
$('arrive').onclick=()=>{v.currentTime=16.51;play()}
v.onplay=()=>{
 resume=musicWanted;musicWanted=false;song.pause();document.querySelectorAll('audio[controls]').forEach(a=>a.pause());
 board.textContent='Ⅱ　Pause flight';
}
v.onpause=()=>{board.textContent=v.ended?'▶　Fly again':'▶　Resume flight';if(resume){resume=false;playSong()}}
v.ontimeupdate=()=>{let t=v.currentTime;caption.textContent=t<4.7?'01　Boarding in Shannon':t<8.43?'02　Your window seat':t<12.16?'03　Across the miles':t<15.89?'04　Above the clouds':t<20.56?'05　Bengaluru arrivals':'06　Our first hug ♡'}
v.onended=()=>{board.textContent='▶　Fly again';sparkle();night()}
song.addEventListener('play',()=>{if(!v.paused){resume=false;v.pause()}})
document.querySelectorAll('audio[controls]').forEach(a=>a.addEventListener('play',()=>{if(!v.paused){resume=false;v.pause()}}))
$('replay').addEventListener('click',()=>v.pause())
const pass=document.querySelector('.pass')
if(!reduced)pass.onpointermove=e=>{let r=pass.getBoundingClientRect();pass.style.transform='perspective(850px) rotateY('+((e.clientX-r.left)/r.width*12-6)+'deg) rotateX('+(5-(e.clientY-r.top)/r.height*10)+'deg)'}
pass.onpointerleave=()=>pass.style.transform=''
window.openFlight=()=>{finish();$('boarding').scrollIntoView({behavior:'instant'});play()}
const jump=document.createElement('button');jump.textContent='✈　Surprise';jump.className='quickFly';jump.onclick=()=>{finish();$('boarding').scrollIntoView({behavior:'instant'})};document.querySelector('.endbar').append(jump)
})()
;(()=>{
const movie=$('journey'), wrap=document.createElement('div')
wrap.id='souvenir'
wrap.innerHTML='<p>One little thing in your luggage…</p><button>Open my postcard ♡</button><div hidden><canvas width="960" height="1250" role="img" aria-label="Our imagined first hug and a note from Arpith to Andriya"></canvas><a download="Andriya-and-Arpith.png">Save our postcard ↓</a></div>'
document.querySelector('#boarding .credit').after(wrap)
const btn=wrap.querySelector('button'), panel=wrap.lastElementChild, paper=panel.firstElementChild, pen=paper.getContext('2d'),photo=new Image()
photo.src=document.querySelector('.closing-img img').src
async function reveal(){
 if(!panel.hidden)return
 await document.fonts.ready
 pen.fillStyle='#fff4df';pen.fillRect(0,0,960,1250)
 pen.textAlign='center';pen.fillStyle='#832f3d';pen.font='bold 24px Georgia'
 pen.fillText('L I M E R I C K     ✈     B E N G A L U R U       /       0 4 2 5',480,66)
 try{await photo.decode();pen.drawImage(photo,0,photo.naturalHeight*.075,photo.naturalWidth,photo.naturalWidth*707/868,46,104,868,707)}catch{pen.fillText('A  ♡  A',480,450)}
 pen.font='italic 45px Georgia';pen.fillText('That first hug, someday…',480,889)
 pen.font='34px Georgia';pen.fillStyle='#412431'
 ;['Andriya, when I finally see you at arrivals,','I might go quiet again, just like that call.','So come a little closer. This time it’s my turn','to whisper “I love you.”'].forEach((line,i)=>pen.fillText(line,480,963+i*48,860))
 pen.font='54px Hand, cursive';pen.fillStyle='#962f48';pen.fillText('Yours, Arpith',480,1195)
 panel.lastElementChild.href=paper.toDataURL()
 btn.hidden=true;panel.hidden=false;wrap.firstChild.textContent='For our first hello in person'
 if(!reduced)paper.animate([{transform:'perspective(850px) rotateX(-65deg) scale(.7)',opacity:0},{transform:'rotate(-2deg)',opacity:1}],{duration:800,easing:'ease-out'})
 wrap.scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'})
}
btn.onclick=reveal
movie.addEventListener('ended',()=>{if(movie.getBoundingClientRect().bottom>0&&movie.getBoundingClientRect().top<innerHeight)reveal()})
})()
