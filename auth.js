// auth.js - Authentication Logic

const Auth = {
    generateId() {
        return 'user_' + Math.random().toString(36).substr(2, 9);
    },

    register(mobileNumber, password, confirmPassword) {
        if (!mobileNumber || !password) {
            return { success: false, message: "All fields are required." };
        }
        if (password !== confirmPassword) {
            return { success: false, message: "Passwords do not match." };
        }
        
        // Check if mobile number already exists
        const existing = Store.getUserByMobile(mobileNumber);
        if (existing) {
            return { success: false, message: "Mobile number already registered." };
        }

        const newUser = {
            uid: this.generateId(),
            mobileNumber,
            password, // In a real app, hash this!
            username: '', // Must be set up next
            totalPoints: 0,
            totalWins: 0,
            joinDate: new Date().toISOString(),
            role: 'user'
        };

        Store.addUser(newUser);
        Store.setCurrentUser(newUser); // Auto login
        return { success: true };
    },

    login(mobileNumber, password) {
        const user = Store.getUserByMobile(mobileNumber);
        if (!user || user.password !== password) {
            return { success: false, message: "Invalid mobile number or password." };
        }
        
        Store.setCurrentUser(user);
        return { success: true, needsUsername: !user.username };
    },

    setupUsername(username) {
        const currentUser = Store.getCurrentUser();
        if (!currentUser) return { success: false, message: "Not logged in." };

        // Validation rules
        const reservedWords = ['admin', 'support', 'system', 'root', 'null', 'undefined'];
        const cleanUsername = username.trim().toLowerCase();

        if (cleanUsername.length < 3) {
            return { success: false, message: "Username must be at least 3 characters." };
        }
        if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
            return { success: false, message: "Only letters, numbers, and underscores allowed." };
        }
        if (reservedWords.includes(cleanUsername)) {
            return { success: false, message: "This username is reserved." };
        }

        const existing = Store.getUserByUsername(cleanUsername);
        if (existing && existing.uid !== currentUser.uid) {
            return { success: false, message: "Username already taken." };
        }

        Store.updateUser(currentUser.uid, { username: cleanUsername });
        return { success: true };
    },

    logout() {
        Store.logout();
    },

    isAuthenticated() {
        return !!Store.getCurrentUser();
    },

    hasUsername() {
        const user = Store.getCurrentUser();
        return user && !!user.username;
    }
};
