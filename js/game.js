const mandalas=['m01.jpg','m02.jpg','m03.jpg','m04.jpg','m05.jpg','m06.jpg','m07.jpg','m08.jpg','m09.jpg','m10.jpg','m11.jpg','m12.jpg','m13.jpg','m14.jpg','m15.jpg','m16.jpg','m17.jpg','m18.jpg'];
const mandalaNames=['DruiD MagicaL TribE VisioN','DruiD MagicaL TribE VisioN','Chaos Unleashed 1','Chaos Unleashed 2','Goddess of Grief 1','Goddess of Grief 2','Happiness Mandala 1','Mandala of Energy','Mandala of Happiness','Mandala of Inspiration 1','Mandala of Love 1','Mandala of Love 2','Mandala of Power','Mandala of Purification 1','Mandala of Vitality 1','Mandala of Wealth 1','Mandala of Wisdom','Chaos Unleashed 3'];
let notice='',over=false,mathStats=[],lastSettings=null,open=[],matched=0,turn=0,scores=[],lives=[],discount=[],turnLeft=30,saved=false,lock=false,combo=0,seconds=0,timer=null,paused=false,sound=true,mode={preview:2000,turn:30,lives:5,math:8,discount:false};
const board=document.getElementById('board'),statusEl=document.getElementById('status');
const turnOverlay=document.getElementById('turnOverlay'),turnNumber=document.getElementById('turnNumber');
const turnColors=['#ffd700','#7bc47f','#e879f9','#38bdf8','#fb923c','#f472b6','#a3e635','#c084fc'];
let turnOverlayTimer=null,turnOverlayActive=false;
function hideTurnOverlay(){clearTimeout(turnOverlayTimer);turnOverlayTimer=null;turnOverlayActive=false;if(turnOverlay){turnOverlay.hidden=true;turnOverlay.classList.remove('show')}}
function showTurnOverlay(){if(scores.length<2||over||!turnOverlay)return;const n=turn+1;turnNumber.textContent=n;turnOverlay.style.setProperty('--turn-color',turnColors[(n-1)%turnColors.length]);turnOverlay.setAttribute('aria-label','Player '+n+', your turn');turnOverlay.hidden=false;turnOverlay.classList.remove('show');void turnOverlay.offsetWidth;turnOverlay.classList.add('show');turnOverlayActive=true;lock=true;beep(500+n*60);clearTimeout(turnOverlayTimer);turnOverlayTimer=setTimeout(()=>{hideTurnOverlay();if(!over&&document.getElementById('modal').hidden)lock=false;update()},3000)}

function settingsSummary(s){return s?('Settings: '+s.players+' player'+(s.players>1?'s':'')+' · '+s.stage+' cards · '+s.diff):''}
function mathGraphSVG(stats){
  const data=(stats&&stats.length)?stats:[{correct:0,wrong:0}];
  const max=Math.max(1,...data.flatMap(d=>[d.correct||0,d.wrong||0]));
  const rowH=34,H=18+data.length*rowH*2,W=520,labelW=86,barMax=W-labelW-52;
  let rows='';
  data.forEach((d,i)=>{
    const y=10+i*rowH*2;
    const cw=Math.round(barMax*(d.correct||0)/max), ww=Math.round(barMax*(d.wrong||0)/max);
    rows+=`<text x="0" y="${y+16}" fill="#fff" font-size="14">Player ${i+1}</text>`
      +`<rect x="${labelW}" y="${y}" width="${cw}" height="14" rx="4" fill="#7bc47f"></rect><text x="${labelW+cw+6}" y="${y+12}" fill="#b9f6ca" font-size="13">✓ ${d.correct||0}</text>`
      +`<rect x="${labelW}" y="${y+rowH-14}" width="${ww}" height="14" rx="4" fill="#e57373"></rect><text x="${labelW+ww+6}" y="${y+rowH-2}" fill="#ffcdd2" font-size="13">✗ ${d.wrong||0}</text>`;
  });
  return `<h3>📊 Math bonus graph — correct ✓ vs wrong ✗</h3><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Math correct and wrong per player">${rows}</svg>`;
}
function renderMathGraph(){const el=document.getElementById('mathGraph');if(el)el.innerHTML=mathGraphSVG(mathStats);const mg=document.getElementById('modalGraph');if(mg)mg.innerHTML=mathGraphSVG(mathStats)}
function renderDiscount(){
  const el=document.getElementById('discountBar');if(!el)return;
  const best=Math.max(0,...discount);
  const pct=Math.min(100,Math.round(best/10000*100));
  el.innerHTML='🏆 NFT discount points: '+discount.map((d,i)=>'Player '+(i+1)+' '+d).join(' · ')
    +`<div class="disc-progress" role="progressbar" aria-valuemin="0" aria-valuemax="10000" aria-valuenow="${Math.min(best,10000)}"><i style="width:${pct}%"></i></div>`
    +'<small>Progress to 10,000 = 10% discount · 25,000 = 20% · Hard math bonus only (+100)</small>'
    +(notice?'<small>'+notice.replace(/^ ·/,'')+'</small>':'');
}

