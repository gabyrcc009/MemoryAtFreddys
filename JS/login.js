const input = document.querySelector('.login_input');
const button = document.querySelector('.login_button');
const continueButton = document.querySelector('.continue-button');
const form = document.querySelector('.login-form');
const starsList = document.querySelector('.stars-list');

const introOverlay = document.querySelector('.intro-overlay');
const introImage = document.querySelector('.intro-image');

const secretOverlay = document.querySelector('.secret-overlay');
const secretVideo = document.querySelector('.secret-video');

const easterEggs = {
    itsme: '../secret/easteregg.mp4',
    '1987': '../secret/easteregg2.mp4'
};

let secretCode = '';
let isSecretActive = false;

const updateMenuButtons = () => {
    const savedNight = Number(localStorage.getItem('night')) || 1;

    if (savedNight > 1) {
        continueButton.classList.remove('hidden');
        continueButton.textContent = `Continue: Night ${savedNight}`;
    } else {
        continueButton.classList.add('hidden');
    }
};

const renderStars = () => {
    starsList.innerHTML = '';

    for (let i = 1; i <= 5; i++) {
        const savedStars = Number(localStorage.getItem(`night${i}Stars`)) || 0;

        let starsText = '☆☆☆';

        if (savedStars === 3) {
            starsText = '★★★';
        } else if (savedStars === 2) {
            starsText = '★★☆';
        } else if (savedStars === 1) {
            starsText = '★☆☆';
        }

        const row = document.createElement('div');
        row.className = 'stars-row';
        row.innerHTML = `<span>Night ${i}</span><span>${starsText}</span>`;

        starsList.appendChild(row);
    }
};

const playIntro = () => {
    // Mostra a imagem com fade in
    setTimeout(() => {
        introImage.classList.add('show');
    }, 100);

    // Espera 5 segundos e começa a sumir
    setTimeout(() => {
        introOverlay.classList.add('hide');

        // Mostra o login junto com o fade out do jornal
        form.classList.add('show');
    }, 5000);
}

const triggerSecret = (videoPath) => {
    if (isSecretActive) return;

    isSecretActive = true;

    secretOverlay.classList.add('active');
    button.setAttribute('disabled', '');
    input.setAttribute('disabled', '');

    // Tela preta por 3 segundos
    setTimeout (() => {
        secretVideo.src = videoPath;
        secretVideo.classList.add('active');
        secretVideo.currentTime = 0;
        secretVideo.play();

        // Quando terminar o vídeo, tudo volta ao normal
        secretVideo.onended = () => {
            secretVideo.pause();
            secretVideo.currentTime = 0;
            secretVideo.classList.remove('active');
            secretOverlay.classList.remove('active');

            input.removeAttribute('disabled');
            
            // SE o vídeo que terminou for o EasterEgg 1987...
            if (videoPath === easterEggs['1987']) {
                // Muda temporariamente o placeholder do input
                input.placeholder = 'He is here...';

                // Muda temporariamente o texto do botão
                button.textContent = "It's me";

                // Espera 1 segundo
                setTimeout(() => {
                    // Volta o placeholder normal
                    input.placeholder = 'Name';

                    // Volta o texto do botão normal
                    button.textContent = 'Play';

                    // Revalida o botão normalmente
                    validateInput({ target: input });
                }, 1000);
            } else {
                // Se não for o EasterEgg 1987, só continua normal
                validateInput({ target: input });
            }

            isSecretActive = false;
            secretCode = '';
        };
    }, 3000);
};

const validateInput = ({ target }) => {
    if (target.value.trim().length > 3) {
        button.removeAttribute('disabled');
        return;
    }

    button.setAttribute('disabled', '');
}

const handleSubmit = (event) => {
    event.preventDefault();

    if (input.value.trim().length <= 3) {
        return;
    }

    localStorage.setItem('player', input.value.trim());
    localStorage.setItem('night', 1);
    window.location = './HTML/game.html';
}

document.addEventListener('keydown', (event) => {
    if (isSecretActive) return;

    const key = event.key.toLowerCase();

    // Aceita só letras e números
    if (/^[a-z0-9]$/.test(key)) {
        secretCode += key;

        // Mantém só os últimos caracteres necessários
        if (secretCode.length > 5) {
            secretCode = secretCode.slice(-5);
        }

        if (secretCode.includes('itsme')) {
            triggerSecret(easterEggs.itsme);
        } else if (secretCode.includes('1987')) {
            triggerSecret(easterEggs['1987']);
        }
    }
});

input.addEventListener('input', validateInput);
form.addEventListener('submit', handleSubmit);

continueButton.addEventListener('click', () => {
    if (input.value.trim().length <= 3) {
        return;
    }

    localStorage.setItem('player', input.value.trim());
    window.location = './HTML/game.html';
});

button.setAttribute('disabled', '');

window.onload = () => {
    playIntro();
    updateMenuButtons();
    renderStars();
}

// Controle de Áudio FNAF
const audio = document.getElementById('bg-audio');
const playBtn = document.getElementById('play-btn');
const stopBtn = document.getElementById('stop-btn');

playBtn.addEventListener('click', () => {
    audio.play();
    playBtn.textContent = '⏸ Playing...';
});

stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    playBtn.textContent = '▶ Play Tape';
});