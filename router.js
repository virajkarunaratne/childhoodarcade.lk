// router.js - SPA Router and Views

const Views = {
    home: () => `
        <div class="hero-section text-center" style="padding: 4rem 0;">
            <h1 style="font-size: 3rem; margin-bottom: 1rem;">Play Childhood Games & Win Weekly</h1>
            <p style="font-size: 1.2rem; color: var(--text-secondary); margin-bottom: 2rem;">Compete. Win Points. Become This Week's Champion.</p>
            <button class="btn btn-primary" style="font-size: 1.2rem; padding: 15px 40px;" data-link="games">Play Now</button>
        </div>

        <div class="section-header">
            <h2>Featured Games</h2>
        </div>
        <div class="games-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-bottom: 4rem;">
            <div class="card text-center cursor-pointer" onclick="Router.navigate('game_tictactoe')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">❌⭕</div>
                <h3>Tic Tac Toe</h3>
                <p>Classic 3x3 battle</p>
            </div>
            <div class="card text-center cursor-pointer" onclick="Router.navigate('game_rps')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">✊✋✌️</div>
                <h3>Rock Paper Scissors</h3>
                <p>Quick reflexes</p>
            </div>
            <div class="card text-center cursor-pointer" onclick="Router.navigate('game_number')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔢</div>
                <h3>Number Guessing</h3>
                <p>Find the hidden digit</p>
            </div>
        </div>

        <div class="section-header">
            <h2>How It Works</h2>
        </div>
        <div style="display: flex; gap: 2rem; text-align: center; margin-bottom: 4rem; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 2rem; color: var(--primary-color); margin-bottom: 1rem;">1️⃣</div>
                <h4>Register & Play</h4>
                <p>Create a username and play our lightweight classic games.</p>
            </div>
            <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 2rem; color: var(--primary-color); margin-bottom: 1rem;">2️⃣</div>
                <h4>Win Points</h4>
                <p>Every victory against the computer earns you 100 points.</p>
            </div>
            <div style="flex: 1; min-width: 200px;">
                <div style="font-size: 2rem; color: var(--primary-color); margin-bottom: 1rem;">3️⃣</div>
                <h4>Top the Leaderboard</h4>
                <p>Climb the ranks each week to become the champion.</p>
            </div>
        </div>
    `,
    
    login: () => `
        <div class="card" style="max-width: 400px; margin: 4rem auto;">
            <h2 style="text-align: center; margin-bottom: 2rem;">Welcome Back</h2>
            <form id="login-form">
                <div class="form-group">
                    <label>Mobile Number</label>
                    <input type="text" id="login-mobile" class="form-control" placeholder="Enter mobile number" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <div class="password-container">
                        <input type="password" id="login-password" class="form-control" placeholder="Enter password" required>
                        <button type="button" class="password-toggle" onclick="App.togglePassword('login-password')">👁️</button>
                    </div>
                    <div style="text-align: right; margin-top: 0.5rem;">
                        <a href="#" class="btn-text" style="font-size: 0.8rem;" onclick="App.forgotPassword()">Forgot Password?</a>
                    </div>
                </div>
                <div id="login-error" class="error-text"></div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Login</button>
            </form>
            <p style="text-align: center; margin-top: 1.5rem;">Don't have an account? <a href="#" data-link="register">Register</a></p>
        </div>
    `,

    register: () => `
        <div class="card" style="max-width: 400px; margin: 4rem auto;">
            <h2 style="text-align: center; margin-bottom: 2rem;">Create Account</h2>
            <form id="register-form">
                <div class="form-group">
                    <label>Mobile Number</label>
                    <input type="text" id="reg-mobile" class="form-control" placeholder="Enter mobile number" required>
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <div class="password-container">
                        <input type="password" id="reg-password" class="form-control" placeholder="Create password" required>
                        <button type="button" class="password-toggle" onclick="App.togglePassword('reg-password')">👁️</button>
                    </div>
                </div>
                <div class="form-group">
                    <label>Confirm Password</label>
                    <div class="password-container">
                        <input type="password" id="reg-confirm" class="form-control" placeholder="Confirm password" required>
                        <button type="button" class="password-toggle" onclick="App.togglePassword('reg-confirm')">👁️</button>
                    </div>
                </div>
                <div id="reg-error" class="error-text"></div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Register</button>
            </form>
            <p style="text-align: center; margin-top: 1.5rem;">Already have an account? <a href="#" data-link="login">Login</a></p>
        </div>
    `,

    usernameSetup: () => `
        <div class="card" style="max-width: 400px; margin: 4rem auto; text-align: center;">
            <h2 style="margin-bottom: 1rem;">Choose Your Username</h2>
            <p style="color: var(--text-secondary); margin-bottom: 2rem;">This is required to start playing and climbing the leaderboard.</p>
            <form id="username-form">
                <div class="form-group" style="text-align: left;">
                    <label>Username</label>
                    <input type="text" id="setup-username" class="form-control" placeholder="e.g. smartgamer99" required>
                    <small style="color: var(--text-secondary);">Only letters, numbers, and underscores.</small>
                </div>
                <div id="username-error" class="error-text"></div>
                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Save Username</button>
            </form>
        </div>
    `,

    dashboard: () => {
        const user = Store.getCurrentUser();
        if(!user) return '';
        
        return `
            <div class="section-header" style="text-align: left; display: flex; justify-content: space-between; align-items: center;">
                <h2>Welcome, ${user.username}! 👋</h2>
                <button class="btn btn-outline" style="color: var(--danger-color); border-color: var(--danger-color);" onclick="App.deleteAccount()">Delete Account</button>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
                <div class="card text-center" style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white;">
                    <h3 style="color: white;">${user.totalPoints}</h3>
                    <p style="color: rgba(255,255,255,0.8);">Total Points</p>
                </div>
                <div class="card text-center">
                    <h3>${user.totalWins}</h3>
                    <p>Total Wins</p>
                </div>
                <div class="card text-center">
                    <h3>-</h3>
                    <p>Current Rank</p>
                </div>
            </div>

            <div style="text-align: center; margin-bottom: 4rem;">
                <button class="btn btn-primary" style="font-size: 1.2rem; padding: 15px 40px;" data-link="games">Play Games Now</button>
            </div>
        `;
    },

    games: () => `
        <div class="section-header">
            <h2>Games Hub</h2>
            <p>Choose a game, defeat the computer, and earn 100 points!</p>
        </div>
        <div class="games-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
            <div class="card text-center cursor-pointer" onclick="Router.navigate('game_tictactoe')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">❌⭕</div>
                <h3>Tic Tac Toe</h3>
                <button class="btn btn-primary" style="margin-top: 1rem;">Play</button>
            </div>
            <div class="card text-center cursor-pointer" onclick="Router.navigate('game_rps')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">✊✋✌️</div>
                <h3>Rock Paper Scissors</h3>
                <button class="btn btn-primary" style="margin-top: 1rem;">Play</button>
            </div>
            <div class="card text-center cursor-pointer" onclick="Router.navigate('game_number')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔢</div>
                <h3>Number Guessing</h3>
                <button class="btn btn-primary" style="margin-top: 1rem;">Play</button>
            </div>
             <div class="card text-center cursor-pointer" onclick="Router.navigate('game_memory')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🎴</div>
                <h3>Memory Match</h3>
                <button class="btn btn-primary" style="margin-top: 1rem;">Play</button>
            </div>
             <div class="card text-center cursor-pointer" onclick="Router.navigate('game_reflex')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">⚡</div>
                <h3>Reflex Click</h3>
                <button class="btn btn-primary" style="margin-top: 1rem;">Play</button>
            </div>
             <div class="card text-center cursor-pointer" onclick="Router.navigate('game_snake')">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🐍</div>
                <h3>Snake</h3>
                <button class="btn btn-primary" style="margin-top: 1rem;">Play</button>
            </div>
        </div>
    `,

    leaderboard: () => {
        const lb = Store.getLeaderboard();
        let listHTML = '';
        if(lb.length === 0) {
            listHTML = '<p style="text-align: center; color: var(--text-secondary);">No scores yet this week. Play a game to be the first!</p>';
        } else {
            listHTML = '<table style="width: 100%; border-collapse: collapse;">' +
                '<tr style="border-bottom: 2px solid var(--border-color); text-align: left;">' +
                '<th style="padding: 1rem;">Rank</th><th>Username</th><th>Wins</th><th>Points</th></tr>';
            
            lb.forEach((entry, idx) => {
                const badge = idx === 0 ? '👑' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '';
                listHTML += `
                    <tr style="border-bottom: 1px solid var(--border-color);">
                        <td style="padding: 1rem; font-weight: bold;">#${idx + 1} ${badge}</td>
                        <td style="font-weight: 500;">${entry.username}</td>
                        <td>${entry.winsCount}</td>
                        <td style="color: var(--primary-color); font-weight: bold;">${entry.weeklyPoints}</td>
                    </tr>
                `;
            });
            listHTML += '</table>';
        }

        return `
            <div class="section-header">
                <h2>Weekly Leaderboard</h2>
                <p>Resets every 7 days. Earn 100 points per win!</p>
            </div>
            <div class="card" style="max-width: 800px; margin: 0 auto;">
                ${listHTML}
            </div>
        `;
    },

    // GAME VIEWS
    game_tictactoe: () => `
        <div class="section-header">
            <h2>Tic Tac Toe</h2>
            <p>Beat the Computer. Win 100 Points.</p>
        </div>
        <div class="card" style="max-width: 400px; margin: 0 auto; text-align: center;">
            <div id="game-status" style="font-weight: bold; margin-bottom: 1rem; font-size: 1.2rem;">Your Turn (X)</div>
            <div id="tictactoe-board" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 1.5rem;">
                <!-- Cells generated in JS -->
            </div>
            <button class="btn btn-outline" id="restart-tictactoe">Restart Game</button>
        </div>
    `,

    game_rps: () => `
        <div class="section-header">
            <h2>Rock Paper Scissors</h2>
            <p>Beat the Computer. Win 100 Points.</p>
        </div>
        <div class="card" style="max-width: 500px; margin: 0 auto; text-align: center;">
            <div id="rps-status" style="font-weight: bold; margin-bottom: 2rem; font-size: 1.5rem;">Choose your weapon</div>
            <div style="display: flex; justify-content: center; gap: 1.5rem; margin-bottom: 2rem;">
                <button class="btn" style="font-size: 3rem; padding: 20px; border-radius: 50%;" onclick="Games.playRPS('rock')">✊</button>
                <button class="btn" style="font-size: 3rem; padding: 20px; border-radius: 50%;" onclick="Games.playRPS('paper')">✋</button>
                <button class="btn" style="font-size: 3rem; padding: 20px; border-radius: 50%;" onclick="Games.playRPS('scissors')">✌️</button>
            </div>
            <div id="rps-computer-choice" style="font-size: 2rem; min-height: 50px;"></div>
        </div>
    `,
    
    game_number: () => `
        <div class="section-header">
            <h2>Number Guessing</h2>
            <p>Guess the number between 1 and 50 in 5 tries. Win 100 Points.</p>
        </div>
        <div class="card" style="max-width: 400px; margin: 0 auto; text-align: center;">
            <div id="number-status" style="font-weight: bold; margin-bottom: 1.5rem; font-size: 1.2rem;">Enter your guess</div>
            <div style="margin-bottom: 1rem;">
                <input type="number" id="number-input" class="form-control" style="font-size: 1.5rem; text-align: center; max-width: 150px; display: inline-block;">
            </div>
            <button class="btn btn-primary" onclick="Games.playNumberGuess()">Submit Guess</button>
            <button class="btn btn-outline hidden" id="restart-number" onclick="Games.initNumberGuess()" style="margin-top:1rem;">Play Again</button>
        </div>
    `,
    
    game_memory: () => `
        <div class="section-header">
            <h2>Memory Match</h2>
            <p>Match all pairs. Win 100 Points.</p>
        </div>
        <div class="card" style="max-width: 500px; margin: 0 auto; text-align: center;">
             <div id="memory-status" style="font-weight: bold; margin-bottom: 1.5rem; font-size: 1.2rem;">Moves: 0</div>
             <div id="memory-board" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 1.5rem;">
                <!-- Cards generated in JS -->
             </div>
             <button class="btn btn-outline" onclick="Games.initMemory()">Restart Game</button>
        </div>
    `,
    
    game_reflex: () => `
        <div class="section-header">
            <h2>Reflex Click</h2>
            <p>Click the target 10 times under 8 seconds. Win 100 Points.</p>
        </div>
        <div class="card" style="max-width: 600px; margin: 0 auto; text-align: center;">
             <div style="display:flex; justify-content: space-between; margin-bottom:1rem; font-weight:bold; font-size:1.2rem;">
                <span id="reflex-score">Score: 0/10</span>
                <span id="reflex-time">Time: 8.0s</span>
             </div>
             <div id="reflex-area" style="position: relative; width: 100%; height: 300px; background: #eee; border-radius: var(--radius-sm); overflow: hidden; cursor: crosshair;">
                <div id="reflex-target" style="position: absolute; width: 50px; height: 50px; background: var(--primary-color); border-radius: 50%; display: none; transition: all 0.1s;"></div>
             </div>
             <button class="btn btn-primary" id="start-reflex" style="margin-top: 1.5rem;" onclick="Games.startReflex()">Start Game</button>
        </div>
    `,
    
    game_snake: () => `
        <div class="section-header">
            <h2>Snake Challenge</h2>
            <p>Reach a score of 10 to win 100 Points.</p>
        </div>
        <div class="card" style="max-width: 440px; margin: 0 auto; text-align: center;">
             <div id="snake-status" style="font-weight: bold; margin-bottom: 1rem; font-size: 1.2rem;">Score: 0 / 10</div>
             <canvas id="snake-canvas" width="400" height="400" style="background: #2D3436; border-radius: var(--radius-sm); margin: 0 auto; display: block; box-shadow: inset 0 0 10px rgba(0,0,0,0.5);"></canvas>
             <button class="btn btn-primary" id="start-snake" style="margin-top: 1.5rem;" onclick="Games.startSnake()">Start / Restart</button>
             <div style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.9rem;">Use Arrow Keys to move</div>
        </div>
    `
};

