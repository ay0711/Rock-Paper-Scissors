function updateStats() {
    roundInfo.textContent = `Round: ${round}`;
    winInfo.textContent = `Wins: ${wins}`;
    drawInfo.textContent = `Draws: ${draws}`;
    loseInfo.textContent = `Losses: ${losses}`;
    userScoreSpan.textContent = wins;
    computerScoreSpan.textContent = losses;
    totalGames = wins + losses + draws;
    if (wins > highScore) highScore = wins;
    document.getElementById('highscore-info').textContent = `High Score: ${highScore}`;
}

const userScoreSpan = document.getElementById('user-score');
const computerScoreSpan = document.getElementById('computer-score');
const resultP = document.getElementById('result');
const choices = document.querySelectorAll('.choice');
const userEmojiSpan = document.getElementById('user-emoji');
const computerEmojiSpan = document.getElementById('computer-emoji');

const roundInfo = document.getElementById('round-info');
const winInfo = document.getElementById('win-info');
const drawInfo = document.getElementById('draw-info');
const loseInfo = document.getElementById('lose-info');
const streakInfo = document.getElementById('streak-info');
const percentInfo = document.getElementById('percent-info');
const resetBtn = document.getElementById('reset-btn');
const playerNameInput = document.getElementById('player-name');
const avatarSelect = document.getElementById('avatar-select');
const avatarSpan = document.getElementById('avatar');
const playerLabel = document.getElementById('player-label');
const themeSwitch = document.getElementById('theme-switch');
const aiDifficulty = document.getElementById('ai-difficulty');
const confettiCanvas = document.getElementById('confetti-canvas');

let highScore = 0;
const highscoreInfo = { textContent: '' };

let userScore = 0;
let computerScore = 0;
let round = 1;
let wins = 0;
let draws = 0;
let losses = 0;
const maxRounds = 5;
let gameOver = false;
let streak = 0;
let totalGames = 0;
const emojiMap = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️',
    unknown: '❔'
};

const winMessages = [
    "🎉 You win! {user} beats {computer}!",
    "👏 Nice! {user} crushes {computer}!",
    "🔥 Victory! {user} outsmarts {computer}!",
    "😎 You rock! {user} > {computer}!"
];
const loseMessages = [
    "😢 You lose! {computer} beats {user}...",
    "💥 Oops! {computer} wins this round!",
    "🙈 Try again! {computer} outplays {user}.",
    "🤖 Computer wins! {computer} > {user}."
];
const drawMessages = [
    "😐 It's a draw!",
    "🤝 Tie! Great minds think alike.",
    "😲 Same move! Try again.",
    "🌀 Draw! Spin again!"
];

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    if (aiDifficulty.value === 'easy') {
        return choices[Math.floor(Math.random() * 3)];
    } else {
        if (window.lastUserChoice) {
            if (window.lastUserChoice === 'rock') return 'paper';
            if (window.lastUserChoice === 'paper') return 'scissors';
            if (window.lastUserChoice === 'scissors') return 'rock';
        }
        return choices[Math.floor(Math.random() * 3)];
    }
}

function getResult(user, computer) {
    if (user === computer) return 'draw';
    if (
        (user === 'rock' && computer === 'scissors') ||
        (user === 'paper' && computer === 'rock') ||
        (user === 'scissors' && computer === 'paper')
    ) {
        return 'win';
    } else {
        return 'lose';
    }
}

function getResultMsg(type, user, computer) {
    if (type === 'draw') return randomMsg(drawMessages);
    if (type === 'win') return randomMsg(winMessages, user, computer);
    return randomMsg(loseMessages, user, computer);
}

function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function randomMsg(arr, user, computer) {
    let msg = arr[Math.floor(Math.random() * arr.length)];
    if (user && computer) {
        msg = msg.replace('{user}', capitalize(user)).replace('{computer}', capitalize(computer));
    }
    return msg;
}

function animateResult(type) {
    resultP.style.transform = 'scale(1.3)';
    resultP.style.color = '#f9d423';
    setTimeout(() => {
        resultP.style.transform = 'scale(1)';
        resultP.style.color = '';
    }, 350);
    if (type === 'win') {
        showConfetti();
    }
}


function showChoices(user, computer) {
    userEmojiSpan.textContent = emojiMap[user] || emojiMap.unknown;
    computerEmojiSpan.textContent = emojiMap[computer] || emojiMap.unknown;
}

    roundInfo.textContent = `Round: ${round}`;
    winInfo.textContent = `Wins: ${wins}`;
    drawInfo.textContent = `Draws: ${draws}`;
    loseInfo.textContent = `Losses: ${losses}`;
    userScoreSpan.textContent = wins;
    computerScoreSpan.textContent = losses;
    totalGames = wins + losses + draws;
    if (wins > highScore) highScore = wins;
    highscoreInfo.textContent = `High Score: ${highScore}`;

