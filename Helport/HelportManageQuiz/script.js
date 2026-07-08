/* ============================================
   Helport Manage Quiz - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let quizzes = [
    { id: 1, name: 'Annual Product Trivia', questions: 5, participants: 1200, status: 'Active' },
    { id: 2, name: 'Onboarding Safety Quiz', questions: 10, participants: 450, status: 'Active' },
    { id: 3, name: 'SMS API Development Quiz', questions: 8, participants: 0, status: 'Draft' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderQuizTable();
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
            renderQuizTable();
        });
    }
}

/* ---------- Render Quiz Table ---------- */
function renderQuizTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = quizzes.filter(q => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return q.name.toLowerCase().includes(query) || 
               q.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No quizzes found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(q => {
        const statusClass = q.status.toLowerCase();
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 600; color: #fff">${q.name}</td>
                <td>${q.questions} Questions</td>
                <td style="font-family: monospace;">${q.participants.toLocaleString()} Users</td>
                <td><span class="status-badge ${statusClass}" onclick="toggleStatus(${q.id})">${q.status}</span></td>
                <td>
                    <button class="table-action-btn delete" onclick="deleteQuiz(${q.id})" title="Delete Quiz">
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

/* ---------- Quiz Actions ---------- */
window.addQuiz = function() {
    const name = prompt('Enter Quiz Name title:');
    if (!name) return;
    
    const count = parseInt(prompt('Enter number of Quiz Questions (e.g. 5):') || '5', 10);

    const newQuiz = {
        id: Date.now(),
        name: name,
        questions: isNaN(count) ? 5 : count,
        participants: 0,
        status: 'Draft'
    };

    quizzes.unshift(newQuiz);
    renderQuizTable();
};

window.toggleStatus = function(id) {
    quizzes = quizzes.map(q => {
        if (q.id === id) {
            q.status = q.status === 'Active' ? 'Draft' : 'Active';
        }
        return q;
    });
    renderQuizTable();
};

window.deleteQuiz = function(id) {
    if (confirm('Are you sure you want to delete this quiz campaign? All participant progress will be cleared.')) {
        quizzes = quizzes.filter(q => q.id !== id);
        renderQuizTable();
    }
};
