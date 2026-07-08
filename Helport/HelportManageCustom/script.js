/* ============================================
   Helport Manage Custom - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let customIntegrations = [
    { id: 1, name: 'Slack Delivery Alerts Hook', type: 'Slack Webhook', desc: 'Sends status logs of broadcast to Slack channel #sms-alerts.', status: 'Active' },
    { id: 2, name: 'Salesforce Leads Field Sync', type: 'Data Mapping', desc: 'Map LeadPhone metadata attributes to API recipient fields.', status: 'Active' },
    { id: 3, name: 'WhatsApp Fallback Gateway Route', type: 'Failover Routing', desc: 'Route via WA if SMPP fails to deliver within 5 minutes.', status: 'Inactive' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderCustomTable();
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
            renderCustomTable();
        });
    }
}

/* ---------- Render Custom Table ---------- */
function renderCustomTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = customIntegrations.filter(ci => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return ci.name.toLowerCase().includes(query) || 
               ci.type.toLowerCase().includes(query) ||
               ci.desc.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No custom integrations found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(ci => {
        const statusClass = ci.status.toLowerCase();
        const shortDesc = ci.desc.length > 50 ? ci.desc.substring(0, 47) + '...' : ci.desc;
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff">${ci.name}</td>
                <td>${ci.type}</td>
                <td title="${ci.desc}">${shortDesc}</td>
                <td><span class="status-badge ${statusClass}" onclick="toggleStatus(${ci.id})">${ci.status}</span></td>
                <td>
                    <button class="table-action-btn delete" onclick="deleteIntegration(${ci.id})" title="Delete Custom Integration">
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

/* ---------- Custom Actions ---------- */
window.addCustomHook = function() {
    const name = prompt('Enter custom configuration name:');
    if (!name) return;
    
    const type = prompt('Enter Integration Type (e.g. Webhook, Database):');
    if (!type) return;

    const desc = prompt('Enter description of the integration logic:');
    if (!desc) return;

    const newHook = {
        id: Date.now(),
        name: name,
        type: type,
        desc: desc,
        status: 'Active'
    };

    customIntegrations.unshift(newHook);
    renderCustomTable();
};

window.toggleStatus = function(id) {
    customIntegrations = customIntegrations.map(ci => {
        if (ci.id === id) {
            ci.status = ci.status === 'Active' ? 'Inactive' : 'Active';
        }
        return ci;
    });
    renderCustomTable();
};

window.deleteIntegration = function(id) {
    if (confirm('Are you sure you want to delete this custom integration setup?')) {
        customIntegrations = customIntegrations.filter(ci => ci.id !== id);
        renderCustomTable();
    }
};
