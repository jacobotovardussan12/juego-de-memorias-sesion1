// Variables del juego
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = 0;
let timerInterval = null;
let isProcessing = false;

// Elementos del DOM
const gameBoard = document.getElementById('game-board');
const movesDisplay = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const pairsDisplay = document.getElementById('pairs');
const restartBtn = document.getElementById('restart-btn');
const victoryModal = document.getElementById('victory-modal');
const playAgainBtn = document.getElementById('play-again-btn');
const finalStats = document.getElementById('final-stats');

// Array con los emojis (6 pares)
const emojis = [
    '🍕',
    '🍔',
    '🍦',
    '🎮',
    '⚽',
    '🚀'
];

// Inicializar el juego
function initGame() {
    // Resetear variables
    matchedPairs = 0;
    moves = 0;
    timer = 0;
    flippedCards = [];
    isProcessing = false;
    
    // Resetear displays
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';
    pairsDisplay.textContent = '0/6';
    victoryModal.classList.remove('show');
    
    // Detener timer si existe
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    // Crear array de cartas (duplicar emojis para hacer pares)
    cards = [...emojis, ...emojis];
    
    // Mezclar cartas
    shuffleCards();
    
    // Renderizar tablero
    renderBoard();
}

// Mezclar cartas
function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
}

// Renderizar tablero de juego
function renderBoard() {
    gameBoard.innerHTML = '';
    
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.dataset.emoji = emoji;
        
        card.innerHTML = `
            <div class="card-front">
                ${emoji}
            </div>
            <div class="card-back">
                ❓
            </div>
        `;
        
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    });
}

// Voltear carta
function flipCard() {
    // Iniciar timer en el primer movimiento
    if (moves === 0 && !timerInterval) {
        startTimer();
    }
    
    // Prevenir clics mientras se procesan cartas
    if (isProcessing) return;
    
    const card = this;
    
    // No hacer nada si la carta ya está volteada o emparejada
    if (card.classList.contains('flip') || card.classList.contains('matched')) {
        return;
    }
    
    // Voltear la carta
    card.classList.add('flip');
    flippedCards.push(card);
    
    // Si hay 2 cartas volteadas, verificar si coinciden
    if (flippedCards.length === 2) {
        isProcessing = true;
        moves++;
        movesDisplay.textContent = moves;
        
        setTimeout(checkMatch, 800);
    }
}

// Verificar si las cartas coinciden
function checkMatch() {
    const [card1, card2] = flippedCards;
    const emoji1 = card1.dataset.emoji;
    const emoji2 = card2.dataset.emoji;
    
    if (emoji1 === emoji2) {
        // ¡Coinciden!
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        pairsDisplay.textContent = `${matchedPairs}/6`;
        
        // Verificar victoria
        if (matchedPairs === 6) {
            setTimeout(showVictory, 500);
        }
    } else {
        // No coinciden, voltear de nuevo
        setTimeout(() => {
            card1.classList.remove('flip');
            card2.classList.remove('flip');
        }, 500);
    }
    
    flippedCards = [];
    isProcessing = false;
}

// Iniciar temporizador
function startTimer() {
    timerInterval = setInterval(() => {
        timer++;
        const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
        const seconds = (timer % 60).toString().padStart(2, '0');
        timerDisplay.textContent = `${minutes}:${seconds}`;
    }, 1000);
}

// Mostrar victoria
function showVictory() {
    clearInterval(timerInterval);
    const minutes = Math.floor(timer / 60);
    const seconds = timer % 60;
    const timeText = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    
    finalStats.textContent = `Tiempo: ${timeText} | Movimientos: ${moves}`;
    victoryModal.classList.add('show');
}

// Event Listeners
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Iniciar juego al cargar
initGame();