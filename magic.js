const iceCanvas=$('frost'),brush=iceCanvas.getContext('2d',{willReadFrequently:true});
let wiped=false,prev;
function ice(){
 wiped=false;$('clear').textContent='Rub the paper or tap here';iceCanvas.style.opacity=1;
 brush.globalCompositeOperation='source-over';brush.fillStyle='#f9cada';brush.fillRect(0,0,520,475);
 for(let i=0;i<23000;i++){brush.fillStyle=i%3?'#ffffff77':'#da67824a';brush.fillRect(Math.random()*520,Math.random()*475,Math.random()*5,Math.random()*5)}
 brush.fillStyle='#82354b';brush.font='40px Hand';brush.textAlign='center';brush.fillText('a little what-if…',260,245);
 brush.globalCompositeOperation='destination-out';brush.lineWidth=92;brush.lineCap='round'
}
function clean(){wiped=true;iceCanvas.style.opacity=0;$('clear').textContent='Our 2026 scrapbook';sparkle()}
$('clear').onclick=()=>wiped?recap():clean();
iceCanvas.onpointerdown=e=>{iceCanvas.setPointerCapture(e.pointerId);prev=null;iceCanvas.onpointermove(e)}
iceCanvas.onpointermove=e=>{if(wiped||!iceCanvas.hasPointerCapture(e.pointerId))return;let r=iceCanvas.getBoundingClientRect(),pt=[(e.clientX-r.left)*520/r.width,(e.clientY-r.top)*475/r.height];brush.beginPath();brush.moveTo(...(prev||pt));brush.lineTo(...pt);brush.stroke();prev=pt}
iceCanvas.onpointerup=()=>{let a=brush.getImageData(0,0,520,475).data,count=0;for(let i=3;i<a.length;i+=284)if(a[i]<100)count++;if(count>1070)clean()}
let touch;
$('stage').ontouchstart=e=>{touch=e.target.closest('audio,button')?null:e.touches[0]};
$('stage').ontouchend=e=>{if(!touch)return;let t=e.changedTouches[0],x=t.clientX-touch.clientX;if(Math.abs(x)>60&&Math.abs(x)>Math.abs(t.clientY-touch.clientY)*1.5)(x<0?$('advance'):$('backScene')).click();touch=null}
const notes=[
['you miss me','Play the voice note again. You’ll hear me trying to convince myself I’m going to sleep. We both know how that went, hehe.'],
['today was hard','Mole, you can tell me the same thing five times if you need to. I’ll listen. And if you’d rather sit quietly, we can do that too.'],
['you need a laugh','Official notice from your certified irritating kutaaa. Your double stars are still under lifetime warranty. No exchanges, no returns!'],
['you want a date','2027 movie voucher · You pick the film. I’ll bring matching snacks to my side of the call. We press play on three.'],
['we finally meet','I wonder which one of us will get shy first. If my mind goes blank like it did at 4:25, give me a second. I’ve waited a long time to say hello in person.']];
notes.forEach(([label,copy],i)=>{let b=document.createElement('button');b.innerHTML='<span>♡</span>'+label;b.setAttribute('aria-expanded','false');b.onclick=()=>{let active=b.classList.contains('unsealed');for(let t of $('letters').children){t.classList.remove('unsealed');t.setAttribute('aria-expanded','false')}$('slip').hidden=active;if(!active){b.classList.add('unsealed');b.setAttribute('aria-expanded','true');$('slip').textContent=copy;if(!reduced)$('slip').animate([{transform:'translateY(-20px)',opacity:0},{opacity:1,transform:'none'}],{duration:450});$('slip').scrollIntoView({block:'nearest'})}};$('letters').append(b)})
const ticket=$('ticket'),front=ticket.innerHTML;
ticket.onclick=()=>{let open=$('redeem').hidden;$('redeem').hidden=!open;ticket.innerHTML=open?'<span>FOR ANDRIYA　 /　 WITH LOVE</span><strong>One first hug</strong><small>Turn back over</small>':front;if(!open)$('redeem').querySelector('audio').pause();if(!reduced)ticket.animate([{transform:'perspective(900px) rotateX(-88deg)'},{transform:'none'}],{duration:480})}
let dodged=false;
$('no').onclick=()=>{if(!dodged&&!reduced){dodged=true;$('no').style.transform='translate(24px,32px)';return}$('reply').textContent='We can take our time, kutaaa. ♡'}
$('yes').onclick=()=>{$('reply').textContent='Happy New Year, Nancy Shuutuuuu! Ummaaaaa!';sparkle();night()}
for(const audio of document.querySelectorAll('audio[controls]')){
 audio.onplay=()=>{song.pause();for(const other of document.querySelectorAll('audio[controls]'))if(other!==audio)other.pause()};
 audio.onpause=()=>{if(musicWanted&&[...document.querySelectorAll('audio[controls],#viewer video')].every(a=>a.paused))song.play().catch(()=>{})}
}
song.addEventListener('play',()=>document.querySelectorAll('audio[controls]').forEach(a=>a.pause()));
function clocks(){$('dual').textContent='IN '+$('india-time').textContent+'  ⟡  IE '+$('ireland-time').textContent}
clocks();setInterval(clocks,1000)
function visit(){
 const days=Math.ceil((Date.parse('2028-06-01T00:00:00+05:30')-Date.now())/86400000);
 $('visit').textContent=days>0?days+' days until our June–July 2028 window opens.':'Our first-date wish · June–July 2028'
}
visit();setInterval(visit,60000)
