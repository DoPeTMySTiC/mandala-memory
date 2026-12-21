const mandalas=['m01.jpg','m02.jpg','m03.jpg','m04.jpg','m05.jpg','m06.jpg','m07.jpg','m08.jpg','m09.jpg','m10.jpg','m11.jpg','m12.jpg','m13.jpg','m14.jpg','m15.jpg','m16.jpg','m17.jpg','m18.jpg'];
const mandalaNames=['DruiD MagicaL TribE VisioN','DruiD MagicaL TribE VisioN','Chaos Unleashed 1','Chaos Unleashed 2','Goddess of Grief 1','Goddess of Grief 2','Happiness Mandala 1','Mandala of Energy','Mandala of Happiness','Mandala of Inspiration 1','Mandala of Love 1','Mandala of Love 2','Mandala of Power','Mandala of Purification 1','Mandala of Vitality 1','Mandala of Wealth 1','Mandala of Wisdom','Chaos Unleashed 3'];
let notice='',over=false,mathStats=[],lastSettings=null,open=[],matched=0,turn=0,scores=[],lives=[],discount=[],correctStreak=[],turnLeft=30,saved=false,lock=false,combo=0,seconds=0,timer=null,paused=false,sound=true,mode={preview:2000,turn:30,lives:5,math:8,discount:false,extraLifeEvery:5};
const board=document.getElementById('board'),statusEl=document.getElementById('status');
const turnOverlay=document.getElementById('turnOverlay'),turnNumber=document.getElementById('turnNumber'),turnKicker=document.getElementById('turnKicker'),turnWord=document.getElementById('turnWord'),turnSuffix=document.getElementById('turnSuffix');
const turnColors=['#ffd700','#7bc47f','#e879f9','#38bdf8','#fb923c','#f472b6','#a3e635','#c084fc'];
let turnOverlayTimer=null,turnOverlayActive=false;
let exitConfirmOpen=false,pausedBeforeExit=false;
let previewTimer=null,previewEndsAt=0,previewRemaining=0,previewActive=false;
function clearPreviewTimer(){clearTimeout(previewTimer);previewTimer=null}
function endPreviewNow(){clearPreviewTimer();previewActive=false;previewRemaining=0;board.querySelectorAll('.card').forEach(c=>c.innerHTML='<img src="assets/logo.png">');lock=false;update()}
function schedulePreview(){clearPreviewTimer();if(!previewActive||paused||exitConfirmOpen)return;previewEndsAt=Date.now()+previewRemaining;previewTimer=setTimeout(endPreviewNow,previewRemaining)}
function freezePreview(){if(!previewActive||!previewTimer)return;previewRemaining=Math.max(0,previewEndsAt-Date.now());clearPreviewTimer()}
function cancelPreview(){clearPreviewTimer();previewActive=false;previewRemaining=0}
let mathTimer=null,mathEndsAt=0,mathRemaining=0,mathActive=false,mathGeneration=0,mathFinish=null;
function clearMathTimer(){clearInterval(mathTimer);mathTimer=null}
function syncMathButtons(){document.querySelectorAll('#math button').forEach(b=>{b.disabled=paused||exitConfirmOpen||!mathActive})}
function scheduleMath(){clearMathTimer();syncMathButtons();if(!mathActive)return;mathEndsAt=Date.now()+mathRemaining;mathTimer=setInterval(()=>{if(!mathActive)return;mathRemaining=Math.max(0,mathEndsAt-Date.now());const e=document.getElementById('t');if(e)e.textContent=Math.ceil(mathRemaining/1000);if(mathRemaining<=0&&mathFinish)mathFinish(false)},100)}
function cancelMath(){mathGeneration++;clearMathTimer();mathActive=false;mathFinish=null;mathRemaining=0;const box=document.getElementById('math');if(box)box.hidden=true;syncMathButtons()}
function hideTurnOverlay(){clearTimeout(turnOverlayTimer);turnOverlayTimer=null;turnOverlayActive=false;if(turnOverlay){turnOverlay.hidden=true;turnOverlay.classList.remove('show');turnOverlay.classList.remove('winner')}}
function showOverlayGraphic(opts){if(!turnOverlay){if(opts.done)opts.done();return}turnKicker.innerHTML=opts.kicker;turnWord.textContent=opts.word;turnNumber.textContent=opts.number;turnSuffix.textContent=opts.suffix||'';turnOverlay.style.setProperty('--turn-color',opts.color);turnOverlay.setAttribute('aria-label',opts.label);turnOverlay.classList.toggle('winner',!!opts.winner);turnOverlay.hidden=false;turnOverlay.classList.remove('show');void turnOverlay.offsetWidth;turnOverlay.classList.add('show');turnOverlayActive=true;lock=true;beep(opts.beep||660);clearTimeout(turnOverlayTimer);turnOverlayTimer=setTimeout(()=>{hideTurnOverlay();if(opts.done)opts.done();else if(!over&&document.getElementById('modal').hidden){lock=false;update()}},3000)}
function showTurnOverlay(){if(scores.length<2||over||!turnOverlay)return;const n=turn+1;showOverlayGraphic({kicker:'&#10022; YOUR TURN &#10022;',word:'PLAYER',number:n,suffix:'',color:turnColors[(n-1)%turnColors.length],label:'Player '+n+', your turn',beep:500+n*60})}
function winnerIndex(){if(!scores.length)return null;const best=Math.max(...scores);const tied=scores.map((v,i)=>v===best?i:null).filter(v=>v!==null);return tied.length===1?tied[0]:tied}
function showWinnerGraphic(done){const w=winnerIndex();if(w===null){done();return}if(Array.isArray(w)){showOverlayGraphic({kicker:'&#10022; DRAW &#10022;',word:'PLAYERS',number:w.map(i=>i+1).join(' · '),suffix:'TIED!',color:'#ffd700',label:'Draw, players '+w.map(i=>i+1).join(' and ')+' tied',winner:true,beep:880,done});return}showOverlayGraphic({kicker:'&#10022; WINNER &#10022;',word:'PLAYER',number:w+1,suffix:'WINS!',color:turnColors[w%turnColors.length],label:'Player '+(w+1)+' wins',winner:true,beep:880,done})}
function endWithWinner(modalText,statusText){cancelMath();over=true;clearInterval(timer);save();update();document.getElementById('modalText').textContent=modalText;document.getElementById('watch').hidden=true;lock=true;showWinnerGraphic(()=>{showModal()})}
function centerBoardOnScreen(){try{const r=board.getBoundingClientRect();const y=(window.scrollY||0)+r.top+r.height/2-window.innerHeight/2;window.scrollTo({top:Math.max(0,y),behavior:'auto'})}catch(e){}}
const heartFloat=document.getElementById('heartFloat'),heartLabel=document.getElementById('heartLabel');
let heartTimer=null;
function hideHeartFloat(){clearTimeout(heartTimer);heartTimer=null;if(heartFloat){heartFloat.hidden=true;heartFloat.classList.remove('show')}}
function floatHeart(player){if(!heartFloat)return;try{const r=board.getBoundingClientRect();heartFloat.style.left=r.left+'px';heartFloat.style.top=r.top+'px';heartFloat.style.width=r.width+'px';heartFloat.style.height=r.height+'px'}catch(e){}if(heartLabel)heartLabel.textContent='+1 LIFE · PLAYER '+(player+1);heartFloat.setAttribute('aria-label','Extra life earned, player '+(player+1));heartFloat.querySelectorAll('.mini-heart').forEach(e=>e.remove());const main=heartFloat.querySelector('.heart-main');if(main){for(let i=0;i<6;i++){const m=main.cloneNode(true);m.classList.remove('heart-main');m.classList.add('mini-heart');m.style.left=(14+i*14)+'%';m.style.animationDelay=(i*0.12)+'s';heartFloat.appendChild(m)}}heartFloat.hidden=false;heartFloat.classList.remove('show');void heartFloat.offsetWidth;heartFloat.classList.add('show');setTimeout(()=>beep(1175),140);clearTimeout(heartTimer);heartTimer=setTimeout(hideHeartFloat,2400)}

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
    +'<small>Progress to 10,000 = 10% discount · 25,000 = 20% · Hard math bonus only (+25)</small>'
    +(notice?'<small>'+notice.replace(/^ ·/,'')+'</small>':'');
}

