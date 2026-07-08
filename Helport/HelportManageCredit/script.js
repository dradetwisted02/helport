/* ============================================
   Helport Manage Credit - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Database state
let currentBalance = 128.50;
let autoTopupEnabled = true;

let transactions = [
    { id: 1, time: 'Today, 09:30 AM', txnId: 'TXN-82937', type: 'Purchase', amount: 50.00, isCredit: true, status: 'Completed' },
    { id: 2, time: 'Yesterday, 04:15 PM', txnId: 'TXN-82910', type: 'SMS Usage', amount: 2.40, isCredit: false, status: 'Completed' },
    { id: 3, time: '2026-07-04, 11:10 AM', txnId: 'TXN-82882', type: 'Sub-User Allocation (support_team)', amount: 25.00, isCredit: false, status: 'Completed' },
    { id: 4, time: '2026-07-02, 02:40 PM', txnId: 'TXN-82855', type: 'Purchase', amount: 10.00, isCredit: true, status: 'Failed' }
];

let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSearch();
    renderDashboard();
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

/* ---------- Render Dashboard States ---------- */
function renderDashboard() {
    const balEl = document.getElementById('dashBalance');
    const autoEl = document.getElementById('dashAutoStatus');

    if (balEl) balEl.textContent = `$${currentBalance.toFixed(2)}`;
    if (autoEl) {
        autoEl.innerHTML = autoTopupEnabled ? 
            `<span style="color: var(--accent-green)">ENABLED</span><br>Auto-charge $50.00 when balance &lt; $10.00` :
            `<span style="color: #ff4d6a">DISABLED</span><br>Manual recharge triggers only`;
    }
}

/* ---------- Render Transactions Table ---------- */
function renderTxnTable() {
    const container = document.getElementById('tableBody');
    if (!container) return;

    container.innerHTML = '';

    const filtered = transactions.filter(t => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return t.txnId.toLowerCase().includes(query) || 
               t.type.toLowerCase().includes(query) ||
               t.status.toLowerCase().includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="5" style="text-align: center; padding: 40px; color: var(--text-muted);">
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
                <td>${t.type}</td>
                <td class="${amountClass}">${amountSign}</td>
                <td><span class="status-badge ${statusClass}">${t.status}</span></td>
            </tr>
        `;
        container.insertAdjacentHTML('beforeend', rowHTML);
    });
}

/* ---------- Global Credit Actions ---------- */
window.buyCredits = function() {
    const amountStr = prompt('Enter Recharge Amount ($):', '50.00');
    if (amountStr === null) return;

    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
        alert('Error: Please enter a valid recharge amount.');
        return;
    }

    const payMethod = prompt('Enter Payment Method: (Saved Credit Card, PayPal, Bank Transfer)', 'Saved Credit Card');
    if (!payMethod) return;

    // Simulate Payment Gateway approval
    if (confirm(`Authorize charge of $${amount.toFixed(2)} to payment method "${payMethod}"?`)) {
        currentBalance += amount;
        
        const randomId = Math.floor(10000 + Math.random() * 90000);
        const newRecord = {
            id: Date.now(),
            time: 'Just now',
            txnId: `TXN-${randomId}`,
            type: 'Purchase',
            amount: amount,
            isCredit: true,
            status: 'Completed'
        };

        transactions.unshift(newRecord);
        renderDashboard();
        renderTxnTable();
        alert(`Payment of $${amount.toFixed(2)} approved! Your new credit balance is $${currentBalance.toFixed(2)}.`);
    }
};

window.toggleAutoTopup = function() {
    autoTopupEnabled = !autoTopupEnabled;
    renderDashboard();
    alert(`Auto-recharge gateway is now ${autoTopupEnabled ? 'ENABLED' : 'DISABLED'}.`);
};
