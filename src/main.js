import Mouse from './mouse.js';
import Ball from './ball.js';

let canvas = document.getElementById('drawOnMe');
let ctx = canvas.getContext('2d');
let pos = new Mouse(canvas);
let balls = [];

let mouse = new Ball(0,0,30, 'pink');

for(let i = 0; i < 200; i++){
  balls.push(
    new Ball(
      Math.random()*600,
      Math.random()*600
    )
  )
}

function Render(){
  window.requestAnimationFrame(Render);
  ctx.clearRect(0,0,600,600);
  mouse.setPos(pos.x,pos.y);
  mouse.draw(ctx);

  balls.forEach(ball => {
    ball.draw(ctx);
  });
}

Render();