function renderExtraLife(){const el=document.getElementById('extraLifeBar');if(!el)return;const every=mode.extraLifeEvery||5;const diff=lastSettings?lastSettings.diff:'';el.innerHTML='❤️ Extra life every '+every+' correct pairs in a row'+(diff?' ('+diff+')':'')+': '+correctStreak.map((c,i)=>'Player '+(i+1)+': '+c+'/'+every+' in a row').join(' · ')+'<small>+1 life at '+every+' correct pairs in a row; a miss resets that player’s count to 0 — Easy: 3 · Medium: 5 · Hard: 10</small>'}
function showModal(){const ms=document.getElementById('modalSettings');if(ms)ms.textContent=settingsSummary(lastSettings);renderMathGraph();document.getElementById('modal').hidden=false}
let audioCtx=null;function beep(f=660){if(!sound)return;try{audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.012,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+.13)}catch(e){}}
function save(){if(saved)return;saved=true;const name=document.getElementById('name').value||'Guest';let d=JSON.parse(localStorage.getItem('mm')||'{}');d[name]=(d[name]||0)+Math.max(...scores,0);localStorage.setItem('mm',JSON.stringify(d));let bank=JSON.parse(localStorage.getItem('mmDiscount')||'{}');bank[name]=(bank[name]||0)+(discount[0]||0);localStorage.setItem('mmDiscount',JSON.stringify(bank));leader()}
function leader(){let d=JSON.parse(localStorage.getItem('mm')||'{}');document.getElementById('leader').textContent='Leaderboard: '+Object.entries(d).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x.join(' ')).join(' · ');const name=document.getElementById('name').value||'Guest';let bank=JSON.parse(localStorage.getItem('mmDiscount')||'{}');const el=document.getElementById('discountBank');if(el)el.textContent='NFT discount points on this device ('+name+'): '+(bank[name]||0)+' · 10,000 = 10% · 25,000 = 20%'}
const nameEl=document.getElementById('name');nameEl.setAttribute('list','names');const dl=document.createElement('datalist');dl.id='names';document.body.appendChild(dl);function refreshNames(){const known=[...new Set(['CyBeRpRiEsT','John','Myrto',...Object.keys(JSON.parse(localStorage.getItem('mm')||'{}'))])];dl.innerHTML=known.map(n=>`<option value="${n}">`).join('');return known}refreshNames();nameEl.addEventListener('input',e=>{if(e.inputType&&e.inputType.startsWith('delete'))return;const v=nameEl.value;if(v.length<2)return;const hit=refreshNames().find(n=>n.toLowerCase().startsWith(v.toLowerCase())&&n.length>v.length);if(hit){nameEl.value=hit;nameEl.setSelectionRange(v.length,hit.length)}});
const dailyIdx=2+(new Date().getDate()%(mandalas.length-2));document.getElementById('daily').textContent='Daily mandala: '+mandalaNames[dailyIdx];leader();
function start(){hideTurnOverlay();hideHeartFloat();hideExitConfirm();cancelPreview();cancelMath();paused=false;syncPauseBtn();over=false;document.getElementById('launch').hidden=true;document.getElementById('game').hidden=false;const p=+document.getElementById('players').value,n=+document.getElementById('stage').value,diff=document.getElementById('diff').value;lastSettings={players:p,stage:n,diff:diff};mathStats=Array.from({length:p},()=>({correct:0,wrong:0}));notice='';mode=diff==='Easy'?{preview:8000,turn:60,lives:10,math:20,discount:false,extraLifeEvery:3}:diff==='Hard'?{preview:2000,turn:30,lives:5,math:8,discount:true,extraLifeEvery:10}:{preview:2000,turn:30,lives:5,math:8,discount:false,extraLifeEvery:5};scores=Array(p).fill(0);lives=Array(p).fill(mode.lives);discount=Array(p).fill(0);correctStreak=Array(p).fill(0);turnLeft=mode.turn;saved=false;turn=0;matched=0;combo=0;seconds=0;clearInterval(timer);timer=setInterval(()=>{if(paused||over||turnOverlayActive)return;seconds++;if(scores.length>=2&&!lock&&document.getElementById('modal').hidden){turnLeft--;if(turnLeft<=0){timeoutTurn();return}}update()},1000);
let deck=[];const pool=[...mandalas.keys()].sort(()=>Math.random()-.5).slice(0,n/2);for(const m of pool){deck.push(m,m)}deck.sort(()=>Math.random()-.5);board.innerHTML='';const cols={16:4,24:5,36:6}[n]||4;board.dataset.cols=cols;board.dataset.rows=cols;board.style.gridTemplateColumns='repeat('+cols+',minmax(0,1fr))';board.style.gridTemplateRows='repeat('+cols+',minmax(0,1fr))';
deck.forEach((m,idx)=>{if(n===24&&idx===12){const c=document.createElement('div');c.className='board-center';c.setAttribute('aria-hidden','true');c.innerHTML='<img src="assets/logo.png" alt="">';board.appendChild(c)}const b=document.createElement('button');b.className='card';b.dataset.m=m;b.innerHTML='<img src="assets/logo.png">';b.onclick=()=>flip(b);board.appendChild(b)});lock=true;board.querySelectorAll('.card').forEach(c=>{const i=+c.dataset.m;c.innerHTML=`<img src="assets/mandalas/${mandalas[i]}"><img class="token" src="assets/dmtv.svg"><span class="wm-name">${mandalaNames[i]}</span>`;});renderDiscount();renderMathGraph();renderExtraLife();update();requestAnimationFrame(()=>requestAnimationFrame(centerBoardOnScreen));setTimeout(centerBoardOnScreen,60);previewActive=true;previewRemaining=mode.preview;schedulePreview()}
function timeoutTurn(){open.forEach(x=>x.innerHTML='<img src="assets/logo.png">');open=[];combo=0;const who=turn;correctStreak[who]=0;turn=(turn+1)%scores.length;while(lives[turn]<=0&&lives.some(x=>x>0))turn=(turn+1)%scores.length;turnLeft=mode.turn;notice=' · Time up Player '+(who+1)+' — turn passes';update();showTurnOverlay()}
function update(){const chip=(k,v)=>`<span class="hud-chip"><small>${k}</small><strong>${v}</strong></span>`;statusEl.innerHTML=chip('Player',turn+1)+chip('Score',scores.join(' / '))+chip('Lives',lives.join(' / '))+chip('Combo',combo)+chip('Time',seconds+'s')+(scores.length>=2?chip('Turn','⏱ '+turnLeft+'s'):'');renderDiscount();renderExtraLife()}
function flip(b){if(over||paused||exitConfirmOpen||lock||b.classList.contains('matched')||open.includes(b))return;beep();const i=+b.dataset.m;b.innerHTML=`<img src="assets/mandalas/${mandalas[i]}"><img class="token" src="assets/dmtv.svg"><span class="wm-name">${mandalaNames[i]}</span>`;open.push(b);if(open.length<2)return;lock=true;
if(open[0].dataset.m===open[1].dataset.m){open.forEach(x=>x.classList.add('matched'));combo++;correctStreak[turn]++;const need=mode.extraLifeEvery||5;if(correctStreak[turn]>=need){lives[turn]++;correctStreak[turn]=0;notice=' · ❤️ +1 extra life Player '+(turn+1)+' ('+need+' in a row)';floatHeart(turn)}else notice='';scores[turn]+=10+combo*2;matched+=2;open=[];lock=false;beep(880);if(matched>=+document.getElementById('stage').value){update();endWithWinner('Stage complete! Score '+scores.join(' / '),'Stage complete! '+scores.join('/'))}else{mathBonus();update()}}
else {const resolveMiss=()=>{if(exitConfirmOpen){setTimeout(resolveMiss,250);return}open.forEach(x=>x.innerHTML='<img src="assets/logo.png">');open=[];combo=0;const who=turn;correctStreak[who]=0;lives[who]=Math.max(0,lives[who]-1);turn=(turn+1)%scores.length;while(lives[turn]<=0&&lives.some(x=>x>0))turn=(turn+1)%scores.length;turnLeft=mode.turn;if(lives.every(x=>x<=0)){if(scores.length===1){over=true;clearInterval(timer);save();update();document.getElementById('modalText').textContent='Game over — no lives left. Score '+scores[0];document.getElementById('watch').hidden=true;showModal()}else{endWithWinner('Game over — all players out. Scores '+scores.join('/'),'Game over')}}else if(lives[who]===0){showTurnOverlay();document.getElementById('modalText').textContent='Player '+(who+1)+' is out';document.getElementById('watch').hidden=false;showModal();update()}else{update();showTurnOverlay()}lock=turnOverlayActive||over||!document.getElementById('modal').hidden};setTimeout(resolveMiss,800)}}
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
function mathBonus(done){cancelMath();lock=true;const who=turn;const m=makeMath(+document.getElementById('stage').value,document.getElementById('diff').value),box=document.getElementById('math');
box.hidden=false;box.innerHTML=`Bonus: ${m.q} `+m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join(' ')+' <span id="t">'+mode.math+'</span>';
const gen=++mathGeneration;mathActive=true;mathRemaining=mode.math*1000;let answered=false;
const finish=(ok)=>{if(answered||gen!==mathGeneration||!mathActive)return;answered=true;clearMathTimer();mathActive=false;mathFinish=null;mathRemaining=0;mathGeneration++;if(mathStats[who])mathStats[who][ok?'correct':'wrong']++;renderMathGraph();box.hidden=true;lock=false;done?done():update()};
mathFinish=finish;
box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{if(gen!==mathGeneration||!mathActive||paused||exitConfirmOpen)return;const ok=+btn.dataset.o===m.ans;if(ok){scores[who]+=5;if(mode.discount){discount[who]+=25;notice=' · +25 discount points Player '+(who+1)}}finish(ok)});
scheduleMath()}
document.getElementById('start').onclick=start;
const pauseBtn=document.getElementById('pause');
function syncPauseBtn(){if(pauseBtn)pauseBtn.textContent=paused?'Resume':'Pause';const b=document.getElementById('pausedBadge');if(b)b.hidden=!paused}
function hideExitConfirm(){exitConfirmOpen=false;const c=document.getElementById('exitConfirm');if(c)c.hidden=true}
function goToLounge(){hideTurnOverlay();hideHeartFloat();hideExitConfirm();cancelPreview();cancelMath();clearInterval(timer);over=true;paused=false;syncPauseBtn();lock=false;open=[];document.getElementById('math').hidden=true;document.getElementById('modal').hidden=true;document.getElementById('game').hidden=true;document.getElementById('launch').hidden=false;leader();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}}
function openExitConfirm(){if(document.getElementById('game').hidden||exitConfirmOpen)return;pausedBeforeExit=paused;paused=true;exitConfirmOpen=true;freezePreview();syncMathButtons();document.getElementById('exitConfirm').hidden=false;const keep=document.getElementById('cancelExit');if(keep&&keep.focus)keep.focus()}
function cancelExitConfirm(){if(!exitConfirmOpen)return;hideExitConfirm();paused=pausedBeforeExit;syncPauseBtn();syncMathButtons();update();if(!paused){schedulePreview()}}
pauseBtn.onclick=()=>{if(exitConfirmOpen)return;paused=!paused;syncPauseBtn();if(paused){freezePreview();syncMathButtons();update()}else{schedulePreview();syncMathButtons();update()}};
document.getElementById('exitGame').onclick=openExitConfirm;
document.getElementById('cancelExit').onclick=cancelExitConfirm;
document.getElementById('confirmExit').onclick=goToLounge;
document.addEventListener('keydown',e=>{if(exitConfirmOpen&&e.key==='Escape')cancelExitConfirm()});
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
document.getElementById('again').onclick=()=>{document.getElementById('modal').hidden=true;if(lastSettings){document.getElementById('players').value=lastSettings.players;document.getElementById('stage').value=lastSettings.stage;document.getElementById('diff').value=lastSettings.diff}start()};document.getElementById('changeSettings').onclick=goToLounge;document.getElementById('watch').onclick=()=>{document.getElementById('modal').hidden=true;if(!over&&!turnOverlayActive)lock=false;update()};document.getElementById('exit').onclick=goToLounge;