const Router = {
    root: null,
    routes: Object.keys(Views),
    
    init() {
        this.root = document.getElementById('app-root');
        
        // Listen to link clicks
        document.body.addEventListener('click', (e) => {
            if (e.target.matches('[data-link]')) {
                e.preventDefault();
                this.navigate(e.target.getAttribute('data-link'));
            }
        });

        // Initialize route based on hash or default to home
        const initialRoute = window.location.hash.replace('#', '') || 'home';
        this.navigate(initialRoute);
    },

    navigate(path) {
        if (!this.routes.includes(path)) path = 'home';
        
        // Check Auth Guards
        if (['dashboard', 'games', 'game_tictactoe', 'game_rps', 'game_number', 'game_memory', 'game_reflex', 'game_snake'].includes(path)) {
            if (!Auth.isAuthenticated()) {
                App.showError("You must be logged in to view this page.");
                return this.navigate('login');
            }
            if (!Auth.hasUsername() && path !== 'usernameSetup') {
                return this.navigate('usernameSetup');
            }
        }

        // Render View
        this.root.innerHTML = Views[path]();
        window.location.hash = path;
        
        // Post Render Initializations
        App.bindForms();
        
        if(path === 'game_tictactoe') Games.initTicTacToe();
        if(path === 'game_number') Games.initNumberGuess();
        if(path === 'game_memory') Games.initMemory();
        
        window.scrollTo(0, 0);
    }
};
