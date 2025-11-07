<?php
class HangmanGame {
    private $words;
    private $currentWord;
    private $guessedLetters;
    private $wrongLetters;
    private $maxAttempts = 6;
    private $remainingAttempts;
    
    public function __construct() {
        $this->words = [
            "JAVASCRIPT", "HTML", "CSS", "PHP", "COMPUTADOR",
            "PROGRAMACAO", "ALGORITMO", "VARIÁVEL", "FUNÇÃO", "ARRAY"
        ];
        
        session_start();
        $this->initializeGame();
    }
    
    private function initializeGame() {
        if (!isset($_SESSION['current_word'])) {
            $this->startNewGame();
        } else {
            $this->currentWord = $_SESSION['current_word'];
            $this->guessedLetters = $_SESSION['guessed_letters'] ?? [];
            $this->wrongLetters = $_SESSION['wrong_letters'] ?? [];
            $this->remainingAttempts = $_SESSION['remaining_attempts'] ?? $this->maxAttempts;
        }
    }
    
    public function startNewGame() {
        $this->currentWord = $this->words[array_rand($this->words)];
        $this->guessedLetters = [];
        $this->wrongLetters = [];
        $this->remainingAttempts = $this->maxAttempts;
        
        $this->saveGameState();
    }
    
    public function guessLetter($letter) {
        $letter = strtoupper($letter);
        
        if (in_array($letter, $this->guessedLetters) || in_array($letter, $this->wrongLetters)) {
            return false;
        }
        
        if (strpos($this->currentWord, $letter) !== false) {
            $this->guessedLetters[] = $letter;
        } else {
            $this->wrongLetters[] = $letter;
            $this->remainingAttempts--;
        }
        
        $this->saveGameState();
        return true;
    }
    
    public function getDisplayWord() {
        $display = '';
        for ($i = 0; $i < strlen($this->currentWord); $i++) {
            $char = $this->currentWord[$i];
            if (in_array($char, $this->guessedLetters)) {
                $display .= $char . ' ';
            } else {
                $display .= '_ ';
            }
        }
        return trim($display);
    }
    
    public function isGameWon() {
        for ($i = 0; $i < strlen($this->currentWord); $i++) {
            if (!in_array($this->currentWord[$i], $this->guessedLetters)) {
                return false;
            }
        }
        return true;
    }
    
    public function isGameOver() {
        return $this->remainingAttempts <= 0;
    }
    
    public function getGameState() {
        return [
            'display_word' => $this->getDisplayWord(),
            'remaining_attempts' => $this->remainingAttempts,
            'wrong_letters' => $this->wrongLetters,
            'is_won' => $this->isGameWon(),
            'is_over' => $this->isGameOver(),
            'current_word' => $this->currentWord
        ];
    }
    
    private function saveGameState() {
        $_SESSION['current_word'] = $this->currentWord;
        $_SESSION['guessed_letters'] = $this->guessedLetters;
        $_SESSION['wrong_letters'] = $this->wrongLetters;
        $_SESSION['remaining_attempts'] = $this->remainingAttempts;
    }
}

// Uso do PHP (exemplo)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $game = new HangmanGame();
    
    if (isset($_POST['action'])) {
        switch ($_POST['action']) {
            case 'new_game':
                $game->startNewGame();
                break;
            case 'guess':
                if (isset($_POST['letter'])) {
                    $game->guessLetter($_POST['letter']);
                }
                break;
        }
    }
    
    echo json_encode($game->getGameState());
    exit;
}
?>