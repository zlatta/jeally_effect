let canvas = document.getElementById('drawOnMe');
let ctx = canvas.getContext('2d');

function drawBall(x,y, radius){
  ctx.beginPath();
  ctx.arc(x,y, radius,0,2*Math.PI);
  ctx.fillStyle = '#ff0000';
  ctx.fill();
  ctx.closePath();
}

drawBall(100,100,10);

canvas.onmousemove = e => (

)

  var rect = canvas.getBoudndingClientRect();
     return {
      x: evt.clientX - rect.left,
      y: evt.clientY - rect.top
     };
