// Confetis - Cuadraditos que rotan

window.oncontextmenu = function () {
  return false;
};

const canvasConfeti = document.getElementById("canvas1");
const ctxConfeti = canvasConfeti.getContext("2d");

let ancho = (canvasConfeti.width = window.innerWidth);
let alto = (canvasConfeti.height = window.innerHeight);

let confetis = [];

const coloresConfeti = [
  "rgba(255, 150, 180, 1)",
  "rgba(255, 80, 120, 1)",
  "rgba(255, 200, 220, 1)",
  "rgba(204, 0, 0, 1)",
  "rgba(255, 100, 150, 1)",
  "rgba(255, 230, 240, 1)",
  "rgba(255, 255, 255, 1)",
];

function crearConfeti() {
  const cantidad = 120;
  for (let i = 0; i < cantidad; i++) {
    const tam = Math.random() * 8 + 4; // entre 4 y 12px
    confetis.push({
      x: Math.random() * ancho,
      y: Math.random() * -alto,
      w: tam,
      h: tam * (Math.random() * 0.6 + 0.5), // puede ser cuadrado o rectangulito
      color: coloresConfeti[Math.floor(Math.random() * coloresConfeti.length)],
      velocidadY: Math.random() * 2 + 1,
      velocidadX: (Math.random() - 0.5) * 1.2, // deriva horizontal suave
      angulo: Math.random() * Math.PI * 2,
      velocidadRotacion: (Math.random() - 0.5) * 0.12,
    });
  }
}

function animarConfeti() {
  ctxConfeti.clearRect(0, 0, ancho, alto);

  for (let i = 0; i < confetis.length; i++) {
    const c = confetis[i];

    ctxConfeti.save();
    ctxConfeti.translate(c.x, c.y);
    ctxConfeti.rotate(c.angulo);
    ctxConfeti.fillStyle = c.color;
    ctxConfeti.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
    ctxConfeti.restore();

    // Movimiento
    c.y += c.velocidadY;
    c.x += c.velocidadX;
    c.angulo += c.velocidadRotacion;

    // Rebobinar si sale de pantalla
    if (c.y > alto) {
      c.y = -10;
      c.x = Math.random() * ancho;
    }
    if (c.x < -20) c.x = ancho + 20;
    if (c.x > ancho + 20) c.x = -20;
  }

  requestAnimationFrame(animarConfeti);
}

crearConfeti();

setTimeout(() => {
  animarConfeti();
}, 1500);
