# Kyro's 20th Birthday Interactive Experience 🎀🎂✨

Una experiencia web interactiva, mágica e inmersiva diseñada con muchísimo cariño para celebrar el cumpleaños número 20 de **Kyro**.

Este proyecto está construido 100% con tecnologías web estándar (HTML5, CSS3 y JavaScript Vanilla), asegurando un rendimiento fluido, animaciones premium y total compatibilidad.

---

## 🌟 Características Principales

### 1. El Inicio Misterioso (La Vela) 🕯️🖤
- La experiencia inicia en completa oscuridad. Solo una vela blanca brilla titilando suavemente.
- **Soplido Interactivo:** Al hacer click directamente sobre la llama, la vela se apaga de golpe, la oscuridad se desvanece de forma fluida y arranca automáticamente la música de fondo (*Lana Del Rey*) junto con una lluvia inicial de confeti.

### 2. Comer la Torta a Mordiscos 🎂🍫
- Un pastel de chocolate totalmente interactivo en el soporte.
- Al hacerle click, recibe mordiscos con recortes realistas (`clip-path` en CSS).
- Al tercer click (último trozo), la vela blanca física se inclina de costado cayendo sobre el plato, y **Hello Kitty reacciona automáticamente** dando un brinco alegre, lanzando una lluvia de corazones en abanico y mostrando un gran globo de diálogo rosa con el texto: *"¡Te comiste toda la torta! :O"*.
- **Interacción Manual:** Puedes hacer click en Hello Kitty en cualquier momento del viaje para hacerla saltar y lanzar corazones flotantes.

### 3. La Caja de Regalo y la Carta Secreta 🎁✉️
- Al presionar la caja de regalo que salta alegremente, se despliega una carta interactiva con efecto de vidrio esmerilado (*Glassmorphic Card*).
- Al abrirse, la música de fondo baja de volumen al 5% y **comienza a reproducirse una narración por voz personalizada** (Audioziku).
- Al cerrar la carta, aparece el GIF animado de Hello Kitty con la invitación especial: `¡Ven a acompañarme Kyro! ➔`.

### 4. Hello Kitty Car (El Paseo en Jeep) 🚙💨🌸
- Un mini-juego interactivo donde Hello Kitty conduce por una carretera bajo un cielo estrellado con nubes personalizadas que dicen **"Kyro"**.
- **Claxon Interactivo:** Toca el auto en cualquier momento para escuchar un sonido de bocina (*Piu Piu*).
- **21 Diálogos Sincronizados:** Hello Kitty cuenta anécdotas, saluda a Tammy que va a bordo, hace chistes de velocidad y felicita a Kyro. Está matemáticamente sincronizado a 5s por frase para que se lean los 21 diálogos completos a lo largo del trayecto.
- **Pantalla Final Premium:** Al cabo de 1 minuto y 45 segundos, se despliega un final espectacular: un fondo degradado rosa animado, una tarjeta translúcida con letras neón rosa, corazones flotando por doquier, Hello Kitty bailando y un botón elástico para regresar al inicio.

---

## 🛠️ Tecnologías Utilizadas

- **HTML5 Semántico:** Estructura modular y accesible.
- **CSS3 Avanzado:** Diseño responsivo, gradientes dinámicos, glassmorphism, sombras neón y animaciones por fotogramas clave (`@keyframes`).
- **JavaScript Vanilla (ES6):** Control de eventos de audio duales (música + narración + claxon), control de propagación de eventos, colisiones de variables seguras y renderizado de partículas en canvas.

---

## 🚀 Cómo Ejecutar el Proyecto

1. Clona este repositorio o descarga los archivos.
2. Abre el archivo `index.html` en cualquier navegador web moderno.
3. Para una experiencia óptima (especialmente con los archivos de audio), te recomendamos levantarlo mediante un servidor local como **Live Server** en VS Code o similar.

---

*Creado con todo el corazón por Ziku para Kyro. ¡Felices 20 años!* 🎀💖🎈
