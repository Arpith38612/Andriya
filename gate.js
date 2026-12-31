const el=x=>document.getElementById(x),gate=el('gate'),status=el('status');let passed=false,taps=0
el('nope').onclick=e=>{
 const n=taps++%4
 e.currentTarget.style.transform=['translate(24px,-54px)','translate(-118px,49px)','translate(0,40px)','translate(-95px,-64px)'][n]
 el('ask').textContent=['Pakka? 🥺','Just a little peek?','Teddy says pleeeease','One tiny yes?'][n]
 el('sure').style.scale=1+.06*(n+1)
}
el('sure').onclick=()=>{el('answers').hidden=true;el('ask').textContent='Our little secret…';el('entry').hidden=false;el('code').focus()}
const get=async name=>{const r=await fetch(name+'.bin');if(!r.ok)throw Error(name);return new Uint8Array(await r.arrayBuffer())};
let key;
async function read(buf){return crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(16,28)},key,buf.slice(28))}
const cache=new Map()
window.unseal=name=>{
 if(!cache.has(name))cache.set(name,get(name).then(read).then(data=>URL.createObjectURL(new Blob([data],{type:({webp:'image/webp',jpg:'image/jpeg',mp4:'video/mp4',mp3:'audio/mpeg',m4a:'audio/mp4'})[name.split('.').pop()]}))).catch(e=>{cache.delete(name);throw e}))
 return cache.get(name)
}
el('entry').onsubmit=async e=>{
 e.preventDefault();if(passed)return;
 status.textContent='Opening your card…';passed=true;
 let html;
 try{
 let b=await get('card'),enc=new TextEncoder(),material=await crypto.subtle.importKey('raw',enc.encode(el('code').value.trim()),'PBKDF2',false,['deriveKey']);
 key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b.slice(0,16),iterations:350000,hash:'SHA-256'},material,{name:'AES-GCM',length:256},false,['decrypt']);
 html=new TextDecoder().decode(await read(b))
 }catch(err){status.textContent=err.name==='OperationError'?'Try again, kutaaa. Use lowercase letters.':'Couldn’t load the card. Check your connection and retry.';passed=false;return}
 el('entry').hidden=true;status.textContent='You got it ♡ Preparing the music and portrait…';
 try{
 let urls=[...new Set([...html.matchAll(/src="(media\/[^"]+|bloom.mp4)"/g)].map(m=>m[1]))];
 await Promise.all(urls.map(async name=>{let url=await window.unseal(name);html=html.replaceAll('"'+name+'"','"'+url+'"')}));
 el('gift').innerHTML=html;
 for(let src of ['memories.js','app.js','night.js','magic.js','journey.js','petals.js','sequence.js'])await new Promise((resolve,reject)=>{let script=document.createElement('script');script.src=src;script.onload=resolve;script.onerror=reject;document.body.append(script)});
 if(!window.beginMagic)throw Error();

 status.innerHTML='<button>Play my surprise ♡</button>'
 status.firstChild.onclick=()=>{gate.remove();el('gift').hidden=false;window.beginMagic()}
 }catch{status.innerHTML='Connection interrupted. <button>Try again</button>';status.querySelector('button').onclick=()=>location.reload()}
}
