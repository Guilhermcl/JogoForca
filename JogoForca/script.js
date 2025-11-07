class HangmanGame {
    constructor() {
        this.words = [
            { word: "JAVASCRIPT", hint: "Linguagem de programação para web" },
            { word: "HTML", hint: "Linguagem de marcação para web" },
            { word: "CSS", hint: "Linguagem para estilizar páginas web" },
            { word: "PHP", hint: "Linguagem de programação para servidor" },
            { word: "COMPUTADOR", hint: "Máquina eletrônica para processar dados" },
            { word: "PROGRAMACAO", hint: "Processo de criar software" },
            { word: "ALGORITMO", hint: "Sequência de passos para resolver um problema" },
            { word: "VARIÁVEL", hint: "Local para armazenar dados no programa" },
            { word: "FUNÇÃO", hint: "Bloco de código reutilizável" },
            { word: "ARRAY", hint: "Estrutura de dados para múltiplos valores" }
        ];
        
        this.currentWord = '';
        this.hint = '';
        this.guessedLetters = [];
        this.wrongLetters = [];
        this.maxAttempts = 6;
        this.remainingAttempts = this.maxAttempts;
        this.gameOver = false;
        
        this.initializeGame();
        this.setupEventListeners();
    }
    
    initializeGame() {
        this.selectRandomWord();
        this.updateWordDisplay();
        this.createKeyboard();
        this.updateGameStats();
        this.resetHangman();
        this.hideMessage();
    }
    
    selectRandomWord() {
        const randomIndex = Math.floor(Math.random() * this.words.length);
        this.currentWord = this.words[randomIndex].word;
        this.hint = this.words[randomIndex].hint;
    }
    
    createKeyboard() {
        const keyboard = document.getElementById('keyboard');
        keyboard.innerHTML = '';
        
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        
        for (let letter of letters) {
            const button = document.createElement('button');
            button.className = 'letter';
            button.textContent = letter;
            button.dataset.letter = letter;
            button.addEventListener('click', () => this.guessLetter(letter));
            keyboard.appendChild(button);
        }
    }
    
    guessLetter(letter) {
        if (this.gameOver || this.guessedLetters.includes(letter) || this.wrongLetters.includes(letter)) {
            return;
        }
        
        const letterButton = document.querySelector(`.letter[data-letter="${letter}"]`);
        
        if (this.currentWord.includes(letter)) {
            // Letra correta
            this.guessedLetters.push(letter);
            letterButton.classList.add('correct');
            this.updateWordDisplay();
            
            if (this.checkWin()) {
                this.endGame(true);
            }
        } else {
            // Letra incorreta
            this.wrongLetters.push(letter);
            this.remainingAttempts--;
            letterButton.classList.add('incorrect');
            this.updateHangman();
            this.updateGameStats();
            
            if (this.remainingAttempts === 0) {
                this.endGame(false);
            }
        }
        
        letterButton.disabled = true;
    }
    
    updateWordDisplay() {
        const wordDisplay = document.getElementById('wordDisplay');
        let displayText = '';
        
        for (let letter of this.currentWord) {
            if (this.guessedLetters.includes(letter)) {
                displayText += letter + ' ';
            } else {
                displayText += '_ ';
            }
        }
        
        wordDisplay.textContent = displayText.trim();
    }
    
    updateHangman() {
        const wrongCount = this.maxAttempts - this.remainingAttempts;
        const bodyParts = document.querySelectorAll('.body-part');
        
        for (let i = 0; i < wrongCount && i < bodyParts.length; i++) {
            bodyParts[i].style.display = 'block';
        }
    }
    
    resetHangman() {
        const bodyParts = document.querySelectorAll('.body-part');
        bodyParts.forEach(part => {
            part.style.display = 'none';
        });
    }
    
    updateGameStats() {
        document.getElementById('remainingAttempts').textContent = this.remainingAttempts;
        document.getElementById('usedLetters').textContent = this.wrongLetters.join(', ');
    }
    
    checkWin() {
        for (let letter of this.currentWord) {
            if (!this.guessedLetters.includes(letter)) {
                return false;
            }
        }
        return true;
    }
    
    endGame(isWin) {
        this.gameOver = true;
        const message = document.getElementById('message');
        
        if (isWin) {
            message.textContent = `🎉 Parabéns! Você ganhou! A palavra era: ${this.currentWord}`;
            message.className = 'message win';
        } else {
            message.textContent = `💀 Game Over! A palavra era: ${this.currentWord}`;
            message.className = 'message lose';
        }
        
        // Desabilitar todas as letras
        document.querySelectorAll('.letter').forEach(button => {
            button.disabled = true;
        });
    }
    
    showHint() {
        if (!this.gameOver) {
            const message = document.getElementById('message');
            message.textContent = `💡 Dica: ${this.hint}`;
            message.className = 'message info';
            
            // Esconder a mensagem após 5 segundos
            setTimeout(() => {
                if (message.textContent.includes('Dica')) {
                    this.hideMessage();
                }
            }, 5000);
        }
    }
    
    hideMessage() {
        const message = document.getElementById('message');
        message.textContent = '';
        message.className = 'message';
    }
    
    newGame() {
        this.guessedLetters = [];
        this.wrongLetters = [];
        this.remainingAttempts = this.maxAttempts;
        this.gameOver = false;
        
        this.selectRandomWord();
        this.updateWordDisplay();
        this.updateGameStats();
        this.resetHangman();
        this.hideMessage();
        
        // Reativar todas as letras do teclado
        document.querySelectorAll('.letter').forEach(button => {
            button.disabled = false;
            button.classList.remove('correct', 'incorrect');
        });
    }
    
    setupEventListeners() {
        document.getElementById('newGameBtn').addEventListener('click', () => {
            this.newGame();
        });
        
        document.getElementById('hintBtn').addEventListener('click', () => {
            this.showHint();
        });
        
        // Teclado físico
        document.addEventListener('keydown', (event) => {
            if (this.gameOver) return;
            
            const key = event.key.toUpperCase();
            if (/^[A-Z]$/.test(key)) {
                this.guessLetter(key);
            }
        });
    }
}

// Inicializar o jogo quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new HangmanGame();
});