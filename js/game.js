
const mandalas=['Mandala_of_Energy.png','Mandala_of_Love_1.png','Mandala_of_Wealth_1.png','Mandala_of_Wisdom.png'];
let open=[],matched=0,turn=0,scores=[],lives=[],lock=false,combo=0,seconds=0,timer=null,paused=false,sound=true;
const board=document.getElementById('board'),statusEl=document.getElementById('status');
function beep(f=660){if(!sound)return;try{const c=new AudioContext(),o=c.createOscillator();o.frequency.value=f;o.connect(c.destination);o.start();o.stop(c.currentTime+.12)}catch(e){}}
function save(){const name=document.getElementById('name').value||'Guest';let d=JSON.parse(localStorage.getItem('mm')||'{}');d[name]=(d[name]||0)+Math.max(...scores,0);localStorage.setItem('mm',JSON.stringify(d));leader()}
function leader(){let d=JSON.parse(localStorage.getItem('mm')||'{}');document.getElementById('leader').textContent='Leaderboard: '+Object.entries(d).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x.join(' ')).join(' · ')}
document.getElementById('daily').textContent='Daily mandala: '+mandalas[new Date().getDate()%mandalas.length].replaceAll('_',' ').replace('.png','');leader();
function start(){document.getElementById('launch').hidden=true;document.getElementById('game').hidden=false;const p=+players.value,n=+stage.value;scores=Array(p).fill(0);lives=Array(p).fill(3);turn=0;matched=0;combo=0;seconds=0;clearInterval(timer);timer=setInterval(()=>{if(!paused){seconds++;update()}},1000);
let deck=[];for(let i=0;i<n/2;i++){const m=i;deck.push(m,m)}deck.sort(()=>Math.random()-.5);board.innerHTML='';
deck.forEach(m=>{const b=document.createElement('button');b.className='card';b.dataset.m=m;b.innerHTML='<img src="assets/logo.png">';b.onclick=()=>flip(b);board.appendChild(b)});update()}
function update(){statusEl.textContent=`Player ${turn+1} · Score ${scores.join('/')} · Lives ${lives.join('/')} · Combo ${combo} · ${seconds}s`}
function flip(b){if(paused||lock||b.classList.contains('matched')||open.includes(b))return;beep();const i=+b.dataset.m;b.innerHTML=`<img style="filter:hue-rotate(${i*37}deg)" src="assets/mandalas/${mandalas[i%4]}"><img class="token" src="assets/dmtv.svg"><span class="label">${i+1}</span><span class="wm">DruiD MagicaL TribE</span>`;open.push(b);if(open.length<2)return;lock=true;
if(open[0].dataset.m===open[1].dataset.m){open.forEach(x=>x.classList.add('matched'));combo++;scores[turn]+=10+combo*2;matched+=2;open=[];lock=false;beep(880);mathBonus();if(matched>=board.children.length){clearInterval(timer);save();statusEl.textContent='Stage complete! '+scores.join('/')}else update()}
else setTimeout(()=>{open.forEach(x=>x.innerHTML='<img src="assets/logo.png">');open=[];combo=0;lives[turn]--;turn=(turn+1)%scores.length;while(lives[turn]<=0&&lives.some(x=>x>0))turn=(turn+1)%scores.length;if(lives.every(x=>x<=0)){clearInterval(timer);save();statusEl.textContent='Game over'}else update();lock=false},800)}
function mathBonus(){const hard=document.getElementById('diff').value==='Hard',a=2+Math.floor(Math.random()*(hard?20:8)),b=2+Math.floor(Math.random()*8),ans=a+b,box=document.getElementById('math');let opts=[ans,ans+1,ans-2].sort(()=>Math.random()-.5);box.hidden=false;box.innerHTML=`Bonus ${a}+${b}=? `+opts.map(o=>`<button data-o="${o}">${o}</button>`).join(' ')+' <span id="t">5</span>';let t=5;const iv=setInterval(()=>{t--;const e=document.getElementById('t');if(e)e.textContent=t;if(t<=0){clearInterval(iv);box.hidden=true}},1000);box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{clearInterval(iv);if(+btn.dataset.o===ans)scores[turn]+=5;box.hidden=true;update()})}
document.getElementById('start').onclick=start;
document.getElementById('pause').onclick=()=>{paused=!paused;statusEl.textContent=paused?'Paused':'';if(!paused)update()};
document.getElementById('sound').onclick=()=>sound=!sound;
document.getElementById('share').onclick=()=>navigator.share?navigator.share({title:'Mandala Memory',text:'My score '+Math.max(...scores,0),url:location.href}):alert('Score '+Math.max(...scores,0));
