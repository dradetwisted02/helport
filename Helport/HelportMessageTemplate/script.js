/* ============================================
   Helport Message Template - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let templates = [
    {
        id: 1,
        title: 'VIP Welcome Promo',
        tag: 'promo',
        content: 'Welcome to Helport! Enjoy your 10% discount on your first service with promo code WELCOME10.'
    },
    {
        id: 2,
        title: 'Server Resource Alert',
        tag: 'alert',
        content: 'Alert: CPU usage exceeded 85% on node-2. Please investigate immediately.'
    },
    {
        id: 3,
        title: 'Customer OTP Verification',
        tag: 'system',
        content: 'Your one-time verification passcode is [OTP]. Do not share this code with anyone.'
    },
    {
        id: 4,
        title: 'Scheduled Maintenance',
        tag: 'system',
        content: 'Helport system maintenance scheduled on July 10 at 02:00 AM. Expected downtime is 1 hour.'
    }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderTemplatesGrid();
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
            renderTemplatesGrid();
        });
    }
}

/* ---------- Render Cards Grid ---------- */
function renderTemplatesGrid() {
    const grid = document.getElementById('templatesGrid');
    if (!grid) return;

    grid.innerHTML = '';

    const filtered = templates.filter(t => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return t.title.toLowerCase().includes(query) || 
               t.content.toLowerCase().includes(query) ||
               t.tag.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; padding: 40px; text-align: center; color: var(--text-muted);">
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    <p>No message templates found matching your search.</p>
                </div>
            </div>
        `;
        return;
    }

    filtered.forEach(t => {
        const charCount = t.content.length;
        const smsParts = charCount <= 160 ? 1 : Math.ceil(charCount / 153);
        const tagClass = t.tag.toLowerCase();

        const cardHTML = `
            <div class="template-card" id="template-card-${t.id}">
                <div class="template-header">
                    <div class="template-title">${t.title}</div>
                    <span class="template-tag ${tagClass}">${t.tag}</span>
                </div>
                <div class="template-body">${t.content}</div>
                <div class="template-footer">
                    <div class="template-counts">
                        <span>Chars: ${charCount}</span> | <span>Parts: ${smsParts}</span>
                    </div>
                    <div class="template-actions">
                        <button class="btn-use" onclick="useTemplate('${t.content.replace(/'/g, "\\'")}')">Use</button>
                        <button class="action-btn edit" onclick="editTemplate(${t.id})" title="Edit Template">
                            <svg viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="action-btn delete" onclick="deleteTemplate(${t.id})" title="Delete Template">
                            <svg viewBox="0 0 24 24" stroke="currentColor">
                                <polyline points="3 6 5 6 21 6"/>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        grid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

/* ---------- Global Template Actions ---------- */
window.createTemplate = function() {
    const title = prompt('Enter Template Title:');
    if (!title) return;
    const content = prompt('Enter Template SMS Content:');
    if (!content) return;
    const tagSelect = prompt('Select Tag Category: (Promo, Alert, System)').trim().toLowerCase();

    const tag = ['promo', 'alert', 'system'].includes(tagSelect) ? tagSelect : 'system';

    const newTemplate = {
        id: Date.now(),
        title,
        tag,
        content
    };

    templates.unshift(newTemplate);
    renderTemplatesGrid();
    alert('Template created successfully!');
};

window.editTemplate = function(id) {
    const t = templates.find(t => t.id === id);
    if (!t) return;

    const newTitle = prompt('Edit Template Title:', t.title);
    const newContent = prompt('Edit Template Message Content:', t.content);

    if (newTitle && newContent) {
        t.title = newTitle.trim();
        t.content = newContent.trim();
        renderTemplatesGrid();
        alert('Template updated successfully!');
    }
};

window.deleteTemplate = function(id) {
    if (confirm('Are you sure you want to delete this message template?')) {
        templates = templates.filter(t => t.id !== id);
        renderTemplatesGrid();
    }
};

window.useTemplate = function(contentText) {
    alert(`Copying template content into Composer...`);
    // Pass via session storage or simply alert redirect
    sessionStorage.setItem('preloadedTemplate', contentText);
    window.location.href = '../HelportMyAccount/index.html';
};