function showModal(){const ms=document.getElementById('modalSettings');if(ms)ms.textContent=settingsSummary(lastSettings);renderMathGraph();document.getElementById('modal').hidden=false}
function beep(f=660){if(!sound)return;try{const c=new AudioContext(),o=c.createOscillator();o.frequency.value=f;const g=c.createGain();g.gain.value=.015;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.12)}catch(e){}}
function save(){if(saved)return;saved=true;const name=document.getElementById('name').value||'Guest';let d=JSON.parse(localStorage.getItem('mm')||'{}');d[name]=(d[name]||0)+Math.max(...scores,0);localStorage.setItem('mm',JSON.stringify(d));let bank=JSON.parse(localStorage.getItem('mmDiscount')||'{}');bank[name]=(bank[name]||0)+(discount[0]||0);localStorage.setItem('mmDiscount',JSON.stringify(bank));leader()}
function leader(){let d=JSON.parse(localStorage.getItem('mm')||'{}');document.getElementById('leader').textContent='Leaderboard: '+Object.entries(d).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x.join(' ')).join(' · ');const name=document.getElementById('name').value||'Guest';let bank=JSON.parse(localStorage.getItem('mmDiscount')||'{}');const el=document.getElementById('discountBank');if(el)el.textContent='NFT discount points on this device ('+name+'): '+(bank[name]||0)+' · 10,000 = 10% · 25,000 = 20%'}
const nameEl=document.getElementById('name');nameEl.setAttribute('list','names');const dl=document.createElement('datalist');dl.id='names';document.body.appendChild(dl);function refreshNames(){const known=[...new Set(['CyBeRpRiEsT','John','Myrto',...Object.keys(JSON.parse(localStorage.getItem('mm')||'{}'))])];dl.innerHTML=known.map(n=>`<option value="${n}">`).join('');return known}refreshNames();nameEl.addEventListener('input',e=>{if(e.inputType&&e.inputType.startsWith('delete'))return;const v=nameEl.value;if(v.length<2)return;const hit=refreshNames().find(n=>n.toLowerCase().startsWith(v.toLowerCase())&&n.length>v.length);if(hit){nameEl.value=hit;nameEl.setSelectionRange(v.length,hit.length)}});
const dailyIdx=2+(new Date().getDate()%(mandalas.length-2));document.getElementById('daily').textContent='Daily mandala: '+mandalaNames[dailyIdx];leader();
function start(){hideTurnOverlay();over=false;document.getElementById('launch').hidden=true;document.getElementById('game').hidden=false;const p=+document.getElementById('players').value,n=+document.getElementById('stage').value,diff=document.getElementById('diff').value;lastSettings={players:p,stage:n,diff:diff};mathStats=Array.from({length:p},()=>({correct:0,wrong:0}));notice='';mode=diff==='Easy'?{preview:8000,turn:60,lives:10,math:20,discount:false}:{preview:2000,turn:30,lives:5,math:8,discount:diff==='Hard'};scores=Array(p).fill(0);lives=Array(p).fill(mode.lives);discount=Array(p).fill(0);turnLeft=mode.turn;saved=false;turn=0;matched=0;combo=0;seconds=0;clearInterval(timer);timer=setInterval(()=>{if(paused||over||turnOverlayActive)return;seconds++;if(scores.length>=2&&!lock&&document.getElementById('modal').hidden){turnLeft--;if(turnLeft<=0){timeoutTurn();return}}update()},1000);
let deck=[];const pool=[...mandalas.keys()].sort(()=>Math.random()-.5).slice(0,n/2);for(const m of pool){deck.push(m,m)}deck.sort(()=>Math.random()-.5);board.innerHTML='';const cols={16:4,24:5,36:6}[n]||4;board.dataset.cols=cols;board.dataset.rows=cols;board.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';board.style.gridTemplateRows='repeat('+cols+',minmax(0,1fr))';
deck.forEach((m,idx)=>{if(n===24&&idx===12){const c=document.createElement('div');c.className='board-center';c.setAttribute('aria-hidden','true');c.innerHTML='<img src="assets/logo.png" alt="">';board.appendChild(c)}const b=document.createElement('button');b.className='card';b.dataset.m=m;b.innerHTML='<img src="assets/logo.png">';b.onclick=()=>flip(b);board.appendChild(b)});lock=true;board.querySelectorAll('.card').forEach(c=>{const i=+c.dataset.m;c.innerHTML=`<img src="assets/mandalas/${mandalas[i]}"><img class="token" src="assets/dmtv.svg"><span class="wm-name">${mandalaNames[i]}</span>`;});renderDiscount();renderMathGraph();update();setTimeout(()=>{board.querySelectorAll('.card').forEach(c=>c.innerHTML='<img src="assets/logo.png">');lock=false;update()},mode.preview)}
function timeoutTurn(){open.forEach(x=>x.innerHTML='<img src="assets/logo.png">');open=[];combo=0;const who=turn;turn=(turn+1)%scores.length;while(lives[turn]<=0&&lives.some(x=>x>0))turn=(turn+1)%scores.length;turnLeft=mode.turn;notice=' · Time up Player '+(who+1)+' — turn passes';update();showTurnOverlay()}
function update(){const chip=(k,v)=>`<span class="hud-chip"><small>${k}</small><strong>${v}</strong></span>`;statusEl.innerHTML=chip('Player',turn+1)+chip('Score',scores.join(' / '))+chip('Lives',lives.join(' / '))+chip('Combo',combo)+chip('Time',seconds+'s')+(scores.length>=2?chip('Turn','⏱ '+turnLeft+'s'):'');renderDiscount()}
function flip(b){if(over||paused||lock||b.classList.contains('matched')||open.includes(b))return;beep();const i=+b.dataset.m;b.innerHTML=`<img src="assets/mandalas/${mandalas[i]}"><img class="token" src="assets/dmtv.svg"><span class="wm-name">${mandalaNames[i]}</span>`;open.push(b);if(open.length<2)return;lock=true;
if(open[0].dataset.m===open[1].dataset.m){open.forEach(x=>x.classList.add('matched'));combo++;const need=(+document.getElementById('stage').value===16?3:+document.getElementById('stage').value===24?4:5);if(combo%need===0){lives[turn]++;notice=' · +1 life Player '+(turn+1)}else notice='';scores[turn]+=10+combo*2;matched+=2;open=[];lock=false;beep(880);if(matched>=+document.getElementById('stage').value){mathBonus(()=>{over=true;clearInterval(timer);save();statusEl.textContent='Stage complete! '+scores.join('/');document.getElementById('modalText').textContent='Stage complete! Score '+scores.join(' / ');document.getElementById('watch').hidden=true;showModal()})}else{mathBonus();update()}}
else setTimeout(()=>{open.forEach(x=>x.innerHTML='<img src="assets/logo.png">');open=[];combo=0;const who=turn;lives[who]=Math.max(0,lives[who]-1);turn=(turn+1)%scores.length;while(lives[turn]<=0&&lives.some(x=>x>0))turn=(turn+1)%scores.length;turnLeft=mode.turn;if(lives.every(x=>x<=0)){over=true;clearInterval(timer);save();statusEl.textContent='Game over';document.getElementById('modalText').textContent=scores.length===1?'Game over — no lives left. Score '+scores[0]:'Game over — all players out. Scores '+scores.join('/');document.getElementById('watch').hidden=true;showModal()}else if(lives[who]===0){showTurnOverlay();document.getElementById('modalText').textContent='Player '+(who+1)+' is out';document.getElementById('watch').hidden=false;showModal();update()}else{update();showTurnOverlay()}lock=turnOverlayActive||over||!document.getElementById('modal').hidden},800)}
function makeMath(stage,diff){
 const level=(stage===36?3:stage===24?2:1)+(diff==='Hard'?1:diff==='Easy'?-1:0);
 const ops=level<=1?['+','-']:level===2?['+','-','x']:['+','-','x','/'];
 const op=ops[Math.floor(Math.random()*ops.length)];let a,b,ans;
 const r=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
 if(op==='+'){a=r(12,level>=3?180:90);b=r(9,level>=3?140:70);ans=a+b}
 else if(op==='-'){a=r(25,level>=3?220:120);b=r(9,a-5);ans=a-b}
 else if(op==='x'){a=r(3,level>=3?19:12);b=r(3,level>=3?15:9);ans=a*b}
 else{b=r(3,level>=3?16:12);ans=r(3,level>=3?18:12);a=b*ans}
 const opts=new Set([ans]);
 while(opts.size<3){const d=[1,-1,2,-2,10,-10,r(3,15),-r(3,15)][Math.floor(Math.random()*8)];if(ans+d>=0)opts.add(ans+d)}
 return{q:`${a} ${op==='x'?'×':op==='/'?'÷':op} ${b} = ?`,ans,opts:[...opts].sort(()=>Math.random()-.5)};
}
function mathBonus(done){lock=true;const who=turn;const m=makeMath(+document.getElementById('stage').value,document.getElementById('diff').value),box=document.getElementById('math');
box.hidden=false;box.innerHTML=`Bonus: ${m.q} `+m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join(' ')+' <span id="t">'+mode.math+'</span>';let t=mode.math;
let answered=false;const finish=(ok)=>{if(answered)return;answered=true;clearInterval(iv);if(mathStats[who])mathStats[who][ok?'correct':'wrong']++;renderMathGraph();box.hidden=true;lock=false;done?done():update()};const iv=setInterval(()=>{t--;const e=document.getElementById('t');if(e)e.textContent=t;if(t<=0)finish(false)},1000);
box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{const ok=+btn.dataset.o===m.ans;if(ok){scores[who]+=5;if(mode.discount){discount[who]+=100;notice=' · +100 discount points Player '+(who+1)}}finish(ok)})}
document.getElementById('start').onclick=start;
document.getElementById('pause').onclick=()=>{paused=!paused;statusEl.textContent=paused?'Paused':'';if(!paused)update()};
const music=document.getElementById('music'),soundBtn=document.getElementById('sound');
const tracks=[{name:'AUM',src:'music/aum.mp3'},{name:'DOUBTS?',src:'music/doubts.mp3'},{name:'ZEUS',src:'music/zeus.mp3'}];let trackIdx=0,trackFails=0;
function showTrack(){const el=document.getElementById('trackName');if(el)el.textContent=tracks[trackIdx].name}
function playMusic(){if(!sound)return;music.play().catch(()=>{})} // browsers may block autoplay until first tap; sound stays ON
function setSound(on){sound=on;soundBtn.textContent=sound?'🔊 Sound ON':'🔇 Sound OFF';soundBtn.setAttribute('aria-pressed',sound);if(sound)playMusic();else music.pause()}
function nextTrack(){trackIdx=(trackIdx+1)%tracks.length;music.src=tracks[trackIdx].src;showTrack();if(sound)playMusic()}
music.addEventListener('ended',()=>{trackFails=0;nextTrack()});
music.addEventListener('error',()=>{if(++trackFails<tracks.length)nextTrack()});
soundBtn.onclick=()=>setSound(!sound);
document.getElementById('nextTrack').onclick=()=>{trackFails=0;nextTrack()};
showTrack();setSound(true);
// If autoplay was blocked, start on the first interaction anywhere (main screen included); music element lives outside launch/game, so it continues through play and game over.
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{if(sound&&music.paused)playMusic()},{once:false}));
document.getElementById('share').onclick=async()=>{const score=Math.max(...scores,0);const txt='🕉️ Mandala Memory — DruiD MagicaL TribE\nFind the NFT mandala pairs, answer the math bonus, keep your lives.\nMusic by DruiD MagicaL TribE · druidmagicaltribe.com · NFT: rarible.com/DruiD_MagicaL_TribE\nMy score: '+score+'\nDeveloped by John and Ren';
try{const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d');x.fillStyle='#0b1020';x.fillRect(0,0,1080,1080);const img=new Image();img.src='assets/mandalas/'+mandalas[dailyIdx];await img.decode();x.drawImage(img,190,40,700,700);x.textAlign='center';x.fillStyle='#ffd700';x.font='64px Georgia';x.fillText('Mandala Memory',540,820);x.fillStyle='#fff';x.font='40px Georgia';x.fillText('DruiD MagicaL TribE · Score '+score,540,880);x.font='30px Georgia';x.fillText('Music by DruiD MagicaL TribE · druidmagicaltribe.com',540,935);x.fillText('NFT: rarible.com/DruiD_MagicaL_TribE',540,980);x.fillText('Developed by John and Ren',540,1025);const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],'mandala-memory-score.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({title:'Mandala Memory — DruiD MagicaL TribE',text:txt,url:location.href,files:[file]});return}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click()}catch(e){navigator.share?navigator.share({title:'Mandala Memory — DruiD MagicaL TribE',text:txt,url:location.href}):alert(txt)}};
document.getElementById('again').onclick=()=>{document.getElementById('modal').hidden=true;if(lastSettings){document.getElementById('players').value=lastSettings.players;document.getElementById('stage').value=lastSettings.stage;document.getElementById('diff').value=lastSettings.diff}start()};document.getElementById('changeSettings').onclick=()=>{hideTurnOverlay();clearInterval(timer);over=true;document.getElementById('modal').hidden=true;document.getElementById('game').hidden=true;document.getElementById('launch').hidden=false;leader()};document.getElementById('watch').onclick=()=>{document.getElementById('modal').hidden=true;if(!over&&!turnOverlayActive)lock=false;update()};document.getElementById('exit').onclick=()=>{hideTurnOverlay();clearInterval(timer);over=true;document.getElementById('modal').hidden=true;document.getElementById('game').hidden=true;document.getElementById('launch').hidden=false;leader()};
