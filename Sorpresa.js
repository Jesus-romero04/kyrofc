// ===== ELEMENTOS =====
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");
const narracion = document.getElementById("narracion");

const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");


// ===== 🎁 ABRIR CARTA + NARRACIÓN =====
function abrirCarta() {
  modalCarta.classList.add("activo");

  // 💥 FIX iPhone: reiniciar audio con volumen bajo
  cancion.pause();
  cancion.currentTime = cancion.currentTime; // mantiene donde iba
  cancion.volume = 0.05;
  cancion.play();

  // 🎙️ iniciar narración
  narracion.currentTime = 0;
  narracion.volume = 1;
  narracion.play();
}

regalo.addEventListener("click", abrirCarta);
regalos.addEventListener("click", abrirCarta);


// ===== ❌ CERRAR CARTA =====
modalCarta.addEventListener("click", () => {
  modalCarta.classList.remove("activo");

  // 🔊 restaurar música (fix iPhone)
  cancion.pause();
  cancion.volume = 0.5;
  cancion.play();

  // ⛔ detener narración
  narracion.pause();

  // 🎀 Mostrar el GIF de Hello Kitty y el globo
  const hkGifContainer = document.getElementById("hk-gif-container");
  if (hkGifContainer) {
    setTimeout(() => {
      hkGifContainer.classList.remove("oculto");
      hkGifContainer.classList.add("visible");
    }, 800); // Aparece un poquito después de cerrar la carta
  }
});


// ===== 🔥 SOPLAR VELA + INICIAR MÚSICA =====
let velaApagada = false;

llama.addEventListener("click", (e) => {
  e.stopPropagation();
  velaApagada = true;
  llama.style.pointerEvents = "none"; // Evitar más clicks en la llama apagada

  // 🔥 sonido de soplar
  soplido.currentTime = 0;
  soplido.play();

  // 🔥 animación de apagar vela
  llama.style.animation = "apagar 0.5s forwards";

  setTimeout(() => {

    // 🎶 iniciar canción
    cancion.currentTime = 0;
    cancion.loop = true;

    // 🔊 fade suave (compatible móvil)
    cancion.volume = 0;
    cancion.play();

    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.5) {
        vol += 0.05;
        cancion.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 200);

    // 🌑 quitar oscuridad
    overlay.classList.add("hidden");

    // 🎉 celebrar hk si existe
    if (window.hkCelebrar) window.hkCelebrar();

  }, 1000);
});

// ===== 🍰 COMER LA TORTA (MORDIDAS) =====
const tortaCumpleanos = document.querySelector(".torta-cumpleaños");
const torta = document.querySelector(".torta");
const vela = document.querySelector(".vela");
const miniHk = document.querySelector(".hello-kitty");
const miniHkGlobo = document.getElementById("hk-globo-dialogo");
let mordidas = 0;

if (tortaCumpleanos) {
  tortaCumpleanos.addEventListener("click", (e) => {
    // Solo se puede comer si ya se sopló la vela y no se ha comido por completo
    if (velaApagada && mordidas < 3) {
      e.stopPropagation();
      mordidas++;

      // Animación visual de "masticar/rebote" al hacer click
      tortaCumpleanos.style.transform = "scale(0.92)";
      setTimeout(() => {
        tortaCumpleanos.style.transform = "scale(1)";
      }, 100);

      if (mordidas === 1) {
        torta.classList.add("mordida-1");
      } else if (mordidas === 2) {
        torta.classList.add("mordida-2");
      } else if (mordidas === 3) {
        torta.classList.add("sin-torta");
        vela.classList.add("vela-caida");

        // Mini Hello Kitty se sorprende y salta de la emoción
        if (miniHk) {
          miniHk.classList.add("sorpresa");
          miniHk.classList.add("saltando");
          setTimeout(() => {
            miniHk.classList.remove("saltando");
          }, 600);
        }

        // Generar corazones flotantes automáticamente al comer la torta
        const miniHkWrapper = document.querySelector(".hello-kitty-wrapper");
        if (miniHkWrapper) {
          for (let i = 0; i < 3; i++) {
            setTimeout(() => {
              const c = document.createElement('span');
              c.className = 'hk-corazon';
              c.textContent = '❤️';
              c.style.left = `${50 + (i - 1) * 15}%`; // Distribución en abanico
              miniHkWrapper.appendChild(c);
              setTimeout(() => c.remove(), 1000);
            }, i * 200);
          }
        }

        // Mostrar globo de diálogo con animación y ocultarlo después de 4 segundos
        if (miniHkGlobo) {
          miniHkGlobo.classList.add("visible");

          // Después de 4 segundos, ocultar el globo y quitar sorpresa (la torta se queda comida)
          setTimeout(() => {
            miniHkGlobo.classList.remove("visible");
            
            if (miniHk) {
              miniHk.classList.remove("sorpresa");
            }
          }, 4000);
        }
      }
    }
  });
}
