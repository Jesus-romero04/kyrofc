// ===== HELLO KITTY INTERACTIONS =====

const hk = document.querySelector('.hello-kitty');
const hkWrapper = document.querySelector('.hello-kitty-wrapper');

// ❤️ CLICK: Saltar + corazón flotante
hk.addEventListener('click', () => {
  // Saltar
  hk.classList.remove('saltando');
  void hk.offsetWidth; // forzar reflow
  hk.classList.add('saltando');
  hk.addEventListener('animationend', () => hk.classList.remove('saltando'), { once: true });

  // Corazón flotante
  const c = document.createElement('span');
  c.className = 'hk-corazon';
  c.textContent = '❤️';
  hkWrapper.appendChild(c);
  setTimeout(() => c.remove(), 1000);
});

// 😲 AUTOMÁTICO: Cara sorpresa cada 5 segundos
setInterval(() => {
  hk.classList.add('sorpresa');
  setTimeout(() => hk.classList.remove('sorpresa'), 700);
}, 5000);

// 🎉 CELEBRAR: llamado desde Sorpresa.js al apagar la vela
window.hkCelebrar = function () {
  hk.classList.remove('celebrando');
  void hk.offsetWidth;
  hk.classList.add('celebrando');
  setTimeout(() => hk.classList.remove('celebrando'), 2200);
};
