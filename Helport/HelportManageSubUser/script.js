/* ============================================
   Helport Manage Sub-User - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let subusers = [
    { id: 1, username: 'jane_doe', email: 'jane@company.com', role: 'Manager', balance: 150.00, status: 'Active' },
    { id: 2, username: 'support_team', email: 'support@company.com', role: 'Agent', balance: 25.00, status: 'Active' },
    { id: 3, username: 'dev_sandbox', email: 'developer@company.com', role: 'Developer', balance: 10.00, status: 'Active' },
    { id: 4, username: 'temp_contractor', email: 'temp@company.com', role: 'Agent', balance: 0.00, status: 'Suspended' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderSubuserTable();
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
            renderSubuserTable();
        });
    }
}

/* ---------- Render Sub-Users Table ---------- */
function renderSubuserTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = subusers.filter(u => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return u.username.toLowerCase().includes(query) || 
               u.email.toLowerCase().includes(query) ||
               u.role.toLowerCase().includes(query) ||
               u.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No Sub-Users found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(u => {
        const statusClass = u.status.toLowerCase();
        const rowHTML = `
            <tr id="subuser-row-${u.id}">
                <td style="font-weight: 600; color: #fff">${u.username}</td>
                <td>${u.email}</td>
                <td>${u.role}</td>
                <td style="font-family: monospace; color: var(--primary-cyan); font-weight: 600;">$${u.balance.toFixed(2)}</td>
                <td><span class="status-badge ${statusClass}">${u.status}</span></td>
                <td>
                    <button class="table-action-btn edit" onclick="editBalance(${u.id})" title="Allocate Credit">
                        <svg viewBox="0 0 24 24" stroke="currentColor">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </button>
                    <button class="table-action-btn delete" onclick="toggleSuspend(${u.id})" title="Toggle Suspend Status">
                        <svg viewBox="0 0 24 24" stroke="currentColor">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                            <line x1="9" y1="9" x2="15" y2="15"/>
                            <line x1="15" y1="9" x2="9" y2="15"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/* ---------- Global Sub-User Actions ---------- */
window.createSubuser = function() {
    const username = prompt('Enter Sub-User Username:');
    if (!username) return;

    const email = prompt('Enter Email Address:');
    if (!email) return;

    const role = prompt('Select Role: (e.g. Manager, Agent, Developer)');
    if (!role) return;

    const creditStr = prompt('Enter Initial Credit Allocation ($):', '10.00');
    if (creditStr === null) return;
    const credit = parseFloat(creditStr) || 0.00;

    const newRecord = {
        id: Date.now(),
        username: username.trim(),
        email: email.trim(),
        role: role.trim(),
        balance: credit,
        status: 'Active'
    };

    subusers.unshift(newRecord);
    renderSubuserTable();
    alert(`Sub-User account "${username}" created successfully with initial allocation of $${credit.toFixed(2)}!`);
};

window.editBalance = function(id) {
    const user = subusers.find(u => u.id === id);
    if (!user) return;

    const creditStr = prompt(`Current allocation for "${user.username}" is $${user.balance.toFixed(2)}. Enter NEW total credit allocation balance ($):`);
    if (creditStr === null) return;

    const newCredit = parseFloat(creditStr);
    if (isNaN(newCredit)) {
        alert('Invalid credit amount entered.');
        return;
    }

    user.balance = newCredit;
    renderSubuserTable();
    alert(`Credit allocation for "${user.username}" updated to $${newCredit.toFixed(2)}!`);
};

window.toggleSuspend = function(id) {
    const user = subusers.find(u => u.id === id);
    if (!user) return;

    if (user.status === 'Active') {
        if (confirm(`Are you sure you want to SUSPEND sub-user "${user.username}"? They will lose dashboard access immediately.`)) {
            user.status = 'Suspended';
            renderSubuserTable();
        }
    } else {
        if (confirm(`Are you sure you want to RE-ACTIVATE sub-user "${user.username}"?`)) {
            user.status = 'Active';
            renderSubuserTable();
        }
    }
};
