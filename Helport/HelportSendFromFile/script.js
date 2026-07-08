/* ============================================
   Helport Send From File Page - Functionality
   Separated logic file for maintainability
   ============================================ */

// Mock Broadcast Logs
let logs = [
    { id: 1, filename: 'customer_leads_july.csv', contacts: 148, time: 'Today, 09:12 AM', status: 'Completed' },
    { id: 2, filename: 'promo_codes_list.xlsx', contacts: 512, time: 'Yesterday, 03:45 PM', status: 'Completed' }
];

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initUploadZone();
    initMergeTags();
    initFormCalculations();
    renderLogs();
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

/* ---------- File Drag & Drop Upload Zone ---------- */
function initUploadZone() {
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    const mappingCard = document.getElementById('mappingCard');
    const fileDetail = document.getElementById('fileDetail');

    if (!dropzone || !fileInput) return;

    // Trigger select dialog
    dropzone.addEventListener('click', () => fileInput.click());

    // Drag events
    ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropzone.style.borderColor = 'var(--primary-cyan)';
            dropzone.style.background = 'rgba(0, 229, 200, 0.04)';
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropzone.style.borderColor = 'rgba(255, 255, 255, 0.15)';
            dropzone.style.background = 'rgba(255, 255, 255, 0.01)';
        }, false);
    });

    dropzone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        if (files.length > 0) {
            handleUploadedFile(files[0]);
        }
    });

    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            handleUploadedFile(fileInput.files[0]);
        }
    });
}

function handleUploadedFile(file) {
    const fileDetail = document.getElementById('fileDetail');
    const mappingCard = document.getElementById('mappingCard');
    const dropzone = document.getElementById('dropzone');

    if (!fileDetail || !mappingCard || !dropzone) return;

    // Change dropzone border to represent successful selection
    dropzone.style.borderColor = 'var(--primary-cyan)';
    dropzone.style.background = 'rgba(0, 229, 200, 0.02)';

    // Update upload text details
    fileDetail.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-cyan)" stroke-width="2" style="width: 32px; height: 32px; margin-bottom: 8px;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
        <p style="color: var(--primary-cyan); font-weight: 600;">${file.name}</p>
        <p class="subtext">${Math.round(file.size / 1024)} KB - CSV Spreadsheet Loaded</p>
    `;

    // Show dynamic columns mapper
    mappingCard.style.display = 'block';
}

/* ---------- Textarea Calculations ---------- */
function initFormCalculations() {
    const textarea = document.getElementById('broadcastMessage');
    const charCount = document.getElementById('charCount');
    const smsParts = document.getElementById('smsParts');

    if (textarea && charCount && smsParts) {
        textarea.addEventListener('input', () => {
            calculateSMS();
        });
    }

    const form = document.getElementById('sendForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const fileInput = document.getElementById('fileInput');
            const message = document.getElementById('broadcastMessage').value.trim();

            if (!fileInput.files.length) {
                alert('Please upload a CSV or Excel file containing contacts first.');
                return;
            }

            if (!message) {
                alert('Please enter a message template.');
                return;
            }

            // Simulate broadcast trigger
            const filename = fileInput.files[0].name;
            const mockContacts = Math.floor(50 + Math.random() * 300);

            // Add mock log
            const newLog = {
                id: Date.now(),
                filename,
                contacts: mockContacts,
                time: 'Just now',
                status: 'Processing'
            };

            logs.unshift(newLog);
            renderLogs();
            alert(`Bulk Broadcast successfully started for ${mockContacts} contacts!`);

            // Reset UI
            form.reset();
            document.getElementById('fileDetail').innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                <p>Drag & drop your list file here, or <span class="highlight">Browse</span></p>
                <p class="subtext">Supports .csv, .xls, .xlsx files</p>
            `;
            document.getElementById('mappingCard').style.display = 'none';
            document.getElementById('dropzone').style.borderColor = 'rgba(255, 255, 255, 0.15)';
            document.getElementById('dropzone').style.background = 'rgba(255, 255, 255, 0.01)';
            calculateSMS();

            // Simulate processing to completed after 5 seconds
            setTimeout(() => {
                const item = logs.find(l => l.id === newLog.id);
                if (item) {
                    item.status = 'Completed';
                    item.time = '1 min ago';
                    renderLogs();
                }
            }, 5000);
        });
    }
}

function calculateSMS() {
    const textarea = document.getElementById('broadcastMessage');
    const charCount = document.getElementById('charCount');
    const smsParts = document.getElementById('smsParts');

    if (!textarea || !charCount || !smsParts) return;

    const len = textarea.value.length;
    charCount.textContent = `Characters: ${len}`;
    
    let parts = 0;
    if (len > 0) {
        parts = len <= 160 ? 1 : Math.ceil(len / 153);
    }
    smsParts.textContent = `SMS Parts: ${parts}`;
}

/* ---------- dynamic merge tags insertion ---------- */
function initMergeTags() {
    const tags = document.querySelectorAll('.token-tag');
    const textarea = document.getElementById('broadcastMessage');

    if (!textarea) return;

    tags.forEach(tag => {
        tag.addEventListener('click', () => {
            const token = tag.getAttribute('data-token');
            insertTextAtCursor(textarea, token);
            calculateSMS();
            textarea.focus();
        });
    });
}

// Helper to insert token string at exact cursor position inside textarea
function insertTextAtCursor(textarea, text) {
    const startPos = textarea.selectionStart;
    const endPos = textarea.selectionEnd;
    const originalText = textarea.value;

    textarea.value = originalText.substring(0, startPos) + text + originalText.substring(endPos, originalText.length);
    
    // Position cursor right after inserted text
    textarea.selectionStart = textarea.selectionEnd = startPos + text.length;
}

/* ---------- Render Logs Table ---------- */
function renderLogs() {
    const tableBody = document.getElementById('tableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    logs.forEach(log => {
        const badgeClass = log.status.toLowerCase();
        
        const rowHTML = `
            <tr>
                <td style="font-weight: 500;">${log.filename}</td>
                <td>${log.contacts}</td>
                <td>${log.time}</td>
                <td><span class="status-badge ${badgeClass}">${log.status}</span></td>
                <td>
                    <a href="#" class="action-link" onclick="alert('Downloading delivery spreadsheet report for ${log.filename}...'); return false;">Report</a>
                </td>
            </tr>
        `;
        tableBody.insertAdjacentHTML('beforeend', rowHTML);
    });
}
