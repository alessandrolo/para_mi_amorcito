const mainButton = document.getElementById('main-button');
const backButton = document.getElementById('back-button');
const mainContainer = document.getElementById('main-container');
const loveMessageContainer = document.getElementById('love-message-container');
const loveMessageElement = document.getElementById('love-message');
const imageBoxes = document.querySelectorAll('.image-box');
const imageOverlay = document.getElementById('image-overlay');
const overlayImage = document.getElementById('overlay-image');
const overlayText = document.getElementById('overlay-text');
const closeOverlayButton = document.querySelector('.close-overlay');
const audio = document.getElementById('background-music');

// Referencia al nuevo contenedor de corazones
const heartContainer = document.querySelector('.heart-container');

const mainLoveMessages = [
    'Mi amor, eres la luz de mis días y la razón de mis sonrisas.',
    'Cada momento contigo es un tesoro que guardo en mi corazón.',
    'Eres mi compañera de vida, mi mejor amiga y mi eterno amor.',
    'Contigo, el tiempo se detiene y la vida se vuelve más hermosa.',
];

const galleryImages = [
    { small: '1.jpeg', large: '11.jpeg', text: 'Recuerdo este día, fue uno de los más felices a tu lado.' },
    { small: '2.jpeg', large: '22.jpeg', text: 'Esta dulce foto saca lo hermosa que eres por que simplemente eres tu.' },
    { small: 'pri.jpeg', large: '33.jpeg', text: 'Dulce como la miel, hermosa como una diosa ese eres tu para mi corazon.' }
];

let typingTimeout;

function typeWriter(text, i = 0) {
    if (i < text.length) {
        loveMessageElement.innerHTML += text.charAt(i);
        typingTimeout = setTimeout(() => typeWriter(text, i + 1), 50);
    }
}

mainButton.addEventListener('click', () => {
    clearTimeout(typingTimeout);
    mainContainer.classList.add('hidden');
    loveMessageContainer.classList.remove('hidden');
    loveMessageContainer.classList.add('animate__animated', 'animate__fadeIn');

    imageBoxes.forEach((box, index) => {
        box.classList.add('animate__animated', 'animate__fadeInUp');
        box.style.animationDelay = `${0.5 + index * 0.3}s`;
        const imgElement = box.querySelector('img');
        imgElement.src = galleryImages[index].small;
        imgElement.alt = `Foto de mi amor ${index + 1}`;
    });

    const randomMessage =
        mainLoveMessages[Math.floor(Math.random() * mainLoveMessages.length)];
    loveMessageElement.innerHTML = '';
    typeWriter(randomMessage);
});

backButton.addEventListener('click', () => {
    loveMessageContainer.classList.add('hidden');
    mainContainer.classList.remove('hidden');
    loveMessageContainer.classList.remove('animate__animated', 'animate__fadeIn');
    imageBoxes.forEach((box) => box.classList.remove('animate__animated', 'animate__fadeInUp'));
    imageOverlay.classList.add('hidden');
});

imageBoxes.forEach((imageBox, index) => {
    imageBox.addEventListener('click', () => {
        const imageInfo = galleryImages[index];
        overlayImage.src = imageInfo.large;
        overlayImage.alt = `Imagen grande de mi amor ${index + 1}`;
        overlayText.textContent = imageInfo.text;
        imageOverlay.classList.remove('hidden');
        imageOverlay.style.display = 'flex';
    });
});

closeOverlayButton.addEventListener('click', () => {
    imageOverlay.classList.add('hidden');
    imageOverlay.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target == imageOverlay) {
        imageOverlay.classList.add('hidden');
        imageOverlay.style.display = 'none';
    }
});

const startDate = new Date('2024-02-14');

function updateTimer() {
    const now = new Date();
    const diff = now.getTime() - startDate.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    // Ya no se muestra el contador en la página principal.
}

setInterval(updateTimer, 1000 * 60 * 60 * 24);
updateTimer();

// --- Efecto de corazones optimizado ---
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heartContainer.appendChild(heart);

    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.transform = `scale(${Math.random() * 0.5 + 0.5}) rotate(-45deg)`;

    heart.style.animationDuration = `${Math.random() * 5 + 5}s`;
    heart.style.animationDelay = `-${Math.random() * 3}s`;

    heart.addEventListener('animationend', () => {
        heart.remove();
    });
}

// Reducimos la cantidad de corazones de 500 a 1000 milisegundos
setInterval(createHeart, 1000); 

// --- Tu foto cayendo ---
const fallingImageElement = document.createElement('img');
fallingImageElement.src = 'ku.png';
fallingImageElement.classList.add('falling-image');
heartContainer.appendChild(fallingImageElement); // La añadimos al contenedor de corazones para evitar overflow