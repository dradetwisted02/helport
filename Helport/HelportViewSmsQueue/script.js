/* ============================================
   Helport View SMS Queue - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let queuedMessages = [
    { id: 1, time: 'Today, 12:00 PM', recipient: '+1234567890', message: 'Scheduled monthly system alert reminder.', origin: 'Schedule Message', status: 'Waiting' },
    { id: 2, time: 'Today, 12:30 PM', recipient: '+1987654321', message: 'API verification callback payload trigger.', origin: 'API Trigger', status: 'Processing' },
    { id: 3, time: 'Today, 01:00 PM', recipient: '+1555909281', message: 'Compose SMS bulk marketing dispatch broadcast.', origin: 'Compose Message', status: 'Waiting' },
    { id: 4, time: 'Today, 01:30 PM', recipient: '+1444982928', message: 'Email to SMS conversion trigger template dispatch.', origin: 'Email to SMS', status: 'Waiting' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderQueueTable();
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
            renderQueueTable();
        });
    }
}

/* ---------- Render Dashboard Counter Metrics ---------- */
function renderMetrics() {
    const totalEl = document.getElementById('dashTotal');
    const waitingEl = document.getElementById('dashWaiting');
    const procEl = document.getElementById('dashProcessing');

    const total = queuedMessages.length;
    const waiting = queuedMessages.filter(m => m.status === 'Waiting').length;
    const processing = queuedMessages.filter(m => m.status === 'Processing').length;

    if (totalEl) totalEl.textContent = total;
    if (waitingEl) waitingEl.textContent = waiting;
    if (procEl) procEl.textContent = processing;
}

/* ---------- Render Queue Table ---------- */
function renderQueueTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = queuedMessages.filter(m => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return m.recipient.toLowerCase().includes(query) || 
               m.message.toLowerCase().includes(query) ||
               m.origin.toLowerCase().includes(query) ||
               m.status.toLowerCase().includes(query);
    });

    renderMetrics();

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No queued messages found matching your search.</p>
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
            <tr id="queue-row-${m.id}">
                <td>${m.time}</td>
                <td style="font-weight: 600; color: #fff">${m.recipient}</td>
                <td title="${m.message}">${shortMsg}</td>
                <td>${m.origin}</td>
                <td><span class="status-badge ${statusClass}">${m.status}</span></td>
                <td>
                    <button class="table-action-btn cancel" onclick="cancelDispatch(${m.id})" title="Cancel Outbound Dispatch">
                        <svg viewBox="0 0 24 24" stroke="currentColor">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/* ---------- Dispatch Actions ---------- */
window.cancelDispatch = function(id) {
    if (confirm('Are you sure you want to cancel this scheduled SMS dispatch? Credits allocated for this message will be refunded immediately.')) {
        queuedMessages = queuedMessages.filter(m => m.id !== id);
        renderQueueTable();
    }
};