const achievementsDiv = document.getElementById('achievements');
const funFactDiv = document.getElementById('fun-fact');
const bgSwitcher = document.getElementById('background-select');
let unlockedAchievements = [];
let funFactIndex = 0;
const funFacts = [
    "Did you know? The game originated in China over 2,000 years ago!",
    "Rock, Paper, Scissors is called 'Jan-Ken' in Japan.",
    "There are world championships for Rock, Paper, Scissors!",
    "Paper was originally called 'cloth' in some cultures.",
    "Scissors beats paper because it can cut it!",
    "Rock, Paper, Scissors is used to settle disputes worldwide.",
    "Some AI can predict your next move!"
];
const achievementList = [
    { name: "First Win!", check: () => wins === 1 },
    { name: "Win Streak 3!", check: () => streak >= 3 },
    { name: "10 Wins!", check: () => wins >= 10 },
    { name: "Unstoppable! (Streak 5)", check: () => streak >= 5 },
    { name: "50 Rounds Played!", check: () => round >= 50 },
    { name: "Draw Master! (10 Draws)", check: () => draws >= 10 },
    { name: "High Score 20!", check: () => highScore >= 20 }
];

function updateAchievements() {
    let unlocked = [];
    achievementList.forEach(a => {
        if (a.check() && !unlockedAchievements.includes(a.name)) {
            unlockedAchievements.push(a.name);
        }
        if (unlockedAchievements.includes(a.name)) {
            unlocked.push(a.name);
        }
    });
    achievementsDiv.innerHTML = unlocked.length ? "Achievements: " + unlocked.join(", ") : "No achievements yet.";
}

function updateFunFact() {
    funFactDiv.textContent = funFacts[funFactIndex % funFacts.length];
}


choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.id;
        window.lastUserChoice = userChoice;
        const computerChoice = getComputerChoice();
        showChoices(userChoice, computerChoice);
        const resultType = getResult(userChoice, computerChoice);
        let msg = getResultMsg(resultType, userChoice, computerChoice);
        if (resultType === 'win') {
            wins++;
            streak++;
        }
        else if (resultType === 'lose') {
            losses++;
            streak = 0;
        }
        else draws++;
        resultP.textContent = msg;
        animateResult(resultType);
    round++;
    funFactIndex++;
    updateStats();
    });
});

resetBtn.addEventListener('click', () => {
    userScore = 0;
    computerScore = 0;
    round = 1;
    wins = 0;
    draws = 0;
    losses = 0;
    streak = 0;
    totalGames = 0;
    funFactIndex = 0;
    unlockedAchievements = [];
    userEmojiSpan.textContent = emojiMap.unknown;
    computerEmojiSpan.textContent = emojiMap.unknown;
    resultP.textContent = 'Make your move!';
    updateStats();
    hideConfetti();
});
if (typeof bgSwitcher !== 'undefined' && bgSwitcher !== null) {
    bgSwitcher.addEventListener('change', () => {
        document.body.classList.remove('colorful-bg', 'space-bg', 'ocean-bg', 'forest-bg');
        document.body.classList.add(bgSwitcher.value + '-bg');
    });
}

playerNameInput.addEventListener('input', () => {
    playerLabel.textContent = playerNameInput.value || 'User';
});
avatarSelect.addEventListener('change', () => {
    avatarSpan.textContent = avatarSelect.value;
});
themeSwitch.addEventListener('change', () => {
    document.body.classList.remove('colorful-theme', 'dark-theme', 'light-theme');
    if (themeSwitch.value === 'dark') document.body.classList.add('dark-theme');
    else if (themeSwitch.value === 'light') document.body.classList.add('light-theme');
    else document.body.classList.remove('dark-theme', 'light-theme');
});

function showConfetti() {
    confettiCanvas.style.display = 'block';
    launchConfetti();
    setTimeout(hideConfetti, 1200);
}
function hideConfetti() {
    confettiCanvas.style.display = 'none';
    confettiCanvas.getContext('2d').clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
}

function launchConfetti() {
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    let particles = [];
    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * confettiCanvas.width,
            y: -20,
            r: Math.random() * 8 + 4,
            c: `hsl(${Math.random()*360},90%,60%)`,
            v: Math.random() * 3 + 2
        });
    }
    let frame = 0;
    function draw() {
        ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, 2*Math.PI);
            ctx.fillStyle = p.c;
            ctx.fill();
            p.y += p.v;
        });
        frame++;
        if (frame < 40) requestAnimationFrame(draw);
    }
    draw();
}

window.addEventListener('resize', () => {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
});

updateStats();
document.body.classList.add('colorful-bg');
