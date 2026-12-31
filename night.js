const scenes=[
['2026 WRAPPED　 /　 07 OCTOBER','4:25 <i>AM</i>','Of all the hours we’ve spent on call, my favourite two minutes began with you trying to tell me something.','Take me back'],
['BEFORE THE CALL','That <i>voice note.</i>','I was trying to sleep when Malare from Premam came on Spotify. And there I was, wide awake, thinking about your laugh, your teeth, your nose and that double chin of yours. So I sent you a voice note.','Then you called'],
['ANDRIYA  ·  SO SOFTLY','“Enik oru karyam <i>paryan und…”</i>','You said it so slowly, kutaaa. I thought something serious had happened. Hehe.','Reveal your whisper'],
['THREE LITTLE WORDS','“I love <i>you.”</i>','My mind went completely blank. All I could think of was that scene in Thanneer Mathan Dinangal, when Anaswara tells Thomas how she feels. Except this time it was you, whispering to me.','And the next night?'],
['THE NEXT NIGHT','We said it <i>again.</i>','It was so late that our first call lasted barely two minutes. The next night we could finally say it more freely. And now I get to say it as we step into 2027 together.','Our 2027 prediction']
,['2027　 /　 MY PREDICTION','One more <i>goodnight.</i>','I think we’ll still be saying goodnight ten times before either of us hangs up. My wish for 2027? A movie date, the same snacks, and you laughing before the funny part.','Read your letter']
];
let step=0,sound=true,opened=false;
const sky=$('sky'),pen=sky.getContext('2d'),particles=[];
function sparkle(){
 if(reduced)return;
 for(let j=0;j<4;j++){
 const x=innerWidth*(j+.5)/4,y=innerHeight*(.15+Math.random()*.55);
 for(let n=0;n<85;n++){let a=n*2.4,r=Math.random()*4+1;particles.push([x,y,r*Math.sin(a),r*Math.cos(a),75+Math.random()*35,j*11])}}
}
let animation;function night(){cancelAnimationFrame(animation);
 const w=innerWidth,h=innerHeight;if(sky.width!==w||sky.height!==h){sky.width=w;sky.height=h}
 pen.clearRect(0,0,w,h);
 for(let i=1;i<360;i++){let x=(Math.sin(i*315)*.5+.5)*w,y=(i*.618%1)*h;pen.fillStyle='rgba(255,226,181,'+(.45+.32*Math.sin(i+(reduced?0:performance.now()/1300)))+')';pen.fillRect(x,y,i%13?1:2,2);if(i%23===0){pen.fillRect(x-4,y,10,1);pen.fillRect(x,y-4,1,10)}}
 for(let i=particles.length-1;i>=0;i--){let p=particles[i];if(p[5]-->0)continue;p[0]+=p[2];p[1]+=p[3];p[2]*=.98;p[3]=p[3]*.98+.035;pen.fillStyle='rgba(255,'+(i%2?215:147)+',145,'+Math.min(1,p[4]/45)+')';pen.fillRect(p[0],p[1],2,2);if(--p[4]<0)particles.splice(i,1)}
 if(opened&&!particles.length){pen.clearRect(0,0,w,h);return}if(!opened||particles.length)animation=requestAnimationFrame(night)
}
function scene(){
 let [date,title,copy,action]=scenes[step];
 $('words').innerHTML='<small>'+date+'</small><h1>'+title+'</h1><p>'+copy+'</p>';
 $('advance').textContent=action;$('backScene').hidden=!step;
 $('track').innerHTML=scenes.map((_,i)=>'<i class="'+(i<=step?'lit':'')+'"></i>').join('');
 $('note').hidden=step!==1;if(step!==1)$('voice').pause();if(step===5)$('words').insertAdjacentHTML('beforeend','<p style="font:23px Hand;color:#9b3154">'+$('visit').textContent+'</p>');intro.dataset.step=step;if(step===3)sparkle();
 if(!reduced)$('words').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:550})
}
function finish(){
 if(opened)return;$('voice').pause();opened=true;film.pause();clearTimeout(timeout);intro.classList.add('hidden');intro.inert=true;main.inert=false;document.body.classList.remove('intro-active');$('letter').scrollIntoView({behavior:'instant'});document.body.append(sky);sparkle();night()
}
$('advance').onclick=()=>{if(step<scenes.length-1){step++;scene();intro.scrollTop=0}else finish()};
$('silent').onclick=()=>{sound=!sound;$('silent').textContent=sound?'Sound on':'Sound off';if(sound)playSong();else pauseSong()};
$('backScene').onclick=()=>{step=Math.max(0,step-1);scene()};
$('direct').onclick=()=>{if(sound)playSong();finish()};
function recap(){clearTimeout(timeout);intro.classList.remove('watch','frozen');film.pause();scene()}
function frost(){clearTimeout(timeout);film.pause();intro.classList.remove('watch');intro.classList.add('frozen');intro.scrollTop=0;ice()}
const parts=[...document.querySelectorAll('.letter-part')],titles=['Your diamond smile','Our calls','Thank you for staying','My apology','That big scar','What I admire','My promises','My dream','My biggest thank you'];
const promises=parts[6];let dest=promises;
for(let el of [...promises.children]){
 if(el.matches('.promise-heading')&&/^(8|15|22|29)\./.test(el.textContent)){let next=document.createElement('section');next.className='letter-part';dest.after(next);dest=next}
 if(dest!==promises)dest.append(el)
}
titles.splice(6,1,...['1–7','8–14','15–21','22–28','29–35'].map(n=>'Promises '+n));
const chapters=[...document.querySelectorAll('.letter-part')];let chapter=0;
titles.forEach((t,i)=>$('pages').add(new Option((i+1)+' / '+titles.length+' · '+t,i)));
function page(n,scroll=true){
 if(n===chapters.length){$('memories').scrollIntoView();return}
 chapter=n;$('pages').value=n;chapters.forEach((s,i)=>s.hidden=i!==n);
 $('prevPage').disabled=!n;$('nextPage').textContent=n===chapters.length-1?'Album':'Next';
 $('continuePage').textContent=n===chapters.length-1?'Open our album':'Continue · '+titles[n+1];
 document.querySelector('.paper-top').hidden=n!==0;document.querySelector('.paper-bottom').hidden=n!==chapters.length-1;
 if(scroll){window.scrollTo({top:$('paper').getBoundingClientRect().top+scrollY-138,behavior:'instant'});if(!reduced)$('paper').animate([{transform:'perspective(1100px) rotateY(-12deg)',opacity:.45},{transform:'none',opacity:1}],{duration:420})}
}
$('pages').onchange=e=>page(+e.target.value);$('prevPage').onclick=()=>page(chapter-1);$('nextPage').onclick=$('continuePage').onclick=()=>page(chapter+1);page(0,false)

