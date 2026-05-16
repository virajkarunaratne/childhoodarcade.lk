// app.js - Main Application Logic

const App = {
    init() {
        this.bindEvents();
        Router.init();
        this.updateUI();
    },

    bindEvents() {
        // Mobile Menu Toggle
        const menuBtn = document.querySelector('.mobile-menu-btn');
        const navLinks = document.querySelector('.nav-links');
        const authBtns = document.querySelector('.auth-buttons');
        
        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0';
                navLinks.style.right = '0';
                navLinks.style.background = 'white';
                navLinks.style.padding = '1rem';
                navLinks.style.boxShadow = 'var(--shadow-md)';
            });
        }

        // Global Logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                Auth.logout();
                this.updateUI();
                Router.navigate('home');
            });
        }
    },

    bindForms() {
        // Login Form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.onsubmit = (e) => {
                e.preventDefault();
                const mobile = document.getElementById('login-mobile').value;
                const pwd = document.getElementById('login-password').value;
                const err = document.getElementById('login-error');
                
                const res = Auth.login(mobile, pwd);
                if (res.success) {
                    this.updateUI();
                    if (res.needsUsername) Router.navigate('usernameSetup');
                    else Router.navigate('dashboard');
                } else {
                    err.innerText = res.message;
                    err.style.display = 'block';
                }
            };
        }

        // Register Form
        const regForm = document.getElementById('register-form');
        if (regForm) {
            regForm.onsubmit = (e) => {
                e.preventDefault();
                const mobile = document.getElementById('reg-mobile').value;
                const pwd = document.getElementById('reg-password').value;
                const confirm = document.getElementById('reg-confirm').value;
                const err = document.getElementById('reg-error');
                
                const res = Auth.register(mobile, pwd, confirm);
                if (res.success) {
                    this.updateUI();
                    Router.navigate('usernameSetup');
                } else {
                    err.innerText = res.message;
                    err.style.display = 'block';
                }
            };
        }

        // Username Setup Form
        const userForm = document.getElementById('username-form');
        if (userForm) {
            userForm.onsubmit = (e) => {
                e.preventDefault();
                const username = document.getElementById('setup-username').value;
                const err = document.getElementById('username-error');
                
                const res = Auth.setupUsername(username);
                if (res.success) {
                    this.updateUI();
                    Router.navigate('dashboard');
                } else {
                    err.innerText = res.message;
                    err.style.display = 'block';
                }
            };
        }
    },

    updateUI() {
        const authContainer = document.getElementById('auth-container');
        const userMenu = document.getElementById('user-menu');
        const user = Store.getCurrentUser();

        if (user) {
            if (authContainer) authContainer.classList.add('hidden');
            if (userMenu) {
                userMenu.classList.remove('hidden');
                document.getElementById('nav-points').innerText = user.totalPoints || 0;
            }
        } else {
            if (authContainer) authContainer.classList.remove('hidden');
            if (userMenu) userMenu.classList.add('hidden');
        }
    },

    deleteAccount() {
        const user = Store.getCurrentUser();
        if(!user) return;
        
        if(confirm("Are you sure you want to delete your account? This action cannot be undone and you will lose all your points.")) {
            Store.deleteUser(user.uid);
            Auth.logout();
            this.updateUI();
            Router.navigate('home');
            alert("Account deleted successfully.");
        }
    },
    
    togglePassword(inputId) {
        const input = document.getElementById(inputId);
        if (input) {
            if (input.type === "password") {
                input.type = "text";
            } else {
                input.type = "password";
            }
        }
    },

    forgotPassword() {
        const mobile = prompt("Please enter your registered mobile number to reset your password:");
        if (mobile) {
            const user = Store.getUserByMobile(mobile);
            if (user) {
                alert("For this MVP, your password is: " + user.password);
            } else {
                alert("No account found with that mobile number.");
            }
        }
    },
    
    showError(msg) {
        alert(msg); // simple alert for MVP, can be replaced with a toast
    }
};

// Start App when DOM is loaded
document.addEventListener('DOMContentLoaded', () => App.init());
