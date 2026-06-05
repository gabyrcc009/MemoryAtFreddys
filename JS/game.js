const grid = document.querySelector('.grid');
const spanPlayer = document.querySelector('.player');
const timer = document.querySelector('.timer');
const nightDisplay = document.querySelector('.night');
const hourDisplay = document.querySelector('.hour');
const nightIntro = document.querySelector('.night-intro');
const nightIntroNight = document.querySelector('.night-intro-night');
const nightIntroHour = document.querySelector('.night-intro-hour');
const nightGlitchLine = document.querySelector('.night-glitch-line');
const nightWinScreen = document.querySelector('.night-win-screen');
const backLoginBtn = document.querySelector('.back-login-btn');
const nextNightBtn = document.querySelector('.next-night-btn');

const audio = document.getElementById('bg-audio');
const playBtn = document.getElementById('play-btn');
const stopBtn = document.getElementById('stop-btn');

const characters = [
    'img1',
    'img2',
    'img3',
    'img4',
    'img5',
    'img6',
    'img7',
    'img8',
    'img9',
    'img10',
];

const matchSound = new Audio('../music/cheernoise.mp3');
const errorSound = new Audio('../music/errornoise.mp3');
const warningSound = new Audio('../music/almostjumpscare.mp3');
const sixAMSound = new Audio('../music/6am.mp3');
const winMusic = new Audio('../music/musicbox.mp3');

const overlay = document.querySelector('.overlay');
const jumpscareVideo = document.querySelector('.jumpscare-video');

const vhsOverlay = document.querySelector('.vhs-overlay');
const vhsVideo = document.querySelector('.vhs-video');

let isVhsActive = false;
let hasTimerEasterEggPlayed = false;

const jumpscares = [
    '../music/jumpscare.mp4',
    '../music/jumpscare2.mp4'
];

// Sistema de noites
let currentNight = Number(localStorage.getItem('night')) || 1;

const nightLimits = {
    1: 20,
    2: 18,
    3: 14,
    4: 11,
    5: 10
};

const warningOffsets = {
    1: 4,
    2: 4,
    3: 6,
    4: 3,
    5: 2
};

const maxErrors = nightLimits[currentNight];
const warningTrigger = maxErrors - warningOffsets[currentNight];

const calculateStars = (errors) => {
    if (errors <= 3) return 3;
    if (errors <= 7) return 2;
    return 1;
};

const saveNightStars = () => {
    const stars = calculateStars(errorCount);
    const key = `night${currentNight}Stars`;
    const savedStars = Number(localStorage.getItem(key)) || 0;

    if (stars > savedStars) {
        localStorage.setItem(key, stars);
    }
};

let errorCount = 0;
let isJumpscareActive = false;
let warningPlayed = false;
let matches = 0;
let hasWon = false;

const createElement = (tag, className) => {
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

const playNightIntro = () => {
    grid.classList.add('no-click');

    nightIntroNight.innerHTML = `Night ${currentNight}`;
    nightIntroHour.innerHTML = '12 AM';

    setTimeout(() => {
        nightGlitchLine.classList.add('active');
    }, 600);

    setTimeout(() => {
        nightGlitchLine.classList.remove('active');
    }, 1500);

    setTimeout(() => {
        nightIntro.classList.add('hide');
        grid.classList.remove('no-click');
    }, 3500);
};

let firstCard = '';
let secondCard = '';

const triggerJumpscare = () => {
    isJumpscareActive = true;

    overlay.classList.add('active');
    grid.classList.add('no-click');
    jumpscareVideo.classList.add('active');

    const randomIndex = Math.floor(Math.random() * jumpscares.length);
    jumpscareVideo.src = jumpscares[randomIndex];

    jumpscareVideo.currentTime = 0;
    jumpscareVideo.play();

    setTimeout(() => {
        jumpscareVideo.pause();
        jumpscareVideo.currentTime = 0;
        jumpscareVideo.classList.remove('active');

        overlay.classList.remove('active');
        grid.classList.remove('no-click');

        isJumpscareActive = false;
        errorCount = 0;

        window.location.reload();
    }, 1000);
}

const triggerTimerEasterEgg = () => {
    isVhsActive = true;

    // Trava o jogo
    grid.classList.add('no-click');
    vhsOverlay.classList.add('active');

    // Espera 5 segundos para parecer que o jogo bugou
    setTimeout(() => {
        vhsVideo.classList.add('active');
        vhsVideo.currentTime = 0;
        vhsVideo.play();

        // Quando o vídeo acabar
        vhsVideo.onended = () => {
            vhsVideo.pause();
            vhsVideo.currentTime = 0;
            vhsVideo.classList.remove('active');

            // Troca o verso das cartas para Cassidy
            const backs = document.querySelectorAll('.back');
            backs.forEach((back) => {
                back.style.backgroundImage = "url('../secret/easteregg4.png')";
                back.style.backgroundSize = 'cover';
                back.style.backgroundPosition = 'center';
            });

            // Espera um pouco com a Cassidy aparecendo
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 1500);
        };
    }, 5000);
}

