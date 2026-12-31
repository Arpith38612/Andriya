;(()=>{
const words=['ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു','I love you','Tá grá agam duit','Je t’aime','Te amo','Ti amo','Ich liebe dich','Eu te amo','Ik hou van jou','Jag älskar dig','Jeg elsker deg','Jeg elsker dig','Rakastan sinua','Kocham cię','Seni seviyorum','Mahal kita','Aku cinta kamu','Nakupenda','愛してる','사랑해','أحبك','Te iubesc']
const names='Malayalam English Irish French Spanish Italian German Portuguese Dutch Swedish Norwegian Danish Finnish Polish Turkish Filipino Indonesian Swahili Japanese Korean Arabic Romanian'.split(' ')
const section=document.createElement('section')
section.id='petals'
section.innerHTML='<div class="bloomText"><small>22,000 LITTLE I LOVE YOUs</small><h2>In every word,<br> <i>it’s you.</i></h2><p>You whispered it once, kutaaa. I grew you a whole flower out of it.</p><button id="translate"><strong></strong><span></span></button><button id="forward">Open our scrapbook　→</button></div><button id="bud" aria-label="Bloom again"><canvas width="900" height="1000"></canvas><span>tap to bloom again ♡</span></button>'
intro.append(section)
const ctx=section.querySelector('canvas').getContext('2d'),box=$('translate')
let ix=0,base=0,raf=0,live=false,theta=0,spin=.18,last=-100
function setLanguage(){box.firstElementChild.textContent=words[ix];box.lastElementChild.textContent=names[ix]+'　·　'+(ix+1)+' / 22　↻'}
box.onclick=()=>{ix=(ix+1)%22;setLanguage();spin+=.56};setLanguage()
const sprites=words.map(w=>{let tile=document.createElement('canvas');tile.width=124;tile.height=24;let g=tile.getContext('2d');g.fillStyle='white';g.font='bold 18px Georgia';g.textAlign='center';g.fillText(w,62,18,123);return tile})
const points=Array.from({length:22000},(_,i)=>[Math.random(),Math.random()*2-1,i%15,i%22])
const ease=x=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,x)))
const grad=ctx.createLinearGradient(0,95,0,960)
;[[0,'#ffdfed'],[.19,'#ff84b4'],[.39,'#f44384'],[.54,'#ac164f'],[.56,'#8ee2ad'],[1,'#38886e']].forEach(([k,v])=>grad.addColorStop(k,v))
function draw(now){
 if(!live)return
 if(!reduced)raf=requestAnimationFrame(draw)
 if(now-last<55&&!reduced)return
 last=now
 const t=reduced?6:(now-base)/1000
 theta+=(spin-theta)*.13
 ctx.clearRect(0,0,900,1000)
 for(let i=0;i<points.length;i++){
 const [u,v,j,w]=points[i]
 let x,y,l,s
 if(i<3200){
 let k=i%4
 x=450+32*Math.sin(4*u)+v*11;y=512+441*u;l=1;s=10
 if(k<2){x=450+(k?1:-1)*312*u;y=830-194*u+v*65*Math.sin(u*Math.PI)+32*Math.sin(u*4);s=13}
 }else{
 const a=j/15,p=ease((t-.2-a*.8)/2.9),angle=j*2.4+v*(1.21-a*.43)+theta+t*.19+.25*u
 const radius=(38+218*Math.sin(u*1.94))*(.42+a*.45+p*a*.78)*(1-.28*v*v)
 x=450+radius*Math.cos(angle)
 y=555-(410-a*65)*u+radius*Math.sin(angle)*.25+138*a*p*u**3+67*v*v*u+18*Math.sin(v*6+j)*u**4
 l=.24+u*.65+.19*Math.sin(angle)+.22*v**8;s=10+6*u+4*a
 }
 let m=ease((t-u*.78)/1.2)
 if(m<1){x+=v*670*(1-m);y+=(u*1060-y)*(1-m)}
 ctx.globalAlpha=Math.min(.97,l*.86)*ease(t*2)
 ctx.drawImage(sprites[w],x,y,s,s*.32)
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-in';ctx.fillStyle=grad;ctx.fillRect(0,0,900,1000);ctx.globalCompositeOperation='source-over'
 ctx.textAlign='center';ctx.font='italic 22px Georgia'
 for(let i=0;i<11;i++){let a=i*2.4+t*.21;ctx.fillStyle='rgba(255,225,231,'+(.45+.31*Math.sin(a))+')';ctx.fillText(words[(ix+i)%22],450+305*Math.cos(a),437+357*Math.sin(a),190)}
}
function grow(){cancelAnimationFrame(raf);base=performance.now();last=-100;draw(base)}
$('bud').onclick=grow
$('bud').onpointermove=e=>spin=e.offsetX/$('bud').clientWidth*3
window.showBloom=()=>{film.pause();clearTimeout(timeout);intro.classList.remove('watch','frozen');intro.classList.add('garden');intro.scrollTop=0;live=true;grow()}
$('forward').onclick=()=>{live=false;cancelAnimationFrame(raf);intro.classList.remove('garden');frost()}
})()
