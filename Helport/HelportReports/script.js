/* ============================================
   Helport Reports (My Feature Message) - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let campaigns = [
    { id: 1, time: '2026-07-06, 11:00 AM', feature: 'Email to SMS', sent: 50, rate: '94.0%', status: 'Active' },
    { id: 2, time: '2026-07-06, 10:30 AM', feature: 'Email to SMS', sent: 1500, rate: '99.3%', status: 'Completed' },
    { id: 3, time: '2026-07-05, 02:00 PM', feature: 'Compose Message', sent: 2400, rate: '97.5%', status: 'Completed' },
    { id: 4, time: '2026-07-04, 09:00 AM', feature: 'Send From File', sent: 8200, rate: '95.4%', status: 'Completed' },
    { id: 5, time: '2026-07-03, 08:30 AM', feature: 'Schedule Message', sent: 300, rate: '100%', status: 'Completed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderCampaignTable();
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
            renderCampaignTable();
        });
    }
}

/* ---------- Render Campaign Reports Table ---------- */
function renderCampaignTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = campaigns.filter(c => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return c.feature.toLowerCase().includes(query) || 
               c.status.toLowerCase().includes(query) ||
               c.time.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No campaign reports found matching your search.</p>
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
                <td>${c.time}</td>
                <td style="font-weight: 600; color: #fff">${c.feature}</td>
                <td style="font-family: monospace;">${c.sent.toLocaleString()}</td>
                <td style="color: var(--primary-cyan); font-weight: 600; font-family: monospace;">${c.rate}</td>
                <td><span class="status-badge ${statusClass}">${c.status}</span></td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}
