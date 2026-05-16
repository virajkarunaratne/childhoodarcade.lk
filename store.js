// store.js - Mock Database using LocalStorage

const Store = {
    init() {
        if (!localStorage.getItem('ca_users')) {
            localStorage.setItem('ca_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('ca_leaderboard')) {
            localStorage.setItem('ca_leaderboard', JSON.stringify([]));
        }
        if (!localStorage.getItem('ca_hall_of_fame')) {
            localStorage.setItem('ca_hall_of_fame', JSON.stringify([]));
        }
        // Initialize an admin user for testing
        this.createAdmin();
    },

    createAdmin() {
        const users = this.getUsers();
        if (!users.find(u => u.username === 'admin')) {
            users.push({
                uid: 'admin_1',
                mobileNumber: '0000000000',
                password: 'admin', // In real app, hashed
                username: 'admin',
                totalPoints: 5000,
                totalWins: 50,
                joinDate: new Date().toISOString(),
                role: 'admin'
            });
            localStorage.setItem('ca_users', JSON.stringify(users));
        }
    },

    getUsers() {
        return JSON.parse(localStorage.getItem('ca_users')) || [];
    },

    getUserByMobile(mobile) {
        return this.getUsers().find(u => u.mobileNumber === mobile);
    },

    getUserByUsername(username) {
        return this.getUsers().find(u => u.username.toLowerCase() === username.toLowerCase());
    },

    getUserById(uid) {
        return this.getUsers().find(u => u.uid === uid);
    },

    addUser(user) {
        const users = this.getUsers();
        users.push(user);
        localStorage.setItem('ca_users', JSON.stringify(users));
    },

    updateUser(uid, updates) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.uid === uid);
        if (index !== -1) {
            users[index] = { ...users[index], ...updates };
            localStorage.setItem('ca_users', JSON.stringify(users));
            
            // Also update current session if it's the logged-in user
            const currentSession = this.getCurrentUser();
            if (currentSession && currentSession.uid === uid) {
                this.setCurrentUser(users[index]);
            }
            this.updateLeaderboard(uid, updates.totalPoints, updates.totalWins, users[index].username);
        }
    },

    deleteUser(uid) {
        const users = this.getUsers();
        const filtered = users.filter(u => u.uid !== uid);
        localStorage.setItem('ca_users', JSON.stringify(filtered));
        
        // Remove from leaderboard
        const lb = this.getLeaderboard();
        const lbFiltered = lb.filter(l => l.userId !== uid);
        localStorage.setItem('ca_leaderboard', JSON.stringify(lbFiltered));
    },

    setCurrentUser(user) {
        localStorage.setItem('ca_current_user', JSON.stringify(user));
    },

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('ca_current_user'));
    },

    logout() {
        localStorage.removeItem('ca_current_user');
    },

    getLeaderboard() {
        return JSON.parse(localStorage.getItem('ca_leaderboard')) || [];
    },

    updateLeaderboard(userId, points, wins, username) {
        let lb = this.getLeaderboard();
        let entry = lb.find(l => l.userId === userId);
        
        if (entry) {
            entry.weeklyPoints = points;
            entry.winsCount = wins;
        } else {
            lb.push({
                userId,
                username,
                weeklyPoints: points,
                winsCount: wins,
                weekStartDate: new Date().toISOString()
            });
        }
        
        // Sort descending by points
        lb.sort((a, b) => b.weeklyPoints - a.weeklyPoints);
        localStorage.setItem('ca_leaderboard', JSON.stringify(lb));
    },

    addWin(userId, points = 100) {
        const user = this.getUserById(userId);
        if (user) {
            this.updateUser(userId, {
                totalPoints: (user.totalPoints || 0) + points,
                totalWins: (user.totalWins || 0) + 1
            });
            return true;
        }
        return false;
    }
};

// Initialize store on load
Store.init();
