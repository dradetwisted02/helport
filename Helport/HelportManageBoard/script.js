/* ============================================
   Helport Manage Board - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let boardPosts = [
    { id: 1, title: 'System Maintenance Alert', target: 'Support Team', desc: 'Please note scheduled SMPP gateway upgrade on July 10.', status: 'Published' },
    { id: 2, title: 'Quarterly Sales Bonus Announcement', target: 'All Employees', desc: 'Bonus criteria changes have been uploaded to accounts page.', status: 'Scheduled' },
    { id: 3, title: 'API Endpoints Migration Update', target: 'API Developers', desc: 'v2 API gateway routes are now live. v1 deprecating next month.', status: 'Published' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderBoardTable();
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
            renderBoardTable();
        });
    }
}

/* ---------- Render Board Table ---------- */
function renderBoardTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = boardPosts.filter(bp => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return bp.title.toLowerCase().includes(query) || 
               bp.target.toLowerCase().includes(query) ||
               bp.desc.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No board posts found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(bp => {
        const statusClass = bp.status.toLowerCase();
        const shortDesc = bp.desc.length > 50 ? bp.desc.substring(0, 47) + '...' : bp.desc;
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff">${bp.title}</td>
                <td>${bp.target}</td>
                <td title="${bp.desc}">${shortDesc}</td>
                <td><span class="status-badge ${statusClass}">${bp.status}</span></td>
                <td>
                    <button class="table-action-btn delete" onclick="deletePost(${bp.id})" title="Delete Announcement">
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

/* ---------- Board Actions ---------- */
window.addBoardPost = function() {
    const title = prompt('Enter Announcement Title:');
    if (!title) return;
    
    const target = prompt('Enter Target Audience List:');
    if (!target) return;

    const desc = prompt('Enter Board message content:');
    if (!desc) return;

    const status = confirm('Publish announcement immediately? Click OK for Published, Cancel for Scheduled.') ? 'Published' : 'Scheduled';

    const newPost = {
        id: Date.now(),
        title: title,
        target: target,
        desc: desc,
        status: status
    };

    boardPosts.unshift(newPost);
    renderBoardTable();
};

window.deletePost = function(id) {
    if (confirm('Are you sure you want to delete this board announcement?')) {
        boardPosts = boardPosts.filter(bp => bp.id !== id);
        renderBoardTable();
    }
};
