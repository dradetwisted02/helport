/* ============================================
   Helport Email to SMS - Functionality
   Separated logic file for maintainability
   ============================================ */

// Mock Email Gateway logs
let gatewayLogs = [
    {
        id: 1,
        time: 'Today, 10:14 AM',
        from: 'yourusername@helport.com',
        to: '+1234567890',
        content: 'Hey John, this is an automated email-to-SMS test.',
        status: 'Sent'
    },
    {
        id: 2,
        time: 'Yesterday, 04:30 PM',
        from: 'yourusername@helport.com',
        to: '+1987654321',
        content: 'Reminder: your appointment is scheduled tomorrow.',
        status: 'Sent'
    },
    {
        id: 3,
        time: '2026-07-03, 11:20 AM',
        from: 'guest@unauthorized.com',
        to: '+1555000111',
        content: 'Unauthorized test alert message.',
        status: 'Failed'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initCopyToken();
    initSettingsForm();
    renderLogs();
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

/* ---------- Copy Security Token Trigger ---------- */
function initCopyToken() {
    const copyBtn = document.getElementById('btnCopyToken');
    const tokenInput = document.getElementById('gatewayKey');

    if (copyBtn && tokenInput) {
        copyBtn.addEventListener('click', () => {
            // Select field text
            tokenInput.select();
            tokenInput.setSelectionRange(0, 99999); // Mobile compatibility

            try {
                // Copy to clipboard
                navigator.clipboard.writeText(tokenInput.value);
                
                // Visual indicator feedback
                const origText = copyBtn.textContent;
                copyBtn.textContent = 'Copied!';
                copyBtn.style.color = 'var(--accent-green)';
                copyBtn.style.borderColor = 'var(--accent-green)';
                
                setTimeout(() => {
                    copyBtn.textContent = origText;
                    copyBtn.style.color = '';
                    copyBtn.style.borderColor = '';
                }, 2000);
            } catch (err) {
                alert('Failed to copy. Please manually select and copy the key.');
            }
        });
    }
}

/* ---------- Form Submit Save handler ---------- */
function initSettingsForm() {
    const form = document.getElementById('emailGatewayForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('authorizedEmail').value.trim();
            const recipient = document.getElementById('defaultRecipient').value.trim();
            const ip = document.getElementById('whitelistedIp').value.trim();

            // Simulate save success
            alert('Email-to-SMS Gateway settings updated successfully!');
            console.log('Saved settings:', { email, recipient, ip });
        });
    }
}

/* ---------- Render logs table ---------- */
function renderLogs() {
    const tableBody = document.getElementById('tableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    gatewayLogs.forEach(log => {
        const badgeClass = log.status.toLowerCase();
        // Truncate long emails in preview
        const shortContent = log.content.length > 50 ? log.content.substring(0, 47) + '...' : log.content;

        const rowHTML = `
            <tr>
                <td>${log.time}</td>
                <td title="${log.from}">${log.from}</td>
                <td>${log.to}</td>
                <td title="${log.content}">${shortContent}</td>
                <td><span class="status-badge ${badgeClass}">${log.status}</span></td>
            </tr>
        `;
        tableBody.insertAdjacentHTML('beforeend', rowHTML);
    });
}
