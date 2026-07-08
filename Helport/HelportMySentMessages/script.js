/* ============================================
   Helport My Sent Messages - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let sentMessages = [
    { id: 1, time: 'Today, 11:15 AM', recipient: '+1333829288', message: 'Monthly invoice update summary notification.', parts: 1, cost: 0.015, status: 'Pending' },
    { id: 2, time: 'Today, 11:05 AM', recipient: '+1234567890', message: 'Your OTP verification code is 8920.', parts: 1, cost: 0.015, status: 'Delivered' },
    { id: 3, time: 'Today, 10:45 AM', recipient: '+1987654321', message: 'Marketing campaign alert: Buy one get one free!', parts: 2, cost: 0.030, status: 'Delivered' },
    { id: 4, time: 'Yesterday, 03:20 PM', recipient: '+1555019922', message: 'Appointment reminder for tomorrow at 2:00 PM.', parts: 1, cost: 0.015, status: 'Delivered' },
    { id: 5, time: 'Yesterday, 01:10 PM', recipient: '+1444920111', message: 'Security alert: New login detected from unknown location.', parts: 1, cost: 0.015, status: 'Failed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderSentTable();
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

/* ---------- Search Controls ---------- */
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderSentTable();
        });
    }
}

/* ---------- Render Sent Messages Table ---------- */
function renderSentTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = sentMessages.filter(m => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return m.recipient.toLowerCase().includes(query) || 
               m.message.toLowerCase().includes(query) ||
               m.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No messages found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(m => {
        const statusClass = m.status.toLowerCase();
        const shortMsg = m.message.length > 50 ? m.message.substring(0, 47) + '...' : m.message;
        
        const rowHTML = `
            <tr>
                <td>${m.time}</td>
                <td style="font-weight: 600; color: #fff">${m.recipient}</td>
                <td title="${m.message}">${shortMsg}</td>
                <td>${m.parts}</td>
                <td style="font-family: monospace; color: var(--primary-cyan); font-weight: 600;">$${m.cost.toFixed(3)}</td>
                <td><span class="status-badge ${statusClass}">${m.status}</span></td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}
