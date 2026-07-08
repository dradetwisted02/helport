/* ============================================
   Helport Manage Sync - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let connections = [
    { id: 1, name: 'HubSpot Opt-in Contacts', type: 'HubSpot API', time: 'Today, 10:45 AM', status: 'Active' },
    { id: 2, name: 'Mailchimp SMS Newsletter', type: 'Mailchimp API', time: 'Yesterday, 03:30 PM', status: 'Active' },
    { id: 3, name: 'Salesforce Leads Phone Sync', type: 'Salesforce API', time: 'Never', status: 'Inactive' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderSyncTable();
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
            renderSyncTable();
        });
    }
}

/* ---------- Render Sync Table ---------- */
function renderSyncTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = connections.filter(c => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return c.name.toLowerCase().includes(query) || 
               c.type.toLowerCase().includes(query) ||
               c.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No sync configurations found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(c => {
        const statusClass = c.status.toLowerCase();
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff">${c.name}</td>
                <td>${c.type}</td>
                <td>${c.time}</td>
                <td><span class="status-badge ${statusClass}" onclick="toggleStatus(${c.id})">${c.status}</span></td>
                <td>
                    <button class="table-action-btn sync" onclick="triggerSync(${c.id}, '${c.name}')" title="Sync Connections Now" style="margin-right: 8px;">
                        <svg viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/>
                        </svg>
                    </button>
                    <button class="table-action-btn delete" onclick="deleteConnection(${c.id})" title="Delete Connection">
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

/* ---------- Sync Actions ---------- */
window.addConnection = function() {
    const name = prompt('Enter Sync Connection title:');
    if (!name) return;
    
    const type = prompt('Enter Target CRM API Type (e.g. HubSpot API, Zoho CRM):');
    if (!type) return;

    const newConn = {
        id: Date.now(),
        name: name,
        type: type,
        time: 'Never',
        status: 'Active'
    };

    connections.unshift(newConn);
    renderSyncTable();
};

window.toggleStatus = function(id) {
    connections = connections.map(c => {
        if (c.id === id) {
            c.status = c.status === 'Active' ? 'Inactive' : 'Active';
        }
        return c;
    });
    renderSyncTable();
};

window.triggerSync = function(id, name) {
    alert(`Manually synchronizing contact logs with platform "${name}"... Sync completed successfully.`);
    connections = connections.map(c => {
        if (c.id === id) {
            c.time = new Date().toLocaleTimeString() + ' (Just Now)';
        }
        return c;
    });
    renderSyncTable();
};

window.deleteConnection = function(id) {
    if (confirm('Are you sure you want to remove this sync connection? External sync integrations will be stopped immediately.')) {
        connections = connections.filter(c => c.id !== id);
        renderSyncTable();
    }
};
