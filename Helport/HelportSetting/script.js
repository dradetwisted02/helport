/* ============================================
   Helport Setting (Manage Sender ID) - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let senderIds = [
    { id: 1, senderId: 'Helport', type: 'Alphanumeric', status: 'Approved', dateCreated: '2026-06-25' },
    { id: 2, senderId: 'PromoSMS', type: 'Alphanumeric', status: 'Approved', dateCreated: '2026-07-02' },
    { id: 3, senderId: 'VerifyCode', type: 'Alphanumeric', status: 'Pending', dateCreated: '2026-07-05' },
    { id: 4, senderId: 'Notify', type: 'Alphanumeric', status: 'Rejected', dateCreated: '2026-06-20' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderSenderTable();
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
            renderSenderTable();
        });
    }
}

/* ---------- Render Sender IDs Table ---------- */
function renderSenderTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = senderIds.filter(s => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return s.senderId.toLowerCase().includes(query) || 
               s.status.toLowerCase().includes(query) ||
               s.type.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No Sender IDs found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(s => {
        const statusClass = s.status.toLowerCase();
        const rowHTML = `
            <tr id="sender-row-${s.id}">
                <td style="font-weight: 600; font-family: 'Orbitron', monospace; color: ${s.status === 'Approved' ? 'var(--primary-cyan)' : '#fff'}">${s.senderId}</td>
                <td>${s.type}</td>
                <td><span class="status-badge ${statusClass}">${s.status}</span></td>
                <td>${s.dateCreated}</td>
                <td>
                    <button class="table-action-btn delete" onclick="deleteSender(${s.id})" title="Delete Sender ID">
                        <svg viewBox="0 0 24 24" stroke="currentColor">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            <line x1="10" y1="11" x2="10" y2="17"/>
                            <line x1="14" y1="11" x2="14" y2="17"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/* ---------- Global Settings Actions ---------- */
window.requestSenderId = function() {
    const senderVal = prompt('Enter Requested Sender ID: (Alphanumeric, Max 11 characters)');
    if (!senderVal) return;

    const trimmed = senderVal.trim();
    if (trimmed.length > 11) {
        alert('Error: Sender ID exceeds maximum limit of 11 characters.');
        return;
    }

    const useCase = prompt('Explain requested Sender ID Use Case: (e.g. OTP delivery, Marketing alerts)');
    if (!useCase) return;

    const newRecord = {
        id: Date.now(),
        senderId: trimmed,
        type: 'Alphanumeric',
        status: 'Pending',
        dateCreated: new Date().toISOString().split('T')[0]
    };

    senderIds.unshift(newRecord);
    renderSenderTable();
    alert(`Sender ID request for "${trimmed}" submitted successfully! Approvals typically complete within 24 hours.`);
};

window.deleteSender = function(id) {
    if (confirm('Are you sure you want to delete this Sender ID registration?')) {
        senderIds = senderIds.filter(s => s.id !== id);
        renderSenderTable();
    }
};
