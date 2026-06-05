const CACHE_NAME = "memory-at-freddys-v1";

const FILES_TO_CACHE = [

    "./",
    "./HTML/index.html",
    "./HTML/game.html",

    "./CSS/login.css",
    "./CSS/game.css",
    "./CSS/reset.css",

    "./JS/login.js",
    "./JS/game.js",

    "./img/bg.png",
    "./img/logo.png",
    "./img/logo2.png",
    "./img/logo3.png",
    "./img/logo4.png",
    "./img/newspaper.png",
    "./img/win.png",

    "./img/img1.png",
    "./img/img2.png",
    "./img/img3.png",
    "./img/img4.png",
    "./img/img5.png",
    "./img/img6.png",
    "./img/img7.png",
    "./img/img8.png",
    "./img/img9.png",
    "./img/img10.png",

    "./music/6am.mp3",
    "./music/almostjumpscare.mp3",
    "./music/ambiancenoise.mp3",
    "./music/cheernoise.mp3",
    "./music/cheernoise1.mp3",
    "./music/errornoise.mp3",
    "./music/errornoise1.mp3",
    "./music/musicbox.mp3",

    "./music/jumpscare.mp4",
    "./music/jumpscare2.mp4",

    "./secret/easteregg.mp4",
    "./secret/easteregg2.mp4",
    "./secret/easteregg3.mp4",
    "./secret/easteregg4.png"
];

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

            .then(cache => {
                return cache.addAll(FILES_TO_CACHE);
            })

    );

});

self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)

            .then(response => {

                return response || fetch(event.request);

            })

    );

});