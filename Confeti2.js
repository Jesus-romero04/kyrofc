// Confeti Adelante - Cuadraditos que rotan

window.oncontextmenu = function () {
  return false;
};

const canvasConfeti2 = document.getElementById("canvas2");
const ctxConfeti2 = canvasConfeti2.getContext("2d");

let ancho2 = (canvasConfeti2.width = window.innerWidth);
let alto2 = (canvasConfeti2.height = window.innerHeight);

let confetis2 = [];

const coloresConfeti2 = [
  "rgba(255, 150, 180, 1)",
  "rgba(255, 80, 120, 1)",
  "rgba(255, 200, 220, 1)",
  "rgba(204, 0, 0, 1)",
  "rgba(255, 100, 150, 1)",
  "rgba(255, 230, 240, 1)",
  "rgba(255, 255, 255, 1)",
];

function crearConfeti2() {
  const cantidad = 80;
  for (let i = 0; i < cantidad; i++) {
    const tam = Math.random() * 8 + 4;
    confetis2.push({
      x: Math.random() * ancho2,
      y: Math.random() * -alto2,
      w: tam,
      h: tam * (Math.random() * 0.6 + 0.5),
      color: coloresConfeti2[Math.floor(Math.random() * coloresConfeti2.length)],
      velocidadY: Math.random() * 2 + 1,
      velocidadX: (Math.random() - 0.5) * 1.2,
      angulo: Math.random() * Math.PI * 2,
      velocidadRotacion: (Math.random() - 0.5) * 0.12,
    });
  }
}

function animarConfeti2() {
  ctxConfeti2.clearRect(0, 0, ancho2, alto2);

  for (let i = 0; i < confetis2.length; i++) {
    const c = confetis2[i];

    ctxConfeti2.save();
    ctxConfeti2.translate(c.x, c.y);
    ctxConfeti2.rotate(c.angulo);
    ctxConfeti2.fillStyle = c.color;
    ctxConfeti2.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    ctxConfeti2.restore();

    c.y += c.velocidadY;
    c.x += c.velocidadX;
    c.angulo += c.velocidadRotacion;

    if (c.y > alto2) {
      c.y = -10;
      c.x = Math.random() * ancho2;
    }
    if (c.x < -20) c.x = ancho2 + 20;
    if (c.x > ancho2 + 20) c.x = -20;
  }

  requestAnimationFrame(animarConfeti2);
}

crearConfeti2();

setTimeout(() => {
  animarConfeti2();
}, 1500);
