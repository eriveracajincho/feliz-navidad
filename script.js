const $=s=>document.querySelector(s);
const rnd=(a,b)=>a+Math.random()*(b-a);
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Canvas: nieve + fuegos ---------- */
const cv=$('#cv'),cx=cv.getContext('2d');let W,H;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
const TOUCH=matchMedia('(hover:none)').matches;let ws=0,wind=0,flakes=[],sparks=[],auto=false,confetti=[];
const N=reduce?30:Math.min(160,Math.floor(W/8));
for(let i=0;i<N;i++)flakes.push({x:rnd(0,W),y:rnd(0,H),r:rnd(1,3.6),v:rnd(.5,1.6),p:rnd(0,6)});
addEventListener('pointermove',e=>{wind=(e.clientX/W-.5)*3});
function burst(x,y){
  const h=rnd(0,360),n=reduce?20:60;
  for(let i=0;i<n;i++){const a=i/n*6.283,s=rnd(1,5);
    sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:`hsl(${h+rnd(-25,25)},95%,65%)`})}
}
function pop(x,y){
  const cols=['#f2c75c','#d13a55','#4fd1a1','#fff'];
  for(let i=0;i<70;i++)confetti.push({x,y,vx:rnd(-6,6),vy:rnd(-9,-2),l:1,c:cols[i%4],w:rnd(4,8)});
}
addEventListener('click',e=>{if(!e.target.closest('button,input,select,.orn'))burst(e.clientX,e.clientY)});
setInterval(()=>{if(auto)burst(rnd(W*.1,W*.9),rnd(H*.1,H*.5))},650);
function frame(t){
  if(TOUCH)wind=Math.sin(t/5000)*1.4;
  const SW=$('#sway');if(SW&&!reduce){ws+=(wind-ws)*.03;const a=Math.sin(t/1500)*.7+Math.sin(t/620)*.22+ws*.9;SW.setAttribute('transform',`translate(230 390) skewX(${a.toFixed(3)}) translate(-230 -390)`)}
  cx.clearRect(0,0,W,H);
  cx.fillStyle='rgba(255,255,255,.9)';
  for(const f of flakes){
    f.y+=f.v;f.x+=wind*f.v+Math.sin(t/900+f.p)*.4;
    if(f.y>H+5){f.y=-5;f.x=rnd(0,W)}
    if(f.x>W+5)f.x=-5;if(f.x<-5)f.x=W+5;
    cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();
  }
  for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vy+=.04;s.vx*=.985;s.l-=.011;
    cx.globalAlpha=Math.max(s.l,0);cx.fillStyle=s.c;cx.fillRect(s.x,s.y,2.6,2.6)}
  for(const c of confetti){c.x+=c.vx;c.y+=c.vy;c.vy+=.28;c.vx*=.99;c.l-=.012;
    cx.globalAlpha=Math.max(c.l,0);cx.fillStyle=c.c;cx.fillRect(c.x,c.y,c.w,c.w*.5)}
  cx.globalAlpha=1;
  sparks=sparks.filter(s=>s.l>0);confetti=confetti.filter(c=>c.l>0&&c.y<H+20);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- Árbol ---------- */
const NS='http://www.w3.org/2000/svg',CX=230;
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const hw=y=>Math.max(6,(y-45)/300*148);
const cl=['#f2c75c','#ff6b81','#7fd1ff','#fff3b0','#9dffb0'];
[[250,345,148],[195,290,122],[140,230,98],[90,175,72],[45,122,46]].forEach(([top,bot,w])=>{
  let d=`M${CX} ${top} L${CX+w} ${bot}`;const n=7,st=2*w/n;
  for(let k=0;k<n;k++)d+=` L${CX+w-(k+.5)*st} ${bot-14} L${CX+w-(k+1)*st} ${bot}`;
  el('path',{d:d+'Z',fill:'url(#gp)',stroke:'#082b1f','stroke-width':1.5},$('#tiers'));
  for(let i=0;i<46;i++){const y=rnd(top+8,bot-14),m=(y-top)/(bot-top)*w*.9,x=CX+rnd(-m,m);
    el('line',{x1:x,y1:y,x2:x+rnd(-9,9),y2:y+rnd(6,13),stroke:'#3aa575','stroke-opacity':.45,'stroke-width':1.3,'stroke-linecap':'round'},$('#tiers'))}
});
[118,182,248,316].forEach(y=>{const w=hw(y)*.93;
  el('path',{d:`M${CX-w} ${y} Q${CX} ${y+30} ${CX+w} ${y}`,fill:'none',stroke:'#f2c75c','stroke-width':2.2,'stroke-linecap':'round'},$('#garl'));
  el('path',{d:`M${CX-w} ${y} Q${CX} ${y+30} ${CX+w} ${y}`,fill:'none',stroke:'#fff','stroke-width':4,'stroke-dasharray':'.5 12','stroke-linecap':'round',opacity:.8},$('#garl'))});
