// document.querySelector('.toggle').addEventListener('click', function() {
//     document.querySelector('.navigation_mobile').classList.toggle('active');
// });

//document.querySelector('.toggle').addEventListener('click', function() {
//    this.classList.toggle('active');
//    document.querySelector('.navigation_mobile').classList.toggle('active');
//});

const toggle = document.querySelector('.toggle');
const mobileNav = document.querySelector('.navigation_mobile');

// otwieranie / zamykanie menu
toggle.addEventListener('click', function () {
    this.classList.toggle('active');
    mobileNav.classList.toggle('active');
});

// zamykanie menu po kliknięciu w link
document.querySelectorAll('.navigation_mobile a').forEach(link => {
    link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        toggle.classList.remove('active');
    });
});

// ŁADOWANIE STRON

// window.addEventListener("DOMContentLoaded", () => {
//     document.body.classList.add("loaded");
// });

//WYBÓR FILMÓW W HEADER

// Dwie grupy filmów
const videosLight = [
    './video/header/video_1.mp4'
];

const videosDark = [
    './video/header/video_1.mp4',
    './video/header/dark_1.mp4',
    './video/header/dark_2.mp4',
];

// Sprawdzenie trybu systemowego
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Wybór odpowiedniej grupy
const chosenSet = prefersDark ? videosDark : videosLight;

// Losowanie filmu z grupy
const randomVideo = chosenSet[Math.floor(Math.random() * chosenSet.length)];

// Wstawienie do <video>
const videoEl = document.getElementById('heroVideo');
videoEl.src = randomVideo;

// Opcjonalnie: płynne pojawienie się (fade-in)
videoEl.style.opacity = 0;
videoEl.addEventListener('loadeddata', () => {
    videoEl.style.transition = 'opacity 1s ease';
    videoEl.style.opacity = 1;
});

window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});