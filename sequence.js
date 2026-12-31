;(()=>{
const eye=$('eyeMovie'),hold=$('hold'),skip=$('skip'),mute=$('silent'),stack=document.createElement('section')
stack.id='stack';stack.hidden=true;document.body.append(stack)
let active=null
const captions=['<img src="'+document.querySelector('.pair figure:last-of-type img').src+'" alt=""><h2>One story reply.</h2><p>23 July. Look what you started, kutaaa.</p>','<img src="'+document.querySelector('.closing-img img').src+'" alt=""><h2>4:25 AM</h2><p>You whispered it. I forgot every word I knew.</p>','<b>2027</b><h2>IS OUR YEAAR,<br>ANDRIYAAAA<br>&amp; ARPITH!!</h2><p>I saved this photo of you.</p>']
function card(i){
 active=null;film.pause();film.hidden=true;stack.hidden=false
 if(sound&&song.paused)playSong()
 stack.innerHTML='<article class="wish"><small>♥　0'+(i+1)+' / 03　♥</small>'+captions[i]+'<button>'+['Fast forward ↗','Make a wish ✧','One last portrait ♡'][i]+'</button></article>'
 const next=stack.querySelector('button');next.focus({preventScroll:true})
 next.onclick=()=>i===2?movie(eye):card(i+1)
 if(!reduced)for(let j=0;j<(i===2?80:24);j++){
 const f=document.createElement('span');f.setAttribute('aria-hidden','true');f.textContent=['♥','✧','✿'][j%3];f.style.cssText='position:fixed;pointer-events:none;top:0;left:'+Math.random()*100+'%;color:'+['#f43d67','#eb9d27','#cd528b'][j%3];stack.append(f)
 f.animate([{transform:'translateY(-60px)'},{transform:'translateY(108vh) rotate(420deg)'}],{duration:1800+Math.random()*2300,fill:'backwards',delay:Math.random()*900}).onfinish=()=>f.remove()
 }
}
function done(){
 eye.pause();eye.hidden=true;active=null;window.showBloom()
 if(sound)playSong()
}
function movie(v){
 $('journey').pause();pauseSong();document.querySelectorAll('audio[controls]').forEach(a=>a.pause())
 stack.hidden=true;opened=false;step=0;intro.prepend(sky);intro.inert=false;main.inert=true;intro.classList.remove('hidden','frozen','garden');intro.classList.add('watch');document.body.classList.add('intro-active');night();intro.scrollTop=0
 active=v;mute.textContent=sound?'Sound on':'Sound off';eye.hidden=v!==eye;film.hidden=v!==film
 v.muted=!sound;v.currentTime=0;v.onended=skip.onclick=()=>v===film?card(0):done()
 skip.textContent=v===film?'Skip to card →':'More surprises →'
 v.onplay=()=>hold.textContent='Pause';v.onpause=()=>hold.textContent='Play';hold.textContent='Play'
 hold.onclick=()=>v.paused?v.play().catch(()=>v.controls=true):v.pause()
 v.play().catch(()=>hold.textContent='Tap to play')
}
mute.onclick=()=>{sound=!sound;if(active)active.muted=!sound;else if(song.paused){sound=true;playSong()}else if(sound)playSong();else pauseSong();mute.textContent=sound?'Sound on':'Sound off'}
song.addEventListener('error',()=>mute.textContent='Retry music')
song.addEventListener('playing',()=>{sound=true;mute.textContent='Sound on'})
song.addEventListener('pause',()=>{if(!active)mute.textContent='Sound off'})
const again=document.createElement('button');again.id='againEye';again.textContent='Replay your portrait ♡';again.onclick=()=>movie(eye)
document.querySelector('#letter .greeting').append(again)
$('replay').onclick=window.beginMagic=()=>movie(film)
})()
