
(function(){"use strict";
var KEY="tousi030-snake",N=24,CELL=560/N;
var cv=document.getElementById("game"),ctx=cv.getContext?cv.getContext("2d"):null;
var $=function(id){return document.getElementById(id)};
var high=0;try{high=parseInt(localStorage.getItem(KEY),10)||0}catch(e){}
var s,timer=null;
function fresh(){return{running:false,paused:false,over:false,score:0,level:1,eaten:0,
 snake:[{x:11,y:12},{x:10,y:12},{x:9,y:12}],dir:{x:1,y:0},queue:[],food:null}}
s=fresh();placeFood();
function msg(t){$("msg").textContent=t||""}
function placeFood(){var free=[];
 for(var x=0;x<N;x++)for(var y=0;y<N;y++)
  if(!s.snake.some(function(p){return p.x===x&&p.y===y}))free.push({x:x,y:y});
 s.food=free.length?free[Math.floor(Math.random()*free.length)]:null}
function interval(){return Math.max(55,Number($("speedSel").value)-(s.level-1)*13)}
function arm(){clearInterval(timer);if(s.running&&!s.paused)timer=setInterval(step,interval())}
function start(){s=fresh();placeFood();s.running=true;msg("Go!");arm();render()}
function setDir(x,y){var last=s.queue.length?s.queue[s.queue.length-1]:s.dir;
 if(last.x===-x&&last.y===-y)return false; // no reversing
 if(last.x===x&&last.y===y)return false;
 if(s.queue.length<3)s.queue.push({x:x,y:y});return true}
function gameOver(why){s.over=true;s.running=false;clearInterval(timer);
 if(s.score>high){high=s.score;try{localStorage.setItem(KEY,String(high))}catch(e){}}
 msg(why+" Final score "+s.score+". Press Start to play again.");render()}
function step(){if(!s.running||s.paused||s.over)return;
 if(s.queue.length)s.dir=s.queue.shift();
 var head={x:s.snake[0].x+s.dir.x,y:s.snake[0].y+s.dir.y};
 if($("wrapChk").checked){head.x=(head.x+N)%N;head.y=(head.y+N)%N}
 else if(head.x<0||head.y<0||head.x>=N||head.y>=N){gameOver("You hit the wall.");return}
 var eats=s.food&&head.x===s.food.x&&head.y===s.food.y;
 var body=eats?s.snake:s.snake.slice(0,-1);
 if(body.some(function(p){return p.x===head.x&&p.y===head.y})){gameOver("You bit yourself.");return}
 s.snake.unshift(head);
 if(eats){s.eaten++;s.score+=10*s.level;
  var nl=1+Math.floor(s.eaten/5);
  if(nl>s.level){s.level=nl;msg("Level "+nl+" — faster!");arm()}
  placeFood();if(!s.food){gameOver("Board full — you win!");return}}
 else s.snake.pop();
 render()}
function draw(){if(!ctx)return;ctx.fillStyle="#10291a";ctx.fillRect(0,0,560,560);
 ctx.strokeStyle="rgba(47,158,68,.16)";ctx.lineWidth=1;
 for(var i=1;i<N;i++){ctx.beginPath();ctx.moveTo(i*CELL,0);ctx.lineTo(i*CELL,560);ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,i*CELL);ctx.lineTo(560,i*CELL);ctx.stroke()}
 if(s.food){ctx.fillStyle="#ff5252";ctx.beginPath();
  ctx.arc(s.food.x*CELL+CELL/2,s.food.y*CELL+CELL/2,CELL*.38,0,7);ctx.fill();
  ctx.strokeStyle="#2f9e44";ctx.lineWidth=3;ctx.beginPath();
  ctx.moveTo(s.food.x*CELL+CELL/2,s.food.y*CELL+3);ctx.lineTo(s.food.x*CELL+CELL/2+5,s.food.y*CELL-3);ctx.stroke()}
 s.snake.forEach(function(p,i){ctx.fillStyle=i===0?"#ffd43b":(i%2?"#2f9e44":"#37b24d");
  var pad=i===0?1:2.5;ctx.beginPath();
  if(ctx.roundRect)ctx.roundRect(p.x*CELL+pad,p.y*CELL+pad,CELL-pad*2,CELL-pad*2,6);
  else ctx.rect(p.x*CELL+pad,p.y*CELL+pad,CELL-pad*2,CELL-pad*2);
  ctx.fill()});
 if(!s.running){ctx.fillStyle="rgba(11,31,20,.72)";ctx.fillRect(0,0,560,560);
  ctx.fillStyle="#d8f3dc";ctx.font="bold 40px Courier New";ctx.textAlign="center";
  ctx.fillText(s.over?"GAME OVER":"SNAKE",280,268);
  ctx.font="20px Courier New";ctx.fillText(s.paused?"Paused":"Press Start",280,304);ctx.textAlign="left"}}
function render(){$("score").textContent=s.score;$("high").textContent=Math.max(high,s.score);
 $("level").textContent=s.level;$("len").textContent=s.snake.length;
 $("pauseBtn").textContent=s.paused?"Resume":"Pause";draw()}
$("startBtn").onclick=start;
$("pauseBtn").onclick=function(){if(!s.running){msg("Nothing to pause — press Start first.");return}
 s.paused=!s.paused;msg(s.paused?"Paused.":"Resumed.");arm();render()};
$("speedSel").onchange=function(){arm();msg("Base speed updated.")};
document.querySelectorAll(".pad button").forEach(function(b){b.onclick=function(){
 var d=b.getAttribute("data-dir");
 setDir(d==="left"?-1:d==="right"?1:0,d==="up"?-1:d==="down"?1:0)}});
document.addEventListener("keydown",function(e){var k=e.key.toLowerCase(),handled=true;
 if(k==="arrowup"||k==="w")setDir(0,-1);else if(k==="arrowdown"||k==="s")setDir(0,1);
 else if(k==="arrowleft"||k==="a")setDir(-1,0);else if(k==="arrowright"||k==="d")setDir(1,0);
 else if(k===" "||k==="p")$("pauseBtn").click();else handled=false;
 if(handled)e.preventDefault()});
var tx=0,ty=0;
cv.addEventListener("touchstart",function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
cv.addEventListener("touchend",function(e){var dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
 if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
 if(Math.abs(dx)>Math.abs(dy))setDir(dx>0?1:-1,0);else setDir(0,dy>0?1:-1)},{passive:true});
render();
window.APP={state:function(){return s},start:start,step:step,setDir:setDir,high:function(){return high}};
})();
