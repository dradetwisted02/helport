/* ============================================
   Helport Manage Subscriber - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let subscribers = [
    { id: 1, phone: '+1234567890', source: 'SMS Keyword (HELP)', time: '2026-07-06, 09:30 AM', status: 'Subscribed' },
    { id: 2, phone: '+1987654321', source: 'Web Form opt-in', time: '2026-07-05, 04:15 PM', status: 'Subscribed' },
    { id: 3, phone: '+1555019922', source: 'API Import', time: '2026-07-02, 11:10 AM', status: 'Unsubscribed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderSubscriberTable();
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
            renderSubscriberTable();
        });
    }
}

/* ---------- Render Subscriber Table ---------- */
function renderSubscriberTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = subscribers.filter(s => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return s.phone.toLowerCase().includes(query) || 
               s.source.toLowerCase().includes(query) ||
               s.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No subscribers found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(s => {
        const statusClass = s.status.toLowerCase();
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff; font-family: monospace;">${s.phone}</td>
                <td>${s.source}</td>
                <td>${s.time}</td>
                <td><span class="status-badge ${statusClass}" onclick="toggleStatus(${s.id})">${s.status}</span></td>
                <td>
                    <button class="table-action-btn delete" onclick="deleteSubscriber(${s.id})" title="Delete Subscriber">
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

/* ---------- Subscriber Actions ---------- */
window.addSubscriber = function() {
    const phone = prompt('Enter Subscriber phone number:');
    if (!phone) return;
    
    const source = prompt('Enter registration source (e.g. Web form, API import):');
    if (!source) return;

    const newSub = {
        id: Date.now(),
        phone: phone.trim(),
        source: source.trim(),
        time: new Date().toLocaleString(),
        status: 'Subscribed'
    };

    subscribers.unshift(newSub);
    renderSubscriberTable();
};

window.toggleStatus = function(id) {
    subscribers = subscribers.map(s => {
        if (s.id === id) {
            s.status = s.status === 'Subscribed' ? 'Unsubscribed' : 'Subscribed';
        }
        return s;
    });
    renderSubscriberTable();
};

window.deleteSubscriber = function(id) {
    if (confirm('Are you sure you want to delete this subscriber?')) {
        subscribers = subscribers.filter(s => s.id !== id);
        renderSubscriberTable();
    }
};
