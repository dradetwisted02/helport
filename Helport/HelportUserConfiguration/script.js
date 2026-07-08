/* ============================================
   Helport User Configuration - Functionality
   Separated logic file for maintainability
   ============================================ */

const docCodeSnippets = {
    curl: `curl -X POST "https://api.helport.com/v1/sms/send" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer hp_api_client_829c394d1b82" \\
  -d '{
    "to": "+1234567890",
    "sender_id": "Helport",
    "message": "Hello World!"
  }'`,
    node: `const axios = require('axios');

axios.post('https://api.helport.com/v1/sms/send', {
    to: '+1234567890',
    sender_id: 'Helport',
    message: 'Hello World!'
}, {
    headers: {
        'Authorization': 'Bearer hp_api_client_829c394d1b82',
        'Content-Type': 'application/json'
    }
})
.then(res => console.log('SMS sent:', res.data))
.catch(err => console.error('Error:', err.message));`,
    python: `import requests

url = "https://api.helport.com/v1/sms/send"
headers = {
    "Authorization": "Bearer hp_api_client_829c394d1b82",
    "Content-Type": "application/json"
}
payload = {
    "to": "+1234567890",
    "sender_id": "Helport",
    "message": "Hello World!"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`
};

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initApiKeyActions();
    initDocTabs();
    initSettingsForm();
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

/* ---------- API Keys Toggle & Regens ---------- */
function initApiKeyActions() {
    const apiSecretInput = document.getElementById('confApiSecret');
    const toggleBtn = document.getElementById('btnToggleSecret');
    const regenBtn = document.getElementById('btnRegenSecret');

    if (toggleBtn && apiSecretInput) {
        toggleBtn.addEventListener('click', () => {
            if (apiSecretInput.type === 'password') {
                apiSecretInput.type = 'text';
                toggleBtn.textContent = 'Hide';
            } else {
                apiSecretInput.type = 'password';
                toggleBtn.textContent = 'Show';
            }
        });
    }

    if (regenBtn && apiSecretInput) {
        regenBtn.addEventListener('click', () => {
            if (confirm('Generating a new API Secret Key will invalidate your current key immediately. Are you sure?')) {
                // Generate a random mock hex token
                const randomHex = Array.from({length: 14}, () => Math.floor(Math.random()*16).toString(16)).join('');
                apiSecretInput.value = `hp_api_sec_${randomHex}`;
                apiSecretInput.type = 'text';
                if (toggleBtn) toggleBtn.textContent = 'Hide';
                alert('New API Secret Key generated successfully!');
            }
        });
    }
}

/* ---------- API Docs Snippet Switching ---------- */
function initDocTabs() {
    const tabs = document.querySelectorAll('.doc-tab');
    const codeElement = document.getElementById('docCode');
    const copyBtn = document.getElementById('btnCopyCode');

    if (!codeElement) return;

    // Set initial text
    codeElement.textContent = docCodeSnippets.curl;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const lang = tab.getAttribute('data-lang');
            codeElement.textContent = docCodeSnippets[lang];
        });
    });

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            try {
                navigator.clipboard.writeText(codeElement.textContent);
                
                const origText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                copyBtn.style.color = 'var(--accent-green)';
                
                setTimeout(() => {
                    copyBtn.textContent = origText;
                    copyBtn.style.color = '';
                }, 2000);
            } catch (err) {
                alert('Failed to copy code snippet.');
            }
        });
    }
}

/* ---------- Save form configuration submit ---------- */
function initSettingsForm() {
    const form = document.getElementById('userConfigForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = document.getElementById('confUsername').value.trim();
            const phone = document.getElementById('confPhone').value.trim();
            const email = document.getElementById('confEmail').value.trim();
            const callback = document.getElementById('confCallback').value.trim();

            // Update sub-header layout values locally
            const subHeaderName = document.getElementById('userMetaName');
            const subHeaderPhone = document.getElementById('userMetaPhone');
            
            if (subHeaderName) subHeaderName.textContent = username;
            if (subHeaderPhone) subHeaderPhone.textContent = phone;

            alert('Account and API configurations updated successfully!');
            console.log('Saved config:', { username, phone, email, callback });
        });
    }
}
