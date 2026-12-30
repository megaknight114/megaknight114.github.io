const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const players=Array.from(document.querySelectorAll('[data-movie]'),el=>{
 const video=el.querySelector('video'),seek=el.querySelector('input'),toggle=el.querySelector('.toggle'),full=el.querySelector('.expand'),time=el.querySelector('.time');
 video.controls=false;video.muted=true;el.querySelector('.controls').hidden=false;
 let state={video,el,manual:null,seen:false};
 function play(){video.play().catch(()=>el.classList.remove('playing'))}
 function update(){
  let active=document.fullscreenElement===el||state.seen;
  if(active&&!document.hidden&&(state.manual??!reduced.matches))play();else video.pause()
 }
 state.update=update;
 function switchState(){state.manual=video.paused;if(state.manual)play();else video.pause()}
 function wake(){el.classList.add('awake');clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('awake'),2000)}
 toggle.onclick=video.onclick=()=>{wake();switchState()};
 function refresh(){el.classList.toggle('playing',!video.paused);toggle.setAttribute('aria-label',video.paused?'Play':'Pause')}
 video.onpause=video.onplay=refresh;
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 function position(){
  if(!video.duration || seek.matches(':active'))return;
  const progress=video.currentTime*100/video.duration;
  seek.value=progress;seek.style.setProperty('--seek',progress+'%');
  time.textContent=clock(video.currentTime)+' / '+clock(video.duration);
  seek.setAttribute('aria-valuetext',time.textContent)
 }
 video.ontimeupdate=video.onloadedmetadata=position;
 seek.oninput=()=>{wake();seek.style.setProperty('--seek',seek.value+'%');if(video.duration)video.currentTime=Number(seek.value)*video.duration/100};
 full.onclick=async()=>{try{
 if(document.fullscreenElement)await document.exitFullscreen();
 else if(el.requestFullscreen)await el.requestFullscreen();
 else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();else window.open(video.currentSrc)
 }catch{window.open(video.currentSrc)}};
 el.onkeydown=e=>{if(e.key===' '&&e.target===el){e.preventDefault();switchState()}};
 new IntersectionObserver(([entry])=>{state.seen=entry.intersectionRatio>=.45;update()},{threshold:[0,.45,1]}).observe(el);
 el.addEventListener('pointermove',wake);el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')wake()});
 document.addEventListener('visibilitychange',update);
 document.addEventListener('fullscreenchange',()=>{full.setAttribute('aria-label',document.fullscreenElement===el?'Exit full screen':'Full screen');update()});
 reduced.addEventListener('change',update);
 return state
});
