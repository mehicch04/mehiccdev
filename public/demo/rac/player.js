(function(){
const P_=new URLSearchParams(location.search),EMBED=P_.has('embed'),REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches,POSTER=2.6;
const stage=document.getElementById('stage');
function fit(){const w=innerWidth,h=innerHeight,k=Math.min(w/1920,h/1080);stage.style.transform=`translate(${(w-1920*k)/2}px,${(h-1080*k)/2}px) scale(${k})`}
addEventListener('resize',fit);fit();
if(EMBED){new ResizeObserver(fit).observe(document.documentElement)}
let ready=false,playing=false,started=false,pos=0,t0=0,raf=0,want=null;
let ac=null,buf=null,src=null;
try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}
if(ac)fetch(document.body.dataset.audio).then(r=>r.arrayBuffer()).then(a=>new Promise((ok,no)=>ac.decodeAudioData(a,ok,no))).then(b=>{buf=b;if(playing)startAudio()}).catch(()=>{});
function startAudio(){stopAudio();if(!ac||!buf||ac.state!=='running'||!playing)return;src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);try{src.start(0,Math.min(pos,buf.duration-.01))}catch(e){}}
function stopAudio(){if(src){try{src.stop()}catch(e){}src.disconnect();src=null}}
function unlock(){if(ac&&ac.state!=='running')ac.resume().then(()=>{if(playing)startAudio()}).catch(()=>{})}
function tick(now){pos=(now-t0)/1000;if(pos>=DUR){pos=DUR;render(pos);playing=false;stopAudio();return}render(pos);raf=requestAnimationFrame(tick)}
function play(){if(!ready){want='play';return}if(playing)return;if(pos>=DUR)pos=0;started=true;playing=true;t0=performance.now()-pos*1000;cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);startAudio()}
function pause(){playing=false;cancelAnimationFrame(raf);stopAudio()}
function replay(){if(!ready){want='replay';return}pause();pos=0;play()}
function toggle(){unlock();if(playing)pause();else if(!started||pos>=DUR)replay();else play()}
function poster(){render(POSTER)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
const wait=setInterval(()=>{if(!window.READY)return;clearInterval(wait);ready=true;
 if(REDUCED||EMBED)poster();else play();
 if(want==='play'&&!REDUCED)play();if(want==='replay')replay();want=null},30);
if(!EMBED){stage.addEventListener('click',toggle)}
if(EMBED){
 addEventListener('message',e=>{if(e.origin!==location.origin)return;const m=e.data||{};
  if(m.type==='unlock-audio')unlock();
  if(m.type==='lang'&&(m.lang==='bs'||m.lang==='en')&&m.lang!==document.documentElement.lang){const u=new URL(location.href);u.searchParams.set('lang',m.lang);location.replace(u)}
  if(m.type==='visible'&&!REDUCED){if(!started)replay();else if(!playing&&pos<DUR)play()}
  if(m.type==='hidden'&&playing)pause();
  if(m.type==='toggle')toggle();
  if(m.type==='replay'){unlock();replay()}
 });
 let last=null;setInterval(()=>{if(playing!==last){last=playing;parent.postMessage({type:'demo-state',playing},location.origin)}},250);
 const rh=()=>parent.postMessage({type:'demo-height',h:Math.ceil(document.documentElement.scrollHeight)},location.origin);addEventListener('load',rh);rh();
}
})();
