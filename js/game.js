
const mandalas=['m01.jpg', 'm02.jpg', 'm03.jpg', 'm04.jpg', 'm05.jpg', 'm06.jpg', 'm07.jpg', 'm08.jpg', 'm09.jpg', 'm10.jpg', 'm11.jpg', 'm12.jpg', 'm13.jpg', 'm14.jpg', 'm15.jpg', 'm16.jpg', 'm17.jpg', 'm18.jpg'];
let over=false,open=[],matched=0,turn=0,scores=[],lives=[],lock=false,combo=0,seconds=0,timer=null,paused=false,sound=false;
const board=document.getElementById('board'),statusEl=document.getElementById('status');
function beep(f=660){if(!sound)return;try{const c=new AudioContext(),o=c.createOscillator();o.frequency.value=f;const g=c.createGain();g.gain.value=.015;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.12)}catch(e){}}
function save(){const name=document.getElementById('name').value||'Guest';let d=JSON.parse(localStorage.getItem('mm')||'{}');d[name]=(d[name]||0)+Math.max(...scores,0);localStorage.setItem('mm',JSON.stringify(d));leader()}
function leader(){let d=JSON.parse(localStorage.getItem('mm')||'{}');document.getElementById('leader').textContent='Leaderboard: '+Object.entries(d).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x.join(' ')).join(' · ')}
const nameEl=document.getElementById('name');nameEl.setAttribute('list','names');const dl=document.createElement('datalist');dl.id='names';document.body.appendChild(dl);function refreshNames(){const known=[...new Set(['CyBeRpRiEsT','John','Myrto',...Object.keys(JSON.parse(localStorage.getItem('mm')||'{}'))])];dl.innerHTML=known.map(n=>`<option value="${n}">`).join('');return known}refreshNames();nameEl.addEventListener('input',e=>{if(e.inputType&&e.inputType.startsWith('delete'))return;const v=nameEl.value;if(v.length<2)return;const hit=refreshNames().find(n=>n.toLowerCase().startsWith(v.toLowerCase())&&n.length>v.length);if(hit){nameEl.value=hit;nameEl.setSelectionRange(v.length,hit.length)}});
document.getElementById('daily').textContent='Daily mandala: '+mandalas[new Date().getDate()%mandalas.length].replace('.jpg','').toUpperCase();leader();
function start(){over=false;document.getElementById('launch').hidden=true;document.getElementById('game').hidden=false;const p=+players.value,n=+stage.value;scores=Array(p).fill(0);lives=Array(p).fill(5);turn=0;matched=0;combo=0;seconds=0;clearInterval(timer);timer=setInterval(()=>{if(!paused){seconds++;update()}},1000);
let deck=[];const pool=[...mandalas.keys()].sort(()=>Math.random()-.5).slice(0,n/2);for(const m of pool){deck.push(m,m)}deck.sort(()=>Math.random()-.5);board.innerHTML='';
deck.forEach(m=>{const b=document.createElement('button');b.className='card';b.dataset.m=m;b.innerHTML='<img src="assets/logo.png">';b.onclick=()=>flip(b);board.appendChild(b)});lock=true;board.querySelectorAll('.card').forEach(c=>{const i=+c.dataset.m;c.innerHTML=`<img src="assets/mandalas/${mandalas[i]}">`});setTimeout(()=>{board.querySelectorAll('.card').forEach(c=>c.innerHTML='<img src="assets/logo.png">');lock=false;update()},2000)}
function update(){statusEl.textContent=`Player ${turn+1} · Score ${scores.join('/')} · Lives ${lives.join('/')} · Combo ${combo} · ${seconds}s`}
function flip(b){if(over||paused||lock||b.classList.contains('matched')||open.includes(b))return;beep();const i=+b.dataset.m;b.innerHTML=`<img src="assets/mandalas/${mandalas[i]}"><img class="token" src="assets/dmtv.svg"><span class="label">${i+1}</span><span class="wm">DruiD MagicaL TribE</span>`;open.push(b);if(open.length<2)return;lock=true;
if(open[0].dataset.m===open[1].dataset.m){open.forEach(x=>x.classList.add('matched'));combo++;const need=(+stage.value===16?3:+stage.value===24?4:5);if(combo%need===0)lives[turn]++;scores[turn]+=10+combo*2;matched+=2;open=[];lock=false;beep(880);if(matched>=board.children.length){mathBonus(()=>{clearInterval(timer);save();statusEl.textContent='Stage complete! '+scores.join('/')})}else{mathBonus();update()}}
else setTimeout(()=>{open.forEach(x=>x.innerHTML='<img src="assets/logo.png">');open=[];combo=0;const who=turn;lives[who]=Math.max(0,lives[who]-1);turn=(turn+1)%scores.length;while(lives[turn]<=0&&lives.some(x=>x>0))turn=(turn+1)%scores.length;if(lives.every(x=>x<=0)){over=true;clearInterval(timer);save();statusEl.textContent='Game over';document.getElementById('modalText').textContent=scores.length===1?'Game over — no lives left. Score '+scores[0]:'Game over — all players out. Scores '+scores.join('/');document.getElementById('watch').hidden=true;document.getElementById('modal').hidden=false}else if(lives[who]===0){document.getElementById('modalText').textContent='Player '+(who+1)+' is out';document.getElementById('watch').hidden=false;document.getElementById('modal').hidden=false;update()}else update();lock=false},800)}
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
box.hidden=false;box.innerHTML=`Bonus: ${m.q} `+m.opts.map(o=>`<button data-o="${o}">${o}</button>`).join(' ')+' <span id="t">8</span>';let t=8;
const iv=setInterval(()=>{t--;const e=document.getElementById('t');if(e)e.textContent=t;if(t<=0){clearInterval(iv);box.hidden=true;lock=false;done?done():update()}},1000);
box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{clearInterval(iv);if(+btn.dataset.o===m.ans)scores[who]+=5;box.hidden=true;lock=false;done?done():update()})}
document.getElementById('start').onclick=start;
document.getElementById('pause').onclick=()=>{paused=!paused;statusEl.textContent=paused?'Paused':'';if(!paused)update()};
const music=document.getElementById('music'),soundBtn=document.getElementById('sound');soundBtn.onclick=()=>{sound=!sound;soundBtn.textContent=sound?'🔊 Sound ON':'🔇 Sound OFF';soundBtn.setAttribute('aria-pressed',sound);if(sound){music.play().catch(()=>{sound=false;soundBtn.textContent='🔇 Sound OFF'})}else music.pause()};
document.getElementById('share').onclick=()=>{const txt='🕉️ Mandala Memory — DruiD MagicaL TribE\nFind the NFT mandala pairs, answer the math bonus, keep your 5 lives.\nMusic by DruiD MagicaL TribE · druidmagicaltribe.com · NFT: rarible.com/DruiD_MagicaL_TribE\nMy score: '+Math.max(...scores,0)+'\nDeveloped by John and Ren';navigator.share?navigator.share({title:'Mandala Memory — DruiD MagicaL TribE',text:txt,url:location.href}):alert(txt)};

document.getElementById('again').onclick=()=>location.reload();document.getElementById('watch').onclick=()=>document.getElementById('modal').hidden=true;document.getElementById('exit').onclick=()=>{clearInterval(timer);over=true;document.getElementById('modal').hidden=true;document.getElementById('game').hidden=true;document.getElementById('launch').hidden=false};
