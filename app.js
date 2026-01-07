const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<div class="board" id="b"></div><button id="reset">Reset</button><small>Use arrow keys</small>';
const b=document.getElementById('b');const W=8,H=8;
const walls=new Set(['2,1','2,2','2,3','4,4','5,4','6,4','1,6','2,6','3,6']);
let p={x:0,y:0},g={x:7,y:7};
function draw(){b.innerHTML='';for(let y=0;y<H;y++){for(let x=0;x<W;x++){const d=document.createElement('div');d.className='tile';const k=`${x},${y}`;if(walls.has(k))d.classList.add('wall');if(x===g.x&&y===g.y)d.classList.add('goal');if(x===p.x&&y===p.y)d.classList.add('player');b.appendChild(d)}}out.textContent=`Player: (${p.x},${p.y})\nGoal: (${g.x},${g.y})`+(p.x===g.x&&p.y===g.y?'\nYou win!':'')}
function move(dx,dy){const nx=p.x+dx,ny=p.y+dy;if(nx<0||ny<0||nx>=W||ny>=H)return;if(walls.has(`${nx},${ny}`))return;p={x:nx,y:ny};draw();}
window.addEventListener('keydown',e=>{if(e.key==='ArrowUp')move(0,-1);if(e.key==='ArrowDown')move(0,1);if(e.key==='ArrowLeft')move(-1,0);if(e.key==='ArrowRight')move(1,0)});
ui.onclick=e=>{if(e.target.id==='reset'){p={x:0,y:0};draw();}};draw();