const spot=(a,b)=>{const y=rnd(a,b);return[CX+rnd(-1,1)*hw(y)*.86,y]};
for(let i=0;i<64;i++){const[x,y]=spot(72,338),c=cl[i%5],dl=(i*.17%1.6)+'s';
  const h=el('circle',{cx:x,cy:y,r:7,fill:c,opacity:.22,class:'tw'},$('#lights'));h.style.animationDelay=dl;
  const b=el('circle',{cx:x,cy:y,r:3,fill:c,class:'tw'},$('#lights'));b.style.animationDelay=dl}
const deseos=['Que nunca te falte una mesa llena de gente que te quiere.','Que 2027 te encuentre con el corazón liviano y las manos abiertas.','Que todo lo que sembraste con paciencia florezca pronto.','Que tengas más abrazos que pendientes.','Que la paz entre sin tocar y se quede a vivir contigo.','Que los sueños que guardaste en un cajón salgan por fin a caminar.','Que tu risa sea lo primero que suene en 2027.','Que encuentres belleza hasta en los días más grises.','Que cada paso del próximo año te acerque a casa, sea donde sea.'];
const oc=['#d13a55','#f2c75c','#4aa8ff','#c77dff','#ff9f43','#d13a55','#4aa8ff','#f2c75c','#c77dff'];
deseos.forEach((d,i)=>{const[x,y]=spot(100,330);
  const g=el('g',{class:'orn',tabindex:0,role:'button','aria-label':'Adorno '+(i+1)},$('#orns'));
  const pg=el('g',{class:'pend'},g);pg.style.transformOrigin=`${x}px ${y-16}px`;pg.style.animationDelay=(-rnd(0,4))+'s';el('circle',{cx:x,cy:y,r:18,fill:'transparent'},pg);
  el('line',{x1:x,y1:y-16,x2:x,y2:y-9,stroke:'#f2c75c','stroke-width':1.3},pg);
  el('rect',{x:x-3,y:y-11,width:6,height:4,fill:'#f2c75c'},pg);
  el('circle',{cx:x,cy:y,r:10,fill:oc[i],stroke:'#fff','stroke-opacity':.5},pg);
  el('circle',{cx:x-3.5,cy:y-3.5,r:2.6,fill:'#fff',opacity:.75},pg);
  const go=()=>{$('#tip').textContent=d;const r=g.getBoundingClientRect();pop(r.left+r.width/2,r.top)};
  g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});

/* ---------- Botones ---------- */
$('#bLuces').onclick=e=>{const on=e.target.getAttribute('aria-pressed')!=='true';
  e.target.setAttribute('aria-pressed',on);e.target.textContent='Luces: '+(on?'encendidas':'apagadas');
  $('#tree').classList.toggle('off',!on)};
$('#bFuegos').onclick=e=>{auto=!auto;e.target.setAttribute('aria-pressed',auto);
  e.target.textContent=auto?'Detener fuegos':'Fuegos artificiales'};
const NF={R:0,C4:261.63,D4:293.66,E4:329.63,F4:349.23,'F#4':369.99,G4:392,A4:440,B4:493.88,C5:523.25};
const SONGS=[
 {u:.36,n:'E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1 F4:1 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4 R:2'},
 {u:.42,n:'D4:1 G4:1 G4:.5 A4:.5 G4:.5 F#4:.5 E4:1 E4:1 E4:1 A4:1 A4:.5 B4:.5 A4:.5 G4:.5 F#4:1 D4:1 D4:1 B4:1 B4:.5 C5:.5 B4:.5 A4:.5 G4:1 E4:1 D4:.5 D4:.5 E4:1 A4:1 F#4:1 G4:2 R:1'}
];
let ac=null,out=null,mus=false,mt=null,si=0,mine=null;
function audio(){if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.45;
  const d=ac.createDelay();d.delayTime.value=.27;const fb=ac.createGain();fb.gain.value=.3;d.connect(fb);fb.connect(d);
  out.connect(ac.destination);out.connect(d);d.connect(ac.destination)}
