/* ============================================
   Helport Phonebook Page - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let contacts = [
    { id: 1, name: 'John Doe', phone: '+1234567890', email: 'john@example.com', group: 'VIP', dateAdded: '2026-07-01' },
    { id: 2, name: 'Jane Smith', phone: '+1987654321', email: 'jane@example.com', group: 'Leads', dateAdded: '2026-07-02' },
    { id: 3, name: 'Robert Johnson', phone: '+1555666777', email: 'robert@example.com', group: 'Staff', dateAdded: '2026-07-03' },
    { id: 4, name: 'Emily Davis', phone: '+1444333222', email: 'emily@example.com', group: 'VIP', dateAdded: '2026-07-05' }
];

let groups = [
    { id: 101, name: 'VIP Customers', tag: 'VIP' },
    { id: 102, name: 'Marketing Leads', tag: 'Leads' },
    { id: 103, name: 'Support Staff', tag: 'Staff' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTabs();
    initSearch();
    renderContactsTable();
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

/* ---------- Tab Switchings ---------- */
function initTabs() {
    const tabs = document.querySelectorAll('.panel-tab');
    const viewContacts = document.getElementById('viewContacts');
    const viewGroups = document.getElementById('viewGroups');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const target = tab.getAttribute('data-tab');

            if (target === 'contacts') {
                viewContacts.style.display = 'block';
                viewGroups.style.display = 'none';
                renderContactsTable();
            } else {
                viewContacts.style.display = 'none';
                viewGroups.style.display = 'block';
                renderGroupsGrid();
            }
        });
    });
}

/* ---------- Search Control ---------- */
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderContactsTable();
        });
    }
}

/* ---------- Render Contacts list ---------- */
function renderContactsTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = contacts.filter(c => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return c.name.toLowerCase().includes(query) || 
               c.phone.toLowerCase().includes(query) || 
               c.email.toLowerCase().includes(query) ||
               c.group.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        <p>No contacts match your criteria.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(c => {
        const groupTagClass = c.group.toLowerCase();
        const rowHTML = `
            <tr id="contact-row-${c.id}">
                <td style="font-weight: 500;">${c.name}</td>
                <td>${c.phone}</td>
                <td>${c.email}</td>
                <td><span class="badge-tag ${groupTagClass}">${c.group}</span></td>
                <td>${c.dateAdded}</td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="table-action-btn edit" onclick="editContact(${c.id})" title="Edit Contact">
                            <svg viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="table-action-btn delete" onclick="deleteContact(${c.id})" title="Delete Contact">
                            <svg viewBox="0 0 24 24" stroke="currentColor">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                                <line x1="10" y1="11" x2="10" y2="17"/>
                                <line x1="14" y1="11" x2="14" y2="17"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/* ---------- Render Groups grid ---------- */
function renderGroupsGrid() {
    const grid = document.getElementById('groupsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    groups.forEach(g => {
        // Calculate counts dynamically from contacts state
        const memberCount = contacts.filter(c => c.group.toUpperCase() === g.tag.toUpperCase()).length;
        
        const cardHTML = `
            <div class="group-card" id="group-card-${g.id}">
                <div class="group-card-header">
                    <div class="group-name">${g.name}</div>
                    <div class="group-count">${memberCount} members</div>
                </div>
                <div class="group-card-actions">
                    <button class="btn-group-action" onclick="sendToGroup('${g.name}')">Send SMS</button>
                    <button class="table-action-btn delete" onclick="deleteGroup(${g.id})" title="Delete Group">
                        <svg viewBox="0 0 24 24" stroke="currentColor" style="width:16px; height:16px;">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

/* ---------- global Contacts Actions ---------- */
window.addContact = function() {
    const name = prompt('Enter Contact Name:');
    if (!name) return;
    const phone = prompt('Enter Mobile Number (with country code):');
    if (!phone) return;
    const email = prompt('Enter Email Address (optional):') || 'n/a';
    const groupSelect = prompt('Select Group Tag: (VIP, Leads, Staff)').trim();

    const group = ['VIP', 'Leads', 'Staff'].includes(groupSelect) ? groupSelect : 'Leads';

    const newContact = {
        id: Date.now(),
        name,
        phone,
        email,
        group,
        dateAdded: new Date().toISOString().split('T')[0]
    };

    contacts.push(newContact);
    renderContactsTable();
    alert('Contact added successfully!');
};

window.editContact = function(id) {
    const c = contacts.find(c => c.id === id);
    if (!c) return;

    const newName = prompt('Edit Contact Name:', c.name);
    const newPhone = prompt('Edit Mobile Number:', c.phone);
    
    if (newName && newPhone) {
        c.name = newName.trim();
        c.phone = newPhone.trim();
        renderContactsTable();
        alert('Contact updated successfully!');
    }
};

window.deleteContact = function(id) {
    if (confirm('Are you sure you want to delete this contact?')) {
        contacts = contacts.filter(c => c.id !== id);
        renderContactsTable();
    }
};

/* ---------- global Groups Actions ---------- */
window.addGroup = function() {
    const name = prompt('Enter Group Name:');
    if (!name) return;
    const tag = prompt('Enter Group Tag Shortcode (e.g. VIP, Leads, Staff, custom):').toUpperCase();

    if (tag) {
        const newGroup = {
            id: Date.now(),
            name,
            tag
        };
        groups.push(newGroup);
        renderGroupsGrid();
        alert('Group created successfully!');
    }
};

window.deleteGroup = function(id) {
    if (confirm('Are you sure you want to delete this contact group?')) {
        groups = groups.filter(g => g.id !== id);
        renderGroupsGrid();
    }
};

window.sendToGroup = function(groupName) {
    alert(`Redirecting to Composer configured for entire Group: "${groupName}"`);
    window.location.href = '../HelportMyAccount/index.html';
};
