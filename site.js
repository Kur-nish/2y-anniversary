const deco=document.querySelector('.decor');if(deco){const symbols=['♡','✿','✧','♥','❀'];for(let i=0;i<22;i++){const s=document.createElement('span');s.className='float';s.textContent=symbols[i%symbols.length];s.style.left=(Math.random()*100)+'%';s.style.fontSize=(13+Math.random()*18)+'px';s.style.animationDuration=(14+Math.random()*17)+'s';s.style.animationDelay=(-Math.random()*25)+'s';deco.appendChild(s)}}
const songId='nD7F40pQpyc';const songFrame=document.getElementById('siteSong');const songBtn=document.getElementById('songToggle');const songUrl='https://www.youtube-nocookie.com/embed/'+songId+'?autoplay=1&enablejsapi=1&playsinline=1&rel=0';if(songFrame){songFrame.src=songUrl;}
if(songBtn&&songFrame){songBtn.addEventListener('click',()=>{songFrame.src=songUrl;songBtn.textContent='♫';songBtn.setAttribute('aria-label','Be Intehaan playback requested');});}
// Anniversary countdown gate: 11 December 2026, 00:00 Mauritius time (UTC+4).
(()=>{
  const unlockAt=Date.parse('2026-12-10T20:00:00Z');
  if(Date.now()>=unlockAt){
    document.body.classList.add('anniversary-unlocked');
    return;
  }
  const gate=document.createElement('section');
  gate.id='anniversaryLock';
  gate.className='anniversary-lock';
  gate.setAttribute('aria-label','Anniversary countdown');
  gate.innerHTML=`
    <div class="anniversary-lock-card">
      <div class="anniversary-lock-flower" aria-hidden="true">🌷</div>
      <p class="anniversary-lock-eyebrow">A little surprise is waiting</p>
      <h1>Our little world<br><em>opens soon</em> ♡</h1>
      <p class="anniversary-lock-copy">Every memory, every letter and every little surprise is waiting for you.</p>
      <div class="anniversary-countdown" role="timer" aria-live="off">
        <div><strong id="annDays">00</strong><span>days</span></div>
        <div><strong id="annHours">00</strong><span>hours</span></div>
        <div><strong id="annMinutes">00</strong><span>minutes</span></div>
        <div><strong id="annSeconds">00</strong><span>seconds</span></div>
      </div>
      <p class="anniversary-lock-date">11 December 2026 · 12:00 AM<br>Mauritius time</p>
      <div class="anniversary-lock-hearts" aria-hidden="true">♡　✿　♡　✧　♡</div>
      <p class="anniversary-lock-signoff">Made with love, just for you</p>
    </div>`;
  document.body.appendChild(gate);
  const pad=n=>String(n).padStart(2,'0');
  let timer=null;
  let unlocked=false;
  const unlock=()=>{
    if(unlocked)return;
    unlocked=true;
    document.body.classList.add('anniversary-unlocked');
    gate.classList.add('is-unlocking');
    window.setTimeout(()=>gate.remove(),950);
    if(timer!==null)window.clearInterval(timer);
  };
  const tick=()=>{
    const remaining=unlockAt-Date.now();
    if(remaining<=0){unlock();return;}
    const total=Math.floor(remaining/1000);
    document.getElementById('annDays').textContent=pad(Math.floor(total/86400));
    document.getElementById('annHours').textContent=pad(Math.floor(total%86400/3600));
    document.getElementById('annMinutes').textContent=pad(Math.floor(total%3600/60));
    document.getElementById('annSeconds').textContent=pad(total%60);
  };
  tick();
  if(!unlocked)timer=window.setInterval(tick,250);
})();
