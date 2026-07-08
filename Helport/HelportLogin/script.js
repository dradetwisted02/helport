/* ============================================
   Helport Login Page - Functionality
   Separated logic file for maintainability
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initPasswordToggle();
    initLoginForm();
});

/* ---------- Background Particles ---------- */
function initParticles() {
    const container = document.getElementById('bgParticles');
    if (!container) return;

    const PARTICLE_COUNT = 25;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle = document.createElement('span');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = (60 + Math.random() * 40) + '%';
        particle.style.animationDuration = (4 + Math.random() * 8) + 's';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.width = particle.style.height = (2 + Math.random() * 3) + 'px';
        container.appendChild(particle);
    }
}

/* ---------- Password Visibility Toggle ---------- */
function initPasswordToggle() {
    const toggleBtn = document.getElementById('passwordToggle');
    const passwordInput = document.getElementById('passwordInput');
    if (!toggleBtn || !passwordInput) return;

    toggleBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';

        // Update icon
        toggleBtn.innerHTML = isPassword ? getEyeOffIcon() : getEyeIcon();
        toggleBtn.setAttribute('aria-label',
            isPassword ? 'Hide password' : 'Show password'
        );
    });
}

/* ---------- Login Form Submission ---------- */
function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', handleLogin);
}

async function handleLogin(event) {
    event.preventDefault();

    const form = event.target;
    const usernameInput = document.getElementById('usernameInput');
    const passwordInput = document.getElementById('passwordInput');
    const loginBtn = document.getElementById('loginBtn');
    const errorMsg = document.getElementById('errorMessage');

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Clear previous errors
    clearError(errorMsg);

    // Client-side validation
    if (!username) {
        showError(errorMsg, 'Please enter your username or e-mail.');
        usernameInput.focus();
        return;
    }

    if (!password) {
        showError(errorMsg, 'Please enter your password.');
        passwordInput.focus();
        return;
    }

    // Show loading state
    setLoading(loginBtn, true);
 
    try {
        const response = await fetch('login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
 
        const data = await response.json();
 
        if (!response.ok) {
            throw new Error(data.message || 'Login failed.');
        }
 
        // Redirect on success
        window.location.href = data.redirectUrl || '../HelportHomepage/index.html';
 
    } catch (error) {
        showError(errorMsg, error.message || 'Login failed. Please try again.');
        setLoading(loginBtn, false);
    }
}

/* ---------- UI Helper Functions ---------- */
function showError(element, message) {
    if (!element) return;
    element.textContent = message;
    element.classList.add('visible');
}

function clearError(element) {
    if (!element) return;
    element.textContent = '';
    element.classList.remove('visible');
}

function setLoading(button, isLoading) {
    if (!button) return;
    if (isLoading) {
        button.classList.add('loading');
    } else {
        button.classList.remove('loading');
    }
}

/* ---------- SVG Icons ---------- */
function getEyeIcon() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
    </svg>`;
}

function getEyeOffIcon() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
        <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>`;
}
