/* ============================================
   Helport Schedule Page - Functionality
   Separated logic file for maintainability
   ============================================ */

// In-Memory Scheduled Database state
let scheduledMessages = [
    {
        id: 1,
        recipient: '+1234567890',
        senderId: 'Helport',
        message: 'Happy Birthday! Have a wonderful year ahead.',
        dateTime: '2026-07-10 09:00',
        frequency: 'Once',
        status: 'Active'
    },
    {
        id: 2,
        recipient: '+1987654321',
        senderId: 'HelportAlert',
        message: 'Weekly server resource health reports: OK.',
        dateTime: '2026-07-12 18:00',
        frequency: 'Weekly',
        status: 'Active'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initTabs();
    initScheduleForm();
    renderScheduledList();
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
    const viewForm = document.getElementById('viewScheduleForm');
    const viewList = document.getElementById('viewScheduleList');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const target = tab.getAttribute('data-tab');

            if (target === 'form') {
                viewForm.style.display = 'block';
                viewList.style.display = 'none';
            } else {
                viewForm.style.display = 'none';
                viewList.style.display = 'block';
                renderScheduledList();
            }
        });
    });
}

/* ---------- Form Calculations & Submit ---------- */
function initScheduleForm() {
    const textarea = document.getElementById('scheduleMessage');
    const charCount = document.getElementById('charCount');
    const smsParts = document.getElementById('smsParts');
    const form = document.getElementById('scheduleForm');

    if (textarea && charCount && smsParts) {
        textarea.addEventListener('input', () => {
            const len = textarea.value.length;
            charCount.textContent = `Characters: ${len}`;
            
            let parts = 0;
            if (len > 0) {
                parts = len <= 160 ? 1 : Math.ceil(len / 153);
            }
            smsParts.textContent = `SMS Parts: ${parts}`;
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const recipient = document.getElementById('scheduleMobile').value.trim();
            const senderId = document.getElementById('scheduleSenderId').value.trim() || 'Helport';
            const message = document.getElementById('scheduleMessage').value.trim();
            const dateTime = document.getElementById('scheduleDateTime').value;
            const frequency = document.getElementById('scheduleFrequency').value;

            if (!dateTime) {
                alert('Please select a valid date and time for scheduling.');
                return;
            }

            // Create new record
            const newRecord = {
                id: Date.now(),
                recipient,
                senderId,
                message,
                dateTime: dateTime.replace('T', ' '),
                frequency,
                status: 'Active'
            };

            scheduledMessages.push(newRecord);
            alert('SMS Scheduled successfully!');
            
            // Reset Form
            form.reset();
            if (charCount && smsParts) {
                charCount.textContent = 'Characters: 0';
                smsParts.textContent = 'SMS Parts: 0';
            }

            // Redirect tab to list
            document.querySelector('[data-tab="list"]').click();
        });
    }
}

/* ---------- Render Upcoming Table ---------- */
function renderScheduledList() {
    const container = document.getElementById('tableBody');
    const listSection = document.getElementById('viewScheduleList');
    if (!container || !listSection) return;

    container.innerHTML = '';

    if (scheduledMessages.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    <div class="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        <p>No messages scheduled yet.</p>
                    </div>
                </td>
            </tr>
        `;
        return;
    }

    scheduledMessages.forEach(item => {
        // Truncate long messages in table
        const shortMsg = item.message.length > 40 ? item.message.substring(0, 37) + '...' : item.message;

        const rowHTML = `
            <tr id="schedule-row-${item.id}">
                <td style="font-weight: 500;">${item.recipient}</td>
                <td>${item.senderId}</td>
                <td title="${item.message}">${shortMsg}</td>
                <td>${item.dateTime}</td>
                <td>${item.frequency}</td>
                <td><span class="status-badge active">${item.status}</span></td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="table-action-btn edit" onclick="editSchedule(${item.id})" title="Edit Schedule">
                            <svg viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                            </svg>
                        </button>
                        <button class="table-action-btn delete" onclick="deleteSchedule(${item.id})" title="Cancel Schedule">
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

/* ---------- Delete & Edit Global Actions ---------- */
window.deleteSchedule = function(id) {
    if (confirm('Are you sure you want to cancel this scheduled SMS?')) {
        scheduledMessages = scheduledMessages.filter(item => item.id !== id);
        renderScheduledList();
    }
};

window.editSchedule = function(id) {
    const item = scheduledMessages.find(item => item.id === id);
    if (!item) return;

    // Pop open basic fields to modify
    const newMsg = prompt('Edit Scheduled Message:', item.message);
    if (newMsg !== null && newMsg.trim() !== '') {
        item.message = newMsg.trim();
        renderScheduledList();
        alert('Scheduled message updated successfully!');
    }
};
