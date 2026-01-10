import Mouse from './mouse.js';

let canvas = document.getElementById('drawOnMe');
let ctx = canvas.getContext('2d');
let pos = new Mouse(canvas);

function drawBall(x,y, radius){
  ctx.save();
  ctx.beginPath();
  ctx.arc(x,y, radius,0,2*Math.PI);
  ctx.fillStyle = '#ff69B4';
  ctx.fill();
  ctx.closePath();
  ctx.restore();
}

drawBall(100,100,10);

function Render(){
  window.requestAnimationFrame(Render);
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fillRect(0,0,600,600);
  drawBall(pos.x,pos.y,10);
}

Render();