function campana(f,t,d){const L=Math.max(d*1.7,.6);
  [[1,.5],[2,.2],[3,.07]].forEach(([m,g])=>{const o=ac.createOscillator(),v=ac.createGain();o.frequency.value=f*m;
    v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.012);v.gain.exponentialRampToValueAtTime(.0008,t+L);
    o.connect(v).connect(out);o.start(t);o.stop(t+L+.05)})}
function tocar(){if(!mus||!ac)return;const S=SONGS[si++%SONGS.length];let t=ac.currentTime+.15;
  S.n.split(' ').forEach(x=>{const[n,d]=x.split(':'),u=parseFloat(d)*S.u;if(n!=='R')campana(NF[n]*2,t,u);t+=u});
  mt=setTimeout(tocar,(t-ac.currentTime+1.8)*1000)}
function paraSynth(){clearTimeout(mt);if(ac){ac.close();ac=null}}
$('#bMusica').onclick=e=>{mus=!mus;e.target.textContent='Música: '+(mus?'encendida':'apagada');
  if(mine){mus?mine.play():mine.pause();return}
  paraSynth();if(mus){audio();tocar()}};
$('#bMia').onclick=()=>$('#fMia').click();
$('#fMia').onchange=e=>{const f=e.target.files[0];if(!f)return;paraSynth();
  if(mine){mine.pause();URL.revokeObjectURL(mine.src)}
  mine=new Audio(URL.createObjectURL(f));mine.loop=true;mus=true;mine.play().catch(()=>{});
  $('#bMusica').textContent='Música: encendida';$('#bMia').textContent='Tu música: '+f.name.slice(0,18)};

/* ---------- Cuenta regresiva ---------- */
const y=new Date().getFullYear();
function cuenta(el,fecha,fin){const d=fecha-new Date();
  if(d<=0){el.innerHTML='<b>'+fin+'</b>';return}
  const v=[[Math.floor(d/864e5),'días'],[Math.floor(d/36e5)%24,'horas'],[Math.floor(d/6e4)%60,'min'],[Math.floor(d/1e3)%60,'seg']];
  el.innerHTML=v.map(([n,l])=>`<div><b>${String(n).padStart(2,'0')}</b><small>${l}</small></div>`).join('')}
function tick(){cuenta($('#cNav'),new Date(y,11,25),'¡Ya es Navidad!');cuenta($('#cAno'),new Date(y+1,0,1),'¡Feliz Año Nuevo!');
  const a=document.querySelector('#stage p[data-l]');if(a&&!bloqueado())a.textContent='¡Ya es Navidad! Toca el regalo para abrirlo'}
tick();setInterval(tick,1000);

/* ---------- Mensajes ---------- */
const M=[
['navidad','La Navidad no cabe en una caja con moño: vive en la mesa compartida, en el abrazo largo y en la risa que se alarga hasta tarde.'],
['navidad','Que esta noche tu casa huela a pan recién hecho y que nadie a quien quieras falte en la mesa ni en el corazón.'],
['navidad','Hay luces que se enchufan y luces que se llevan por dentro. Que esta Navidad brillen las dos.'],
['navidad','Que el niño que fuiste vuelva esta noche a asomarse al árbol y a creer, otra vez, que todo puede pasar.'],
['navidad','Feliz Navidad a quienes están cerca, a quienes están lejos y a quienes ahora viven en nuestros recuerdos.'],
['navidad','Que la estrella de Belén te muestre el camino de vuelta a lo sencillo: la paz, la gente buena y el hogar.'],
['ano','Un año nuevo es una hoja en blanco, y tú ya aprendiste a escribir con valentía.'],
['ano','Despídete de 2026 con gratitud por lo que te enseñó, incluso por lo que dolió.'],
['ano','No necesitas ser otra persona en 2027. Solo la que se atreve un poquito más.'],
['ano','Que las doce campanadas te encuentren abrazado a quien amas y con un deseo bonito en cada una.'],
['ano','Que 2027 te traiga puertas que se abran sin empujar y noticias que te hagan sonreír de inmediato.'],
['ano','Brindo por lo que fuimos, por lo que somos y por lo mucho que todavía nos falta por vivir.'],
['gracias','Gracias por estar este año, incluso en los días en que no supe decírtelo.'],
['gracias','Si 2026 fue difícil, mírate: llegaste hasta aquí, y eso ya merece un brindis.'],
['gracias','Entre tanta gente en el mundo, qué suerte haber coincidido contigo este año.'],
['gracias','Tu paciencia, tu risa y tus consejos fueron de lo mejor que me dio el año.'],
['gracias','Gracias por escucharme sin juzgar. Ese es el regalo más valioso que existe.']
];
let tag='todos',L=[],ix=0,timer=null,playing=true,cur='';
function lista(){L=M.filter(m=>tag==='todos'||m[0]===tag);const d=$('#dots');d.textContent='';
  L.forEach((_,k)=>{const b=document.createElement('button');b.setAttribute('aria-label','Mensaje '+(k+1));b.onclick=()=>ir(k);d.append(b)})}
