/* ============================================
   Helport My Credit Transactions - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let transactions = [
    { id: 1, time: 'Today, 09:30 AM', txnId: 'TXN-82937', desc: 'Purchase (Credit Card Top-up)', amount: 50.00, isCredit: true, status: 'Completed' },
    { id: 2, time: 'Yesterday, 04:15 PM', txnId: 'TXN-82910', desc: 'SMS Gateway Usage charges', amount: 2.40, isCredit: false, status: 'Completed' },
    { id: 3, time: '2026-07-04, 11:10 AM', txnId: 'TXN-82882', desc: 'Sub-User Allocation (support_team)', amount: 25.00, isCredit: false, status: 'Completed' },
    { id: 4, time: '2026-07-02, 02:40 PM', txnId: 'TXN-82855', desc: 'Purchase (Failed card recharge)', amount: 10.00, isCredit: true, status: 'Failed' },
    { id: 5, time: '2026-06-28, 08:15 AM', txnId: 'TXN-82799', desc: 'Purchase (PayPal Recharge)', amount: 100.00, isCredit: true, status: 'Completed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderTxnTable();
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
            renderTxnTable();
        });
    }
}

/* ---------- Render Credit Transactions Table ---------- */
function renderTxnTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = transactions.filter(t => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return t.txnId.toLowerCase().includes(query) || 
               t.desc.toLowerCase().includes(query) ||
               t.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                        <p>No transactions found matching your search.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    filtered.forEach(t => {
        const statusClass = t.status.toLowerCase();
        const amountSign = t.isCredit ? `+$${t.amount.toFixed(2)}` : `-$${t.amount.toFixed(2)}`;
        const amountClass = t.isCredit ? 'val-credit' : 'val-debit';

        const rowHTML = `
            <tr>
                <td>${t.time}</td>
                <td style="font-family: monospace; color: var(--primary-cyan)">${t.txnId}</td>
                <td style="font-weight: 600; color: #fff">${t.desc}</td>
                <td class="${amountClass}">${amountSign}</td>
                <td><span class="status-badge ${statusClass}">${t.status}</span></td>
                <td>
                    <button class="table-action-btn download" onclick="downloadReceipt('${t.txnId}')" title="Download Invoice Receipt">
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

/* ---------- Receipt Downloads ---------- */
window.downloadReceipt = function(txnId) {
    alert(`Generating invoice receipt for transaction "${txnId}"... Receipt download started.`);
};
