/* ============================================
   Helport Manage Auto Reply - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let rules = [
    { id: 1, keyword: 'HELP', type: 'Exact Match', reply: 'Thanks for reaching out! Text BAL to check balance, or SUPPORT to contact an agent.', status: 'Active' },
    { id: 2, keyword: 'BAL', type: 'Contains', reply: 'Your active balance is $128.50.', status: 'Active' },
    { id: 3, keyword: 'PROMO', type: 'Exact Match', reply: 'Get 10% off your next purchase using code WELCOME10!', status: 'Inactive' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderRulesTable();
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
            renderRulesTable();
        });
    }
}

/* ---------- Render Rules Table ---------- */
function renderRulesTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = rules.filter(r => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return r.keyword.toLowerCase().includes(query) || 
               r.reply.toLowerCase().includes(query) ||
               r.type.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No auto-reply rules found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(r => {
        const statusClass = r.status.toLowerCase();
        const shortReply = r.reply.length > 60 ? r.reply.substring(0, 57) + '...' : r.reply;
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff; font-family: monospace;">${r.keyword}</td>
                <td>${r.type}</td>
                <td title="${r.reply}">${shortReply}</td>
                <td><span class="status-badge ${statusClass}" onclick="toggleStatus(${r.id})">${r.status}</span></td>
                <td>
                    <button class="table-action-btn delete" onclick="deleteRule(${r.id})" title="Delete Rule">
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

/* ---------- Rule Actions ---------- */
window.addRule = function() {
    const kw = prompt('Enter Auto-Reply trigger keyword:');
    if (!kw) return;
    
    const reply = prompt('Enter response SMS content:');
    if (!reply) return;

    const type = confirm('Trigger type: Click OK for Exact Match, Cancel for Contains Match.') ? 'Exact Match' : 'Contains';

    const newRule = {
        id: Date.now(),
        keyword: kw.toUpperCase().trim(),
        type: type,
        reply: reply,
        status: 'Active'
    };

    rules.unshift(newRule);
    renderRulesTable();
};

window.toggleStatus = function(id) {
    rules = rules.map(r => {
        if (r.id === id) {
            r.status = r.status === 'Active' ? 'Inactive' : 'Active';
        }
        return r;
    });
    renderRulesTable();
};

window.deleteRule = function(id) {
    if (confirm('Are you sure you want to delete this auto-reply rule?')) {
        rules = rules.filter(r => r.id !== id);
        renderRulesTable();
    }
};
