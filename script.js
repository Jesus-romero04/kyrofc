// Yıldızları oluştur
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 60 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
}

// Müzik kontrolü
const audio = new Audio('./recursos/sound.mp3'); // SES DOSYASININ YOLU
audio.loop = true; // Müzik sürekli tekrarlanır
audio.volume = 0.3; // Bajar el volumen al 30%
let musicPlaying = false;
const musicButton = document.querySelector('.music-control');

// Intentar reproducir música automáticamente al cargar
audio.play().then(() => {
    musicPlaying = true;
    musicButton.textContent = '🔊';
}).catch(e => {
    console.log('El navegador bloqueó el autoplay:', e);
});

function toggleMusic() {
    if (musicPlaying) {
        audio.pause();
        musicButton.textContent = '🎵';
    } else {
        audio.play().catch(e => {
            console.log('Ses çalınamadı:', e);
            alert('Ses dosyası bulunamadı! sound.mp3 dosyasını HTML dosyasıyla aynı klasöre koy.');
        });
        musicButton.textContent = '🔊';
    }
    musicPlaying = !musicPlaying;
}

// İlk tıklamada otomatik başlat (fallback)
document.addEventListener('click', function initMusic() {
    if (!musicPlaying) {
        toggleMusic();
    }
    document.removeEventListener('click', initMusic);
}, { once: true });

// Lógica de la bocina del auto
const hornAudio = new Audio('./recursos/bocina.mp3'); // Aquí pondrás el archivo de tu bocina
const carElement = document.querySelector('.car');
if (carElement) {
    carElement.addEventListener('click', (e) => {
        e.stopPropagation(); // Evitar comportamientos no deseados
        hornAudio.currentTime = 0;
        hornAudio.play().catch(err => console.log('No se pudo reproducir la bocina:', err));
    });
}

// Lógica para regresar a la página principal
function regresarAlInicio() {
    if (audio) {
        audio.pause();
    }
    window.location.href = "index.html";
}

// Generación de lluvia de corazones flotantes al final
function startEndHearts() {
    const heartsContainer = document.getElementById('end-hearts-container');
    if (!heartsContainer) return;

    const heartSymbols = ['❤️', '💖', '🎀', '🌸', '💕'];

    // Generar un corazón o flor flotante cada 400ms
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        // Propiedades aleatorias
        heart.style.left = Math.random() * 100 + 'vw';
        const duration = 5 + Math.random() * 6; // Entre 5 y 11 segundos
        heart.style.animationDuration = duration + 's';

        const size = 16 + Math.random() * 24; // Entre 16px y 40px
        heart.style.fontSize = size + 'px';

        heartsContainer.appendChild(heart);

        // Eliminar del DOM al terminar
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }, 400);
}

// Mostrar la pantalla final a los 1 minuto y 45 segundos (105000ms)
setTimeout(() => {
    const endScreen = document.getElementById('end-screen');
    if (endScreen) {
        endScreen.classList.add('visible');
        startEndHearts();
    }
}, 105000);

// Lógica de los diálogos del auto
const dialogues = [
    "¡Dame click!",
    "¡Vrum vrum! Allá vamos...",
    "¡Qué lindo día para pasear, Kyro!",
    "¡Amo la velocidad!",
    "¡Piu Piu! ¡Abran paso!",
    "¡Felices 20 años!",
    "¡Tammy también está a bordo con nosotros!🙈",
    "Mira al cielo... ¿no es la nube 'Kyro' la más bonita del día? ☁️",
    "¡Que siga la aventura!",
    "¡Kyro, sujétate fuerte que voy a activar el turbo de Hello Kitty! 🚀",
    "¡Ziku me dijo que manejara con cuidado... pero es que amo ir rápido! 😹💨",
    "¿Será que nos detiene la policía por exceso de ternura? 🚔🎀",
    "¡Vrum vrum! ¡El motor de gatito está rugiendo! 🐾",
    "¡Los 20 años te quedan increíbles copiloto! ",
    "¡El mejor viaje del mundo es con Kyro a bordo! 💖",
    "¡Que todos tus deseos de cumpleaños viajen a mil por hora! ",
    "Ziku me encargó que te diera el paseo más feliz del año 🌸",
    "¡Hoy se celebra a lo grande, Kyro! 🎉",
    "¡Toca mi auto para escuchar mi súper bocina! 🎺",
    "¡Esta canción es perfecta para el viaje! 🎶💜",
    "¿Llegamos ya? ¡Es que tengo muchas ganas de comer torta! 🎂"
];

const dialogueBubble = document.getElementById('car-dialogue');
let dialogueIndex = 0;

function showNextDialogue() {
    if (!dialogueBubble) return;

    // Cambiar texto
    dialogueBubble.textContent = dialogues[dialogueIndex];

    // Mostrar
    dialogueBubble.classList.remove('hidden');

    // Ocultar después de 3.5 segundos
    setTimeout(() => {
        dialogueBubble.classList.add('hidden');
    }, 3500);

    // Siguiente diálogo (avanza en orden, puedes usar Math.random si prefieres aleatorio)
    dialogueIndex = (dialogueIndex + 1) % dialogues.length;
}

// Iniciar el primer diálogo a los 2 segundos
setTimeout(showNextDialogue, 2000);

// Repetir un nuevo diálogo cada 5 segundos (3.5s visible + 1.5s oculto)
setInterval(showNextDialogue, 5000);