const triggerNightWin = () => {
    clearInterval(this.loop);

    grid.classList.add('no-click');

    saveNightStars();

    sixAMSound.currentTime = 0;
    sixAMSound.play();

    setTimeout(() => {
        if (currentNight < 5) {
            nightWinScreen.classList.add('show');
        } else {
            showFinalScreen();
        }
    }, 5000);
};

const showFinalScreen = () => {
    document.body.innerHTML = `
        <div style="
            position: fixed;
            inset: 0;
            background: black;
        ">
            <img 
                src="../img/win.png" 
                style="
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                "
            >
        </div>
    `;

    winMusic.currentTime = 0;
    winMusic.play();

    winMusic.onended = () => {
        window.location.href = '../index.html';
    };
};

const checkEndGame = () => {
    const disabledCards = document.querySelectorAll('.disabled-card');

    if (disabledCards.length === 20) {
        // Sem alert
        // Vitória por sistema de hora
        return;
    }
}

const checkCards = () => {
    const firstCharacter = firstCard.getAttribute('data-character');
    const secondCharacter = secondCard.getAttribute('data-character');

    if (firstCharacter === secondCharacter) {
        matches++;
        updateHour();

        matchSound.currentTime = 0;
        matchSound.play();

        firstCard.firstChild.classList.add('disabled-card');
        secondCard.firstChild.classList.add('disabled-card');

        firstCard = '';
        secondCard = '';

        checkEndGame();
    } else {
        errorCount++;

        // TOca aviso quando estiver perto do limite
        if (errorCount >= warningTrigger && !warningPlayed) {
            warningPlayed = true;
            warningSound.currentTime = 0;
            warningSound.play();
        }

        setTimeout(() => {
            errorSound.currentTime = 0;
            errorSound.play();

            firstCard.classList.remove('reveal-card');
            secondCard.classList.remove('reveal-card');

            firstCard = '';
            secondCard = '';
        }, 500);

        if (errorCount >= maxErrors) {
            setTimeout(() => {
                triggerJumpscare();
            }, 500);
        }
    }
}

const revealCard = ({ target }) => {
    if (isJumpscareActive || isVhsActive) return;

    if (target.parentNode.className.includes('reveal-card')) {
        return;
    }

    if (firstCard === '') {
        target.parentNode.classList.add('reveal-card');
        firstCard = target.parentNode;
    } else if (secondCard === '') {
        target.parentNode.classList.add('reveal-card');
        secondCard = target.parentNode;

        checkCards();
    }
}

const createCard = (character) => {
    const card = createElement('div', 'card');
    const front = createElement('div', 'face front');
    const back = createElement('div', 'face back');

    front.style.backgroundImage = `url('../img/${character}.png')`;

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', revealCard);
    card.setAttribute('data-character', character)

    return card;
}

const loadGame = () => {
    const duplicateCharacters = [...characters, ...characters];

    const shuffledArray = duplicateCharacters.sort(() => Math.random() - 0.5);

    shuffledArray.forEach((character) => {
        const card = createCard(character);
        grid.appendChild(card);
    });
}

const updateHour = () => {
    let displayHour = 12;

    if(matches >= 2 && matches < 4) {
        displayHour = 1;
    } else if (matches >= 4 && matches < 6) {
        displayHour = 2;
    } else if (matches >= 6 && matches < 8) {
        displayHour = 3;
    } else if (matches >= 8 && matches < 9) {
        displayHour = 4;
    } else if (matches >= 9 && matches < 10) {
        displayHour = 5;
    } else if (matches >= 10) {
        displayHour = 6;
    }

    hourDisplay.innerHTML = `${displayHour} AM`;

    if (matches >= 10 && !hasWon) {
        hasWon = true;
        triggerNightWin();
    }
};

const startTimer = () => {
    this.loop = setInterval(() => {
        const currentTime = +timer.innerHTML;
        const newTime = currentTime + 1;

        timer.innerHTML = newTime;

        // Ativa o EasterEgg só uma vez aos 100 segundos
        if (newTime >= 100 && !hasTimerEasterEggPlayed) {
            hasTimerEasterEggPlayed = true;
            clearInterval(this.loop);
            triggerTimerEasterEgg();
        }
    }, 1000);
}

// Controle de Áudio FNAF
playBtn.addEventListener('click', () => {
    audio.play();
    playBtn.textContent = '⏸ Playing...';
});

stopBtn.addEventListener('click', () => {
    audio.pause();
    audio.currentTime = 0;
    playBtn.textContent = '▶ Play Tape';
});

backLoginBtn.addEventListener('click', () => {
    if (currentNight < 5) {
        localStorage.setItem('night', currentNight + 1);
    }

    window.location.href = '../index.html';
});

nextNightBtn.addEventListener('click', () => {
    localStorage.setItem('night', currentNight + 1);
    window.location.reload();
});

window.onload = () => {
    spanPlayer.innerHTML = localStorage.getItem('player');
    nightDisplay.innerHTML = `Night ${currentNight}`;
    hourDisplay.innerHTML = '12 AM';

    loadGame();
    playNightIntro();

    setTimeout(() => {
        startTimer();
    }, 3500);
}