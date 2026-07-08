/* ============================================
   Helport Preferences Page - Functionality
   Separated logic file for maintainability
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initFormSubmit();
});

/* ---------- Background Particles ---------- */
function initParticles() {
    const container = document.getElementById('bgParticles');
    if (!container) return;

    const PARTICLE_COUNT = 20;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle = document.createElement('span');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = (60 + Math.random() * 40) + '%';
        particle.style.animationDuration = (5 + Math.random() * 7) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particle.style.width = particle.style.height = (2 + Math.random() * 2) + 'px';
        container.appendChild(particle);
    }
}

/* ---------- Save Form Submission ---------- */
function initFormSubmit() {
    const form = document.getElementById('preferencesForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract values
            const language = document.getElementById('prefLanguage').value;
            const timezone = document.getElementById('prefTimezone').value;
            const senderId = document.getElementById('prefSender').value.trim();
            
            const alertThreshold = document.getElementById('alertThreshold').checked;
            const unicodeDetect = document.getElementById('unicodeDetect').checked;
            
            const alertCredit = document.getElementById('alertCredit').checked;
            const dailyReport = document.getElementById('dailyReport').checked;

            // Save to local storage for persistence across pages
            const config = {
                language,
                timezone,
                senderId,
                alertThreshold,
                unicodeDetect,
                alertCredit,
                dailyReport
            };

            localStorage.setItem('helport_user_preferences', JSON.stringify(config));
            alert('System Preferences saved successfully!');
            console.log('Saved preferences config:', config);
        });
    }

    // Load initial values if available in localStorage
    loadSavedPreferences();
}

function loadSavedPreferences() {
    const saved = localStorage.getItem('helport_user_preferences');
    if (!saved) return;

    try {
        const config = JSON.parse(saved);
        
        if (config.language) document.getElementById('prefLanguage').value = config.language;
        if (config.timezone) document.getElementById('prefTimezone').value = config.timezone;
        if (config.senderId) document.getElementById('prefSender').value = config.senderId;
        
        document.getElementById('alertThreshold').checked = !!config.alertThreshold;
        document.getElementById('unicodeDetect').checked = !!config.unicodeDetect;
        
        document.getElementById('alertCredit').checked = !!config.alertCredit;
        document.getElementById('dailyReport').checked = !!config.dailyReport;
    } catch(err) {
        console.error('Error loading user preferences:', err);
    }
}
