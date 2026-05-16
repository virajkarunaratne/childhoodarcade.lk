// games.js - Mini Game Logic

const Games = {
    awardPoints(amount = 100) {
        const user = Store.getCurrentUser();
        if(user) {
            Store.addWin(user.uid, amount);
            App.updateUI();
            alert(`🎉 YOU WIN! ${amount} Points added to your account!`);
        }
    },
    
    // --- TIC TAC TOE ---
    tictactoeState: ['', '', '', '', '', '', '', '', ''],
    tictactoeActive: false,
    
    initTicTacToe() {
        this.tictactoeState = ['', '', '', '', '', '', '', '', ''];
        this.tictactoeActive = true;
        
        const board = document.getElementById('tictactoe-board');
        const status = document.getElementById('game-status');
        const restartBtn = document.getElementById('restart-tictactoe');
        
        if(!board) return;
        
        board.innerHTML = '';
        status.innerText = 'Your Turn (X)';
        status.style.color = 'inherit';
        
        for(let i=0; i<9; i++) {
            const cell = document.createElement('div');
            cell.style.cssText = 'background: white; border: 2px solid var(--border-color); height: 100px; display: flex; align-items: center; justify-content: center; font-size: 3rem; font-weight: bold; cursor: pointer; border-radius: var(--radius-sm);';
            cell.dataset.index = i;
            cell.onclick = (e) => this.handleTicTacToeClick(e.target);
            board.appendChild(cell);
        }
        
        if(restartBtn) {
            restartBtn.onclick = () => this.initTicTacToe();
        }
    },
    
    handleTicTacToeClick(cell) {
        const idx = cell.dataset.index;
        if(this.tictactoeState[idx] !== '' || !this.tictactoeActive) return;
        
        this.tictactoeState[idx] = 'X';
        cell.innerText = 'X';
        cell.style.color = 'var(--primary-color)';
        
        if(this.checkTicTacToeWin('X')) {
            this.tictactoeActive = false;
            document.getElementById('game-status').innerText = 'You Win!';
            document.getElementById('game-status').style.color = 'var(--success-color)';
            setTimeout(() => this.awardPoints(), 500);
            return;
        }
        
        if(!this.tictactoeState.includes('')) {
            this.tictactoeActive = false;
            document.getElementById('game-status').innerText = 'Draw!';
            return;
        }
        
        // Computer Move
        this.tictactoeActive = false;
        document.getElementById('game-status').innerText = 'Computer Thinking...';
        
        setTimeout(() => {
            let compIdx = -1;
            const findWin = (player) => {
                const wins = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
                for (let w of wins) {
                    let p=0, e=-1;
                    for (let i of w) {
                        if (this.tictactoeState[i] === player) p++;
                        else if (this.tictactoeState[i] === '') e = i;
                    }
                    if (p === 2 && e !== -1) return e;
                }
                return -1;
            };

            compIdx = findWin('O'); // 1. Win
            if (compIdx === -1) compIdx = findWin('X'); // 2. Block
            if (compIdx === -1 && this.tictactoeState[4] === '') compIdx = 4; // 3. Center
            if (compIdx === -1) {
                const corners = [0, 2, 6, 8].filter(i => this.tictactoeState[i] === '');
                if (corners.length > 0) compIdx = corners[Math.floor(Math.random() * corners.length)]; // 4. Corners
            }
            if (compIdx === -1) {
                const empty = this.tictactoeState.map((val, i) => val === '' ? i : null).filter(v => v !== null);
                compIdx = empty[Math.floor(Math.random() * empty.length)]; // 5. Random
            }
            
            this.tictactoeState[compIdx] = 'O';
            const compCell = document.querySelector(`#tictactoe-board div[data-index="${compIdx}"]`);
            compCell.innerText = 'O';
            compCell.style.color = 'var(--accent-color)';
            
            if(this.checkTicTacToeWin('O')) {
                document.getElementById('game-status').innerText = 'Computer Wins!';
                document.getElementById('game-status').style.color = 'var(--danger-color)';
            } else if(!this.tictactoeState.includes('')) {
                document.getElementById('game-status').innerText = 'Draw!';
            } else {
                this.tictactoeActive = true;
                document.getElementById('game-status').innerText = 'Your Turn (X)';
            }
        }, 600);
    },
    
    checkTicTacToeWin(player) {
        const winConditions = [
            [0,1,2], [3,4,5], [6,7,8], // rows
            [0,3,6], [1,4,7], [2,5,8], // cols
            [0,4,8], [2,4,6] // diagonals
        ];
        return winConditions.some(condition => {
            return condition.every(index => this.tictactoeState[index] === player);
        });
    },

    // --- ROCK PAPER SCISSORS ---
    playRPS(playerChoice) {
        const choices = ['rock', 'paper', 'scissors'];
        const emojis = {rock: '✊', paper: '✋', scissors: '✌️'};
        const compChoice = choices[Math.floor(Math.random() * choices.length)];
        
        const display = document.getElementById('rps-computer-choice');
        const status = document.getElementById('rps-status');
        
        display.innerHTML = `Computer chose: ${emojis[compChoice]}`;
        
        if(playerChoice === compChoice) {
            status.innerText = "It's a Draw!";
            status.style.color = 'inherit';
        } else if (
            (playerChoice === 'rock' && compChoice === 'scissors') ||
            (playerChoice === 'paper' && compChoice === 'rock') ||
            (playerChoice === 'scissors' && compChoice === 'paper')
        ) {
            status.innerText = "You Win!";
            status.style.color = 'var(--success-color)';
            setTimeout(() => this.awardPoints(), 500);
        } else {
            status.innerText = "Computer Wins!";
            status.style.color = 'var(--danger-color)';
        }
    },
    
    // --- NUMBER GUESSING ---
    numberTarget: 0,
    numberTries: 0,
    
    initNumberGuess() {
        this.numberTarget = Math.floor(Math.random() * 50) + 1;
        this.numberTries = 5;
        const status = document.getElementById('number-status');
        const input = document.getElementById('number-input');
        const restartBtn = document.getElementById('restart-number');
        if(status) {
            status.innerText = `You have ${this.numberTries} tries remaining.`;
            status.style.color = 'inherit';
            input.value = '';
            input.disabled = false;
            restartBtn.classList.add('hidden');
        }
    },
    
    playNumberGuess() {
        const input = document.getElementById('number-input');
        const status = document.getElementById('number-status');
        const restartBtn = document.getElementById('restart-number');
        const guess = parseInt(input.value);
        
        if(isNaN(guess) || guess < 1 || guess > 50) {
            alert("Please enter a valid number between 1 and 50.");
            return;
        }
        
        if(guess === this.numberTarget) {
            status.innerText = `Correct! The number was ${this.numberTarget}.`;
            status.style.color = 'var(--success-color)';
            input.disabled = true;
            restartBtn.classList.remove('hidden');
            setTimeout(() => this.awardPoints(), 500);
        } else {
            this.numberTries--;
            if(this.numberTries <= 0) {
                status.innerText = `Game Over! The number was ${this.numberTarget}.`;
                status.style.color = 'var(--danger-color)';
                input.disabled = true;
                restartBtn.classList.remove('hidden');
            } else {
                const hint = guess < this.numberTarget ? "Higher" : "Lower";
                status.innerText = `Go ${hint}! ${this.numberTries} tries remaining.`;
                input.value = '';
                input.focus();
            }
        }
    },

    // --- MEMORY MATCH ---
    memoryCards: [],
    memoryFlipped: [],
    memoryMatched: 0,
    memoryMoves: 0,
    memoryActive: false,

    initMemory() {
        const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
        const deck = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
        this.memoryCards = deck;
        this.memoryFlipped = [];
        this.memoryMatched = 0;
        this.memoryMoves = 0;
        this.memoryActive = true;

        const board = document.getElementById('memory-board');
        const status = document.getElementById('memory-status');
        if(!board) return;

        board.innerHTML = '';
        status.innerText = `Moves: 0`;

        deck.forEach((emoji, i) => {
            const card = document.createElement('div');
            card.style.cssText = `
                height: 80px; 
                background: var(--primary-color); 
                border-radius: var(--radius-sm);
                display: flex; justify-content: center; align-items: center;
                font-size: 2rem; cursor: pointer; color: transparent;
                transition: transform 0.3s;
            `;
            card.dataset.index = i;
            card.dataset.emoji = emoji;
            card.onclick = () => this.handleMemoryClick(card);
            board.appendChild(card);
        });
    },

    handleMemoryClick(card) {
        if(!this.memoryActive || card.style.color !== 'transparent' || this.memoryFlipped.includes(card)) return;

        card.style.color = 'white';
        card.style.background = 'var(--secondary-color)';
        card.innerText = card.dataset.emoji;
        card.style.transform = 'scale(1.05)';
        
        this.memoryFlipped.push(card);

        if(this.memoryFlipped.length === 2) {
            this.memoryActive = false;
            this.memoryMoves++;

            const [c1, c2] = this.memoryFlipped;
            if(c1.dataset.emoji === c2.dataset.emoji) {
                this.memoryMatched += 2;
                this.memoryFlipped = [];
                
                if(this.memoryMatched === this.memoryCards.length) {
                    let points = 0;
                    if(this.memoryMoves <= 16) points = 100;
                    else if(this.memoryMoves <= 20) points = 50;
                    else if(this.memoryMoves <= 24) points = 25;
                    else if(this.memoryMoves <= 32) points = 10;

                    document.getElementById('memory-status').innerText = `You won in ${this.memoryMoves} moves! +${points} pts`;
                    document.getElementById('memory-status').style.color = 'var(--success-color)';
                    setTimeout(() => this.awardPoints(points), 500);
                } else if (this.memoryMoves >= 32) {
                    document.getElementById('memory-status').innerText = `Game Over! Max 32 moves reached.`;
                    document.getElementById('memory-status').style.color = 'var(--danger-color)';
                } else {
                    document.getElementById('memory-status').innerText = `Moves: ${this.memoryMoves}`;
                    this.memoryActive = true;
                }
            } else {
                if(this.memoryMoves >= 32) {
                    document.getElementById('memory-status').innerText = `Game Over! Max 32 moves reached.`;
                    document.getElementById('memory-status').style.color = 'var(--danger-color)';
                } else {
                    document.getElementById('memory-status').innerText = `Moves: ${this.memoryMoves}`;
                    setTimeout(() => {
                        c1.style.color = 'transparent';
                        c1.style.background = 'var(--primary-color)';
                        c1.innerText = '';
                        c1.style.transform = 'scale(1)';
                        
                        c2.style.color = 'transparent';
                        c2.style.background = 'var(--primary-color)';
                        c2.innerText = '';
                        c2.style.transform = 'scale(1)';
                        
                        this.memoryFlipped = [];
                        this.memoryActive = true;
                    }, 1000);
                }
            }
        }
    },

    // --- REFLEX CLICK ---
    reflexScore: 0,
    reflexActive: false,
    reflexTimer: null,
    
    startReflex() {
        if(this.reflexActive) return;
        this.reflexScore = 0;
        this.reflexActive = true;
        let timeLeft = 8.0;
        
        document.getElementById('reflex-score').innerText = `Score: 0/10`;
        document.getElementById('reflex-time').innerText = `Time: 8.0s`;
        const target = document.getElementById('reflex-target');
        const startBtn = document.getElementById('start-reflex');
        
        startBtn.classList.add('hidden');
        target.style.display = 'block';
        
        target.onclick = (e) => {
            if(!this.reflexActive) return;
            e.stopPropagation(); // prevent parent click
            this.reflexScore++;
            document.getElementById('reflex-score').innerText = `Score: ${this.reflexScore}/10`;
            
            if(this.reflexScore >= 10) {
                this.endReflex(true);
            } else {
                this.moveReflexTarget();
            }
        };

        this.moveReflexTarget();

        this.reflexTimer = setInterval(() => {
            timeLeft -= 0.1;
            document.getElementById('reflex-time').innerText = `Time: ${timeLeft.toFixed(1)}s`;
            if(timeLeft <= 0) {
                this.endReflex(false);
            }
        }, 100);
    },

    moveReflexTarget() {
        const area = document.getElementById('reflex-area');
        const target = document.getElementById('reflex-target');
        const maxX = area.clientWidth - 50;
        const maxY = area.clientHeight - 50;
        target.style.left = Math.floor(Math.random() * maxX) + 'px';
        target.style.top = Math.floor(Math.random() * maxY) + 'px';
    },

    endReflex(win) {
        this.reflexActive = false;
        clearInterval(this.reflexTimer);
        document.getElementById('reflex-target').style.display = 'none';
        document.getElementById('start-reflex').classList.remove('hidden');
        document.getElementById('start-reflex').innerText = 'Play Again';
        
        if(win) {
            document.getElementById('reflex-time').innerText = "Winner!";
            document.getElementById('reflex-time').style.color = 'var(--success-color)';
            setTimeout(() => this.awardPoints(), 500);
        } else {
            document.getElementById('reflex-time').innerText = "Time's up!";
            document.getElementById('reflex-time').style.color = 'var(--danger-color)';
        }
    },

    // --- SNAKE ---
    snakeCtx: null,
    snakeInterval: null,
    snakeBody: [],
    snakeFood: {x: 0, y: 0},
    snakeDir: 'RIGHT',
    snakeScore: 0,

    startSnake() {
        const canvas = document.getElementById('snake-canvas');
        if(!canvas) return;
        this.snakeCtx = canvas.getContext('2d');
        
        this.snakeBody = [{x: 10, y: 10}];
        this.snakeDir = 'RIGHT';
        this.snakeScore = 0;
        this.placeSnakeFood();
        
        document.getElementById('snake-status').innerText = `Score: 0 / 10`;
        document.getElementById('snake-status').style.color = 'inherit';
        
        if(this.snakeInterval) clearInterval(this.snakeInterval);
        
        document.onkeydown = (e) => {
            if(e.key === 'ArrowUp' && this.snakeDir !== 'DOWN') this.snakeDir = 'UP';
            else if(e.key === 'ArrowDown' && this.snakeDir !== 'UP') this.snakeDir = 'DOWN';
            else if(e.key === 'ArrowLeft' && this.snakeDir !== 'RIGHT') this.snakeDir = 'LEFT';
            else if(e.key === 'ArrowRight' && this.snakeDir !== 'LEFT') this.snakeDir = 'RIGHT';
            
            // Prevent default scroll
            if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) e.preventDefault();
        };

        this.snakeInterval = setInterval(() => this.updateSnake(), 150);
    },

    placeSnakeFood() {
        this.snakeFood = {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
        };
    },

    updateSnake() {
        let head = {...this.snakeBody[0]};
        
        if(this.snakeDir === 'UP') head.y--;
        if(this.snakeDir === 'DOWN') head.y++;
        if(this.snakeDir === 'LEFT') head.x--;
        if(this.snakeDir === 'RIGHT') head.x++;
        
        // Wall collision
        if(head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20 || this.checkSnakeCollision(head)) {
            clearInterval(this.snakeInterval);
            document.getElementById('snake-status').innerText = `Game Over. Score: ${this.snakeScore}`;
            document.getElementById('snake-status').style.color = 'var(--danger-color)';
            return;
        }

        this.snakeBody.unshift(head);

        // Food collision
        if(head.x === this.snakeFood.x && head.y === this.snakeFood.y) {
            this.snakeScore++;
            document.getElementById('snake-status').innerText = `Score: ${this.snakeScore} / 10`;
            if(this.snakeScore >= 10) {
                clearInterval(this.snakeInterval);
                document.getElementById('snake-status').innerText = `You Win!`;
                document.getElementById('snake-status').style.color = 'var(--success-color)';
                setTimeout(() => this.awardPoints(), 500);
                this.drawSnake(); // draw final state
                return;
            }
            this.placeSnakeFood();
        } else {
            this.snakeBody.pop();
        }

        this.drawSnake();
    },

    checkSnakeCollision(head) {
        return this.snakeBody.some(segment => segment.x === head.x && segment.y === head.y);
    },

    drawSnake() {
        this.snakeCtx.clearRect(0, 0, 400, 400);
        
        // Draw grid
        for(let row = 0; row < 20; row++) {
            for(let col = 0; col < 20; col++) {
                this.snakeCtx.fillStyle = (row + col) % 2 === 0 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.2)';
                this.snakeCtx.fillRect(col * 20, row * 20, 20, 20);
            }
        }
        
        // Draw food (Glowing Orb)
        this.snakeCtx.shadowBlur = 15;
        this.snakeCtx.shadowColor = 'var(--danger-color)';
        this.snakeCtx.fillStyle = 'var(--danger-color)';
        this.snakeCtx.beginPath();
        this.snakeCtx.arc(this.snakeFood.x * 20 + 10, this.snakeFood.y * 20 + 10, 8, 0, Math.PI * 2);
        this.snakeCtx.fill();
        this.snakeCtx.shadowBlur = 0; // reset
        
        // Draw snake
        this.snakeBody.forEach((segment, index) => {
            this.snakeCtx.fillStyle = index === 0 ? 'var(--primary-color)' : 'rgba(102, 252, 241, 0.8)';
            this.snakeCtx.fillRect(segment.x * 20 + 1, segment.y * 20 + 1, 18, 18);
        });
    }
};
