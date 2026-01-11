import Mouse from './mouse.js';
import Ball from './ball.js';

let canvas = document.getElementById('drawOnMe');
let ctx = canvas.getContext('2d');
let pos = new Mouse(canvas);
let balls = [];
let mouse = new Ball(0,0,50,'#DB7093');

for (let i = 0; i < 100; i++) {
  balls.push(
    new Ball(
    Math.random() * 500,
    Math.random() * 500
    )
  )
}


function Render(){
  window.requestAnimationFrame(Render);
  ctx.clearRect(0,0,500,500);
  mouse.setPos(pos.x,pos.y);
  mouse.draw(ctx);

  balls.forEach(ball => {
    ball.think(pos);
    ball.draw(ctx);
  })
}

Render();