function reiniciar(){clearTimeout(timer);const b=$('#bar');b.style.animation='none';void b.offsetWidth;b.style.animation='';
  b.parentElement.classList.toggle('p',!playing);if(playing)timer=setTimeout(()=>ir(ix+1),6500)}
function ir(k,primero){
  ix=(k+L.length)%L.length;cur=L[ix][1];const el=$('#msg');
  [...$('#dots').children].forEach((b,j)=>b.setAttribute('aria-current',j===ix));
  const poner=()=>{el.textContent=cur};
  if(primero||reduce)poner();
  else el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX(-30px)'}],{duration:350}).finished.then(()=>{poner();el.animate([{opacity:0,transform:'translateX(30px)'},{opacity:1,transform:'none'}],{duration:400})});
  reiniciar()}
document.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{
  document.querySelectorAll('.chip').forEach(o=>o.setAttribute('aria-pressed',o===c));tag=c.dataset.t;lista();ir(0,true)});
$('#bPrev').onclick=()=>ir(ix-1);$('#bNext').onclick=()=>ir(ix+1);
$('#bPlay').onclick=e=>{playing=!playing;e.target.textContent=playing?'Pausar':'Reproducir';reiniciar()};
const carEl=document.querySelector('.car');
carEl.onmouseenter=carEl.onfocusin=()=>{if(playing){clearTimeout(timer);$('#bar').parentElement.classList.add('p')}};
carEl.onmouseleave=carEl.onfocusout=()=>{if(playing)reiniciar()};
$('#bCopia').onclick=async e=>{try{await navigator.clipboard.writeText(cur);e.target.textContent='Copiado'}
  catch(_){e.target.textContent='Selecciona y copia el texto'}setTimeout(()=>e.target.textContent='Copiar mensaje',1800)};
lista();ir(0,true);

/* ---------- Regalo ---------- */
const G={
 abrazo:['🤗','un abrazo eterno, de esos que arreglan el día y calientan el alma. No caduca: úsalo cuando lo necesites.','Abrazo'],
 deseo:['🌠','un deseo para 2027: que todo lo que anhelas en silencio encuentre por fin su camino hasta ti.','Deseo'],
 estrella:['⭐','una estrella de la suerte para que te guíe cuando el camino se ponga oscuro y te recuerde cuánto vales.','Estrella'],
 cena:['🍽️','una cena de Nochebuena imaginaria: tu plato favorito, buena música, risas largas y la mejor compañía.','Cena'],
 carta:['✉️','una carta invisible escrita con todo lo que a veces no digo: gracias por existir en mi vida.','Carta'],
 chocolate:['🍫','una taza de chocolate caliente con malvaviscos, para los días fríos y las charlas largas.','Chocolate'],
 viaje:['✈️','un viaje imaginario a donde tú elijas, con buena compañía incluida y sin maletas que cargar.','Viaje'],
 musica:['🎶','una canción dedicada que suene cada vez que necesites recordar que alguien te quiere.','Canción'],
 vela:['🕯️','una vela de la esperanza encendida por ti, para que ninguna noche te encuentre sin luz.','Vela'],
 reno:['🦌','un reno mágico de Rodolfo que te lleve en su trineo a cumplir eso que tanto sueñas.','Reno'],
 campana:['🔔','una campanita de buena suerte: cada vez que la imagines sonar, algo bonito está por llegar.','Campana'],
 tiempo:['⏳','una tarde de mi tiempo, solo para ti: sin prisa, sin celular, solo conversación y café.','Tiempo']
};
function bloqueado(){return new Date()<new Date(y,11,25)&&location.hash!=='#prueba'}
/* ---------- Base de datos en la nube (Firebase Firestore) ---------- */
let DB=null;
try{if(window.firebase&&window.FIREBASE_CONFIG&&FIREBASE_CONFIG.apiKey&&!/TU_/.test(FIREBASE_CONFIG.apiKey)){
  firebase.initializeApp(FIREBASE_CONFIG);DB=firebase.firestore()}}catch(_){}
