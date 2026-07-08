/* ============================================
   Helport Manage Poll - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let polls = [
    { id: 1, question: 'Customer Satisfaction Q2', details: 'How would you rate our SMS service? Reply 1-5.', votes: 4200, status: 'Active' },
    { id: 2, question: 'Preferred Feature Survey', details: 'Reply A for Inbox, B for Templates, C for Senders.', votes: 850, status: 'Active' },
    { id: 3, question: 'Event Date Poll', details: 'Vote for next seminar: A: Oct 1, B: Oct 8.', votes: 320, status: 'Closed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderPollTable();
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
            renderPollTable();
        });
    }
}

/* ---------- Render Poll Table ---------- */
function renderPollTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = polls.filter(p => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return p.question.toLowerCase().includes(query) || 
               p.details.toLowerCase().includes(query) ||
               p.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No polls found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(p => {
        const statusClass = p.status.toLowerCase();
        const shortDetails = p.details.length > 50 ? p.details.substring(0, 47) + '...' : p.details;
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff">${p.question}</td>
                <td title="${p.details}">${shortDetails}</td>
                <td style="font-family: monospace;">${p.votes.toLocaleString()} Votes</td>
                <td><span class="status-badge ${statusClass}" onclick="toggleStatus(${p.id})">${p.status}</span></td>
                <td>
                    <button class="table-action-btn delete" onclick="deletePoll(${p.id})" title="Delete Poll">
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

/* ---------- Poll Actions ---------- */
window.addPoll = function() {
    const question = prompt('Enter Poll Question title:');
    if (!question) return;
    
    const details = prompt('Enter Poll response instructions SMS content:');
    if (!details) return;

    const newPoll = {
        id: Date.now(),
        question: question,
        details: details,
        votes: 0,
        status: 'Active'
    };

    polls.unshift(newPoll);
    renderPollTable();
};

window.toggleStatus = function(id) {
    polls = polls.map(p => {
        if (p.id === id) {
            p.status = p.status === 'Active' ? 'Closed' : 'Active';
        }
        return p;
    });
    renderPollTable();
};

window.deletePoll = function(id) {
    if (confirm('Are you sure you want to delete this poll campaign? All voting data will be deleted permanently.')) {
        polls = polls.filter(p => p.id !== id);
        renderPollTable();
    }
};
