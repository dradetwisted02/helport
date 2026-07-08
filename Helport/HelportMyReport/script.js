/* ============================================
   Helport My Report - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let generatedReports = [
    { id: 1, time: 'Today, 08:00 AM', name: 'Monthly Marketing ROI Report', range: '2026-06-01 to 2026-06-30', format: 'XLSX', status: 'Completed' },
    { id: 2, time: 'Yesterday, 08:00 AM', name: 'Weekly Campaign Summary Log', range: '2026-06-25 to 2026-07-02', format: 'CSV', status: 'Completed' },
    { id: 3, time: '2026-07-01, 10:15 AM', name: 'Sub-User Credit Allocations', range: '2026-06-01 to 2026-06-30', format: 'PDF', status: 'Completed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    initSchedulerForm();
    renderReportsTable();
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
            renderReportsTable();
        });
    }
}

/* ---------- Render Reports Table ---------- */
function renderReportsTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = generatedReports.filter(r => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return r.name.toLowerCase().includes(query) || 
               r.format.toLowerCase().includes(query) ||
               r.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No generated reports found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(r => {
        const statusClass = r.status.toLowerCase();
        
        const rowHTML = `
            <tr>
                <td>${r.time}</td>
                <td style="font-weight: 600; color: #fff">${r.name}</td>
                <td>${r.range}</td>
                <td style="font-family: monospace; color: var(--primary-cyan); font-weight: 600;">${r.format}</td>
                <td><span class="status-badge ${statusClass}">${r.status}</span></td>
                <td>
                    <button class="table-action-btn download" onclick="downloadReport('${r.name}', '${r.format}')" title="Download Report file">
                        <svg viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4M7 10l5 5 5-5M12 15V3"/>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/* ---------- Report Scheduler Form ---------- */
function initSchedulerForm() {
    const form = document.getElementById('reportSchedulerForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('reportName').value.trim();
            const freq = document.getElementById('reportFreq').value;
            const email = document.getElementById('reportEmail').value.trim();

            alert(`Automated report schedule created! "${name}" will be sent ${freq} to ${email}.`);
            form.reset();
        });
    }
}

/* ---------- Report Downloads ---------- */
window.downloadReport = function(name, format) {
    alert(`Generating file download payload for "${name}" (Format: ${format})... Download complete.`);
};