const ref=c=>DB.collection('gifts').doc(c);
const MIS='navidad_mis_regalos';
const misCodigos=()=>{try{return JSON.parse(localStorage.getItem(MIS)||'[]')}catch(_){return[]}};
const guardaCodigo=c=>{try{const l=misCodigos().filter(x=>x!==c);l.unshift(c);localStorage.setItem(MIS,JSON.stringify(l.slice(0,50)))}catch(_){}};
const enlace=c=>location.protocol.startsWith('http')?location.origin+location.pathname+'?c='+c+'#regalo':c;

let sel='abrazo',final='';
const grid=$('#grid');
Object.entries(G).forEach(([k,v])=>{const b=document.createElement('button');b.type='button';b.className='gf';
  b.setAttribute('role','radio');b.setAttribute('aria-checked',k===sel);
  const i=document.createElement('span');i.textContent=v[0];const l=document.createElement('small');l.textContent=v[2];b.append(i,l);
  b.onclick=()=>{sel=k;grid.querySelectorAll('.gf').forEach(o=>o.setAttribute('aria-checked',o===b))};grid.append(b)});
const AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const nuevoCod=()=>'NAV-'+Array.from({length:5},()=>AB[Math.floor(Math.random()*AB.length)]).join('');
function nota(t){const n=document.createElement('p');n.className='nota';n.textContent=t;$('#stage').append(n)}
function copiar(btn,txt,ok){navigator.clipboard.writeText(txt).then(()=>{btn.textContent=ok},()=>{btn.textContent='No se pudo copiar'})}
function mostrar(g){
  const st=$('#stage');st.textContent='';
  const box=document.createElement('button');box.className='box';box.setAttribute('aria-label','Abrir el regalo');
  box.innerHTML='<span class="b"></span><span class="l"></span>';
  const p=document.createElement('p');p.dataset.l='1';
  p.textContent=bloqueado()?'🔒 Envuelto con cariño. Se abre el 25 de diciembre.':'Toca el regalo para abrirlo';
  st.append(box,p);
  if(g.code){const c=document.createElement('p');c.className='code';c.textContent='Código: '+g.code;st.append(c)}
  box.onanimationend=()=>box.classList.remove('shake');
  box.onclick=()=>{
    if(box.classList.contains('open'))return;
    if(bloqueado()){box.classList.add('shake');p.textContent='🔒 Todavía no. Este regalo se abre el 25 de diciembre, ¡aguanta la curiosidad!';return}
    box.classList.add('open');
    const r=box.getBoundingClientRect();pop(r.left+75,r.top+20);burst(r.left+75,r.top-60);
    const t=G[g.tipo]||G.abrazo;
    final=`${g.para?'Feliz Navidad, '+g.para+'.':'Feliz Navidad.'} ${g.de?g.de+' quiere regalarte ':'Te regalo '}${t[1]} Que 2027 te abrace fuerte.`;
    p.remove();
    const d=document.createElement('div');d.className='reveal';
    const ic=document.createElement('span');ic.className='ic';ic.textContent=t[0];
    const tx=document.createElement('span');tx.textContent=final;
    const b=document.createElement('button');b.className='btn alt';b.style.marginTop='1rem';b.textContent='Copiar mensaje';
    b.onclick=()=>copiar(b,final,'Copiado');
    d.append(ic,tx,document.createElement('br'),b);st.append(d);
    if(DB&&g.code&&!g.abierto)ref(g.code).update({abiertoEn:Date.now()}).then(cargarMis).catch(()=>{});
  };
}
$('#bEnvolver').onclick=async()=>{
  const g={para:$('#para').value.trim(),de:$('#de').value.trim(),tipo:sel,code:nuevoCod()};
  mostrar(g);
  if(!DB){nota('La base de datos no está configurada, así que el regalo no se guardó en la nube. Revisa firebase-config.js.');return}
  try{
    await ref(g.code).set({para:g.para,de:g.de,tipo:g.tipo,creado:Date.now(),abiertoEn:null});
    guardaCodigo(g.code);cargarMis();
    nota('✅ Regalo guardado en la nube. Envía el enlace a '+(g.para||'esa persona')+'.');
    const b=document.createElement('button');b.className='btn';b.style.marginTop='.6rem';
    b.textContent=location.protocol.startsWith('http')?'Copiar enlace del regalo':'Copiar código';
    b.onclick=()=>copiar(b,enlace(g.code),'Copiado');$('#stage').append(b);
  }catch(e){nota('No se pudo guardar el regalo. Revisa tu conexión y las reglas de Firestore.')}
};
async function abrirCodigo(c){
  c=(c||'').trim().toUpperCase();const st=$('#stage');
  if(!/^NAV-[A-Z0-9]{5}$/.test(c)){st.textContent='';nota('Escribe un código válido, como NAV-7K3Q9.');return}
  if(!DB){st.textContent='';nota('La base de datos no está configurada.');return}
  try{const sn=await ref(c).get();
    if(!sn.exists){st.textContent='';nota('No encontré ningún regalo con ese código.');return}
    const d=sn.data();mostrar({para:d.para,de:d.de,tipo:d.tipo,code:c,abierto:!!d.abiertoEn})}
  catch(_){st.textContent='';nota('No se pudo buscar el regalo. Revisa tu conexión.')}
}
$('#bCod').onclick=()=>abrirCodigo($('#cod').value);
async function cargarMis(){
  const l=$('#mis'),cs=misCodigos();l.textContent='';
  if(!cs.length||!DB){const p=document.createElement('p');p.className='nota';p.textContent='Todavía no has enviado regalos desde este dispositivo.';l.append(p);return}
  const docs=await Promise.all(cs.map(c=>ref(c).get().then(s=>s.exists?{id:c,x:s.data()}:null).catch(()=>null)));
  docs.filter(Boolean).forEach(({id,x})=>{
    const t=G[x.tipo]||G.abrazo,it=document.createElement('div');it.className='item';
    const a=document.createElement('span');a.textContent=`${t[0]} ${t[2]} para ${x.para||'alguien especial'}`;
    const c=document.createElement('b');c.textContent=id;
    const e=document.createElement('small');e.textContent=x.abiertoEn?'Ya fue abierto':'Sin abrir';
    const b=document.createElement('button');b.className='btn alt';b.textContent='Copiar enlace';b.onclick=()=>copiar(b,enlace(id),'Copiado');
    it.append(a,c,e,b);l.append(it)})
}
cargarMis();
{const q=new URLSearchParams(location.search).get('c');if(q){$('#cod').value=q.toUpperCase();abrirCodigo(q)}}

