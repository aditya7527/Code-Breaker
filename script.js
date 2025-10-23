class CodeBreakerGame {
    constructor() {
        this.array = new Array(10).fill(null);
        this.secretPattern = [];
        this.currentLevel = 1;
        this.score = 0;
        this.timeLeft = 60;
        this.gameActive = true;
        this.timer = null;
        
        this.initializeGame();
        this.setupEventListeners();
        this.startTimer();
    }

    initializeGame() {
        this.generateSecretPattern();
        this.renderArray();
        this.updateDisplay();
        this.showFeedback("🎯 Welcome, Hacker! Find the secret pattern to crack the code!", "info");
    }

    generateSecretPattern() {
        const patternLength = Math.min(2 + this.currentLevel, 4);
        this.secretPattern = [];
        
        for (let i = 0; i < patternLength; i++) {
            this.secretPattern.push(Math.floor(Math.random() * 10));
        }
        
        this.updateSecretDisplay();
    }

    updateSecretDisplay() {
        const secretDisplay = document.getElementById('secret-display');
        const hiddenPattern = this.secretPattern.map(() => '[ ? ]').join('');
        secretDisplay.textContent = hiddenPattern;
    }

    renderArray() {
        const arrayDisplay = document.getElementById('array-display');
        arrayDisplay.innerHTML = '';
        
        this.array.forEach((value, index) => {
            const cell = document.createElement('div');
            cell.className = 'array-cell';
            cell.dataset.index = index;
            
            if (value !== null) {
                cell.textContent = value;
            } else {
                cell.classList.add('empty');
                cell.textContent = '';
            }
            
            arrayDisplay.appendChild(cell);
        });
    }

    setupEventListeners() {
        // Insert operation
        document.getElementById('insert-btn').addEventListener('click', () => {
            const index = parseInt(document.getElementById('insert-index').value);
            const value = parseInt(document.getElementById('insert-value').value);
            this.insertElement(index, value);
        });

        // Delete operation
        document.getElementById('delete-btn').addEventListener('click', () => {
            const index = parseInt(document.getElementById('delete-index').value);
            this.deleteElement(index);
        });

        // Search operation
        document.getElementById('search-btn').addEventListener('click', () => {
            const patternInput = document.getElementById('pattern-input').value;
            this.searchPattern(patternInput);
        });

        // Reset array
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.resetArray();
        });

        // New level
        document.getElementById('new-level-btn').addEventListener('click', () => {
            this.nextLevel();
        });

        // Enter key support
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                if (document.activeElement.id === 'insert-index' || document.activeElement.id === 'insert-value') {
                    document.getElementById('insert-btn').click();
                } else if (document.activeElement.id === 'delete-index') {
                    document.getElementById('delete-btn').click();
                } else if (document.activeElement.id === 'pattern-input') {
                    document.getElementById('search-btn').click();
                }
            }
        });
    }

    insertElement(index, value) {
        if (!this.gameActive) return;

        // Validation
        if (isNaN(index) || isNaN(value)) {
            this.showFeedback("❌ Please enter valid numbers!", "error");
            this.playSound('error');
            return;
        }

        if (index < 0 || index >= this.array.length) {
            this.showFeedback("❌ Index out of bounds! Use 0-9", "error");
            this.playSound('error');
            return;
        }

        if (value < 0 || value > 9) {
            this.showFeedback("❌ Value must be between 0-9!", "error");
            this.playSound('error');
            return;
        }

        // Shift elements to the right
        for (let i = this.array.length - 1; i > index; i--) {
            this.array[i] = this.array[i - 1];
        }

        // Insert new element
        this.array[index] = value;

        // Animate insertion
        this.animateInsertion(index);
        this.playSound('insert');

        // Clear inputs
        document.getElementById('insert-index').value = '';
        document.getElementById('insert-value').value = '';

        this.showFeedback(`✅ Inserted ${value} at index ${index}!`, "success");
        
        // Check for pattern match
        setTimeout(() => this.checkPatternMatch(), 1000);
    }

    deleteElement(index) {
        if (!this.gameActive) return;

        // Validation
        if (isNaN(index)) {
            this.showFeedback("❌ Please enter a valid index!", "error");
            this.playSound('error');
            return;
        }

        if (index < 0 || index >= this.array.length) {
            this.showFeedback("❌ Index out of bounds! Use 0-9", "error");
            this.playSound('error');
            return;
        }

        if (this.array[index] === null) {
            this.showFeedback("❌ No element at that index!", "error");
            this.playSound('error');
            return;
        }

        const deletedValue = this.array[index];

        // Animate deletion
        this.animateDeletion(index);

        // Shift elements to the left
        for (let i = index; i < this.array.length - 1; i++) {
            this.array[i] = this.array[i + 1];
        }
        this.array[this.array.length - 1] = null;

        this.playSound('delete');
        this.showFeedback(`🗑️ Deleted element ${deletedValue} at index ${index}`, "info");

        // Clear input
        document.getElementById('delete-index').value = '';
    }

    searchPattern(patternInput) {
        if (!this.gameActive) return;

        if (!patternInput.trim()) {
            this.showFeedback("❌ Please enter a pattern to search!", "error");
            this.playSound('error');
            return;
        }

        // Parse pattern
        const pattern = patternInput.split(',').map(p => parseInt(p.trim()));
        
        if (pattern.some(p => isNaN(p) || p < 0 || p > 9)) {
            this.showFeedback("❌ Invalid pattern! Use format: 1,2,3", "error");
            this.playSound('error');
            return;
        }

        // Animate search
        this.animateSearch(pattern);
    }

    animateInsertion(index) {
        const cells = document.querySelectorAll('.array-cell');
        const targetCell = cells[index];
        
        // Add insertion animation
        targetCell.classList.add('insert-animation');
        
        // Update display
        setTimeout(() => {
            this.renderArray();
            targetCell.classList.remove('insert-animation');
        }, 600);
    }

    animateDeletion(index) {
        const cells = document.querySelectorAll('.array-cell');
        const targetCell = cells[index];
        
        // Add deletion animation
        targetCell.classList.add('delete-animation');
        
        // Update display after animation
        setTimeout(() => {
            this.renderArray();
        }, 600);
    }

    async animateSearch(pattern) {
        const cells = document.querySelectorAll('.array-cell');
        
        // Clear previous highlights
        cells.forEach(cell => cell.classList.remove('highlight'));
        
        // Search for pattern
        for (let i = 0; i <= this.array.length - pattern.length; i++) {
            // Highlight current search position
            for (let j = 0; j < pattern.length; j++) {
                if (cells[i + j]) {
                    cells[i + j].classList.add('highlight');
                }
            }
            
            await this.delay(500);
            
            // Check if pattern matches
            let match = true;
            for (let j = 0; j < pattern.length; j++) {
                if (this.array[i + j] !== pattern[j]) {
                    match = false;
                    break;
                }
            }
            
            if (match) {
                this.showFeedback(`🎯 Pattern found at index ${i}!`, "success");
                this.playSound('success');
                this.score += 10;
                this.updateDisplay();
                break;
            }
            
            // Clear highlights
            cells.forEach(cell => cell.classList.remove('highlight'));
        }
        
        // Clear any remaining highlights
        setTimeout(() => {
            cells.forEach(cell => cell.classList.remove('highlight'));
        }, 1000);
    }

    checkPatternMatch() {
        // Check if secret pattern exists in array
        for (let i = 0; i <= this.array.length - this.secretPattern.length; i++) {
            let match = true;
            for (let j = 0; j < this.secretPattern.length; j++) {
                if (this.array[i + j] !== this.secretPattern[j]) {
                    match = false;
                    break;
                }
            }
            
            if (match) {
                this.levelComplete();
                return;
            }
        }
    }

    levelComplete() {
        this.gameActive = false;
        clearInterval(this.timer);
        
        const timeBonus = Math.max(0, this.timeLeft * 2);
        this.score += 100 + timeBonus;
        
        this.showFeedback(`🎉 LEVEL ${this.currentLevel} COMPLETE! 🎉`, "success");
        this.showVictoryAnimation();
        this.playSound('victory');
        
        // Reveal secret pattern
        const secretDisplay = document.getElementById('secret-display');
        const revealedPattern = this.secretPattern.map(num => `[ ${num} ]`).join('');
        secretDisplay.textContent = revealedPattern;
        
        setTimeout(() => {
            this.nextLevel();
        }, 3000);
    }

    nextLevel() {
        this.currentLevel++;
        this.timeLeft = 60;
        this.gameActive = true;
        this.array = new Array(10).fill(null);
        this.generateSecretPattern();
        this.renderArray();
        this.updateDisplay();
        this.startTimer();
        this.showFeedback(`🚀 Starting Level ${this.currentLevel}!`, "info");
    }

    resetArray() {
        this.array = new Array(10).fill(null);
        this.renderArray();
        this.showFeedback("🔄 Array reset!", "info");
        this.playSound('reset');
    }

    startTimer() {
        clearInterval(this.timer);
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.gameOver();
            }
        }, 1000);
    }

    gameOver() {
        this.gameActive = false;
        clearInterval(this.timer);
        this.showFeedback("⏰ Time's up! Game Over!", "error");
        this.playSound('gameOver');
        
        setTimeout(() => {
            if (confirm("Game Over! Play again?")) {
                this.restartGame();
            }
        }, 2000);
    }

    restartGame() {
        this.currentLevel = 1;
        this.score = 0;
        this.timeLeft = 60;
        this.gameActive = true;
        this.array = new Array(10).fill(null);
        this.generateSecretPattern();
        this.renderArray();
        this.updateDisplay();
        this.startTimer();
        this.showFeedback("🎮 New Game Started!", "info");
    }

    updateDisplay() {
        document.getElementById('timer').textContent = this.timeLeft;
        document.getElementById('level').textContent = this.currentLevel;
        document.getElementById('score').textContent = this.score;
    }

    showFeedback(message, type) {
        const feedbackElement = document.getElementById('feedback-message');
        feedbackElement.textContent = message;
        feedbackElement.className = `feedback-message ${type}`;
        
        // Auto-clear after 3 seconds
        setTimeout(() => {
            feedbackElement.textContent = '';
            feedbackElement.className = 'feedback-message';
        }, 3000);
    }

    showVictoryAnimation() {
        const animationElement = document.getElementById('success-animation');
        animationElement.textContent = '🎉';
        animationElement.style.opacity = '1';
        
        setTimeout(() => {
            animationElement.style.opacity = '0';
        }, 1000);
    }

    playSound(type) {
        // Create audio context for sound effects
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        let frequency, duration, type: 'sine' | 'square' | 'triangle';
        
        switch (type) {
            case 'insert':
                frequency = 800;
                duration = 0.1;
                type = 'sine';
                break;
            case 'delete':
                frequency = 400;
                duration = 0.2;
                type = 'square';
                break;
            case 'success':
                frequency = 1000;
                duration = 0.3;
                type = 'sine';
                break;
            case 'victory':
                // Victory fanfare
                this.playVictoryFanfare(audioContext);
                return;
            case 'error':
                frequency = 200;
                duration = 0.5;
                type = 'square';
                break;
            case 'gameOver':
                frequency = 150;
                duration = 1;
                type = 'triangle';
                break;
            case 'reset':
                frequency = 600;
                duration = 0.15;
                type = 'sine';
                break;
            default:
                return;
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }

    playVictoryFanfare(audioContext) {
        const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
        let startTime = audioContext.currentTime;
        
        notes.forEach((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(frequency, startTime + index * 0.2);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, startTime + index * 0.2);
            gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + index * 0.2 + 0.3);
            
            oscillator.start(startTime + index * 0.2);
            oscillator.stop(startTime + index * 0.2 + 0.3);
        });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new CodeBreakerGame();
});

// Add some extra visual effects
document.addEventListener('DOMContentLoaded', () => {
    // Add typing effect to title
    const title = document.querySelector('.game-header h1');
    const originalText = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            title.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 500);
    
    // Add random glitch effect
    setInterval(() => {
        const cells = document.querySelectorAll('.array-cell');
        if (cells.length > 0 && Math.random() < 0.1) {
            const randomCell = cells[Math.floor(Math.random() * cells.length)];
            randomCell.style.filter = 'hue-rotate(180deg)';
            setTimeout(() => {
                randomCell.style.filter = '';
            }, 200);
        }
    }, 2000);
});