/* ---------- Fondo ---------- */
const sc=$('#st'),sx=sc.getContext('2d');let SWd,SH,stars=[],shoot=null;
function skySize(){const d=Math.min(devicePixelRatio||1,2);SWd=innerWidth;SH=innerHeight;sc.width=SWd*d;sc.height=SH*d;sx.setTransform(d,0,0,d,0,0);
  stars=Array.from({length:Math.floor(SWd*SH/9000)},()=>({x:rnd(0,SWd),y:rnd(0,SH*.7),r:rnd(.4,1.5),p:rnd(0,6),s:rnd(.6,2)}))}
addEventListener('resize',skySize);skySize();
function sky(t){sx.clearRect(0,0,SWd,SH);sx.fillStyle='#fff';
  for(const s of stars){sx.globalAlpha=reduce?.7:.35+.65*Math.abs(Math.sin(t/1000*s.s+s.p));sx.fillRect(s.x,s.y,s.r,s.r)}
  if(!reduce){
    if(!shoot&&Math.random()<.0025)shoot={x:rnd(SWd*.3,SWd),y:rnd(0,SH*.3),l:1};
    if(shoot){sx.globalAlpha=shoot.l;sx.strokeStyle='#fff';sx.lineWidth=1.6;sx.beginPath();
      sx.moveTo(shoot.x,shoot.y);sx.lineTo(shoot.x+80*shoot.l,shoot.y-34*shoot.l);sx.stroke();
      shoot.x-=9;shoot.y+=4;shoot.l-=.02;if(shoot.l<=0)shoot=null}}
  sx.globalAlpha=1;requestAnimationFrame(sky)}
requestAnimationFrame(sky);
let px=-20;
while(px<1460){const h=rnd(40,105),w=h*.42,yb=rnd(272,296);
  for(let k=0;k<3;k++){const top=yb-h+k*h*.28,bot=top+h*.5,hf=w*(.45+k*.28);
    el('polygon',{points:`${px},${top} ${px-hf},${bot} ${px+hf},${bot}`,fill:'#08162b'},$('#pines'))}
  px+=rnd(18,46)}
