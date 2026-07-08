/* ============================================
   Helport My Account - Functionality
   Separated logic file for maintainability
   ============================================ */

// Mock Data Store
const state = {
    inbox: [
        { id: 1, sender: '+1234567890', message: 'Hello! Your verification code is 4820.', time: '10 mins ago', status: 'unread' },
        { id: 2, sender: 'HelportAlert', message: 'Backup system has completed successfully.', time: '2 hours ago', status: 'read' },
        { id: 3, sender: '+1987654321', message: 'Meeting scheduled for tomorrow at 2:00 PM.', time: '1 day ago', status: 'read' }
    ],
    schedule: [
        { id: 1, recipient: '+1234567890', message: 'Happy Birthday! Have a great day.', scheduleTime: '2026-07-10 09:00 AM' }
    ],
    contacts: [
        { name: 'John Doe', phone: '+1234567890', email: 'john@example.com' },
        { name: 'Jane Smith', phone: '+1987654321', email: 'jane@example.com' }
    ],
    templates: [
        { title: 'Promo Welcome', content: 'Welcome to Helport! Enjoy your 10% discount on your first service.' },
        { title: 'OTP Request', content: 'Your one-time verification passcode is [OTP]. Do not share this code.' }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavigation();
    
    // Load initial view
    loadView('compose');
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

/* ---------- Sidebar View Navigation ---------- */
function initNavigation() {
    const buttons = document.querySelectorAll('.sidebar-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Get view name
            const viewName = btn.getAttribute('data-view');
            
            if (viewName) {
                e.preventDefault();
                
                // Remove active classes
                buttons.forEach(b => b.classList.remove('active'));
                
                // Add active class to clicked
                btn.classList.add('active');
                
                loadView(viewName);
            }
        });
    });
}

function loadView(viewName) {
    const contentPanel = document.getElementById('contentPanel');
    if (!contentPanel) return;
    
    // Clear current content
    contentPanel.innerHTML = '';
    
    // Build view content dynamically
    let viewHTML = '';
    
    switch(viewName) {
        case 'compose':
            viewHTML = renderComposeView();
            break;
        case 'inbox':
            viewHTML = renderInboxView();
            break;
        case 'schedule':
            viewHTML = renderScheduleView();
            break;
        case 'send_file':
            viewHTML = renderSendFileView();
            break;
        case 'phonebook':
            viewHTML = renderPhonebookView();
            break;
        case 'template':
            viewHTML = renderTemplateView();
            break;
        case 'email_to_sms':
            viewHTML = renderEmailToSmsView();
            break;
        case 'preferences':
            viewHTML = renderPreferencesView();
            break;
        case 'user_config':
            viewHTML = renderUserConfigView();
            break;
        default:
            viewHTML = `<div class="empty-state"><p>View not found.</p></div>`;
    }
    
    contentPanel.innerHTML = viewHTML;
    
    // Initialize specific view event listeners
    afterViewLoad(viewName);
}

/* ---------- View Renderers ---------- */

function renderComposeView() {
    return `
        <div class="view-container">
            <h2 class="view-title">Compose Message</h2>
            <form id="composeForm">
                <div class="form-group">
                    <label for="composeMobile">Destination Mobile Number</label>
                    <input type="text" id="composeMobile" class="form-control" placeholder="e.g. +1234567890 (comma separated for bulk)" required>
                </div>
                <div class="form-group">
                    <label for="composeSenderId">Sender ID / Name</label>
                    <input type="text" id="composeSenderId" class="form-control" value="Helport" placeholder="Helport">
                </div>
                <div class="form-group">
                    <label for="composeMessage">Message Content</label>
                    <textarea id="composeMessage" class="form-control" placeholder="Type your SMS message here..." required></textarea>
                    <div style="display: flex; justify-content: space-between; margin-top: 8px; font-size: 0.8rem; color: var(--text-secondary);">
                        <span id="charCount">Characters: 0</span>
                        <span id="smsParts">SMS Parts: 0</span>
                    </div>
                </div>
                <button type="submit" class="btn-submit">Send SMS</button>
            </form>
        </div>
    `;
}

function renderInboxView() {
    let itemsHTML = '';
    if (state.inbox.length === 0) {
        itemsHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <p>Your Inbox is empty.</p>
            </div>
        `;
    } else {
        itemsHTML = `<div class="list-container">`;
        state.inbox.forEach(item => {
            const isUnread = item.status === 'unread' ? 'style="border-left: 3px solid var(--primary-cyan);"' : '';
            itemsHTML += `
                <div class="list-item" ${isUnread}>
                    <div class="item-details">
                        <h4 style="color: ${item.status === 'unread' ? 'var(--primary-cyan)' : '#fff'}">${item.sender}</h4>
                        <p>${item.message}</p>
                    </div>
                    <div class="item-meta">
                        <span>${item.time}</span>
                    </div>
                </div>
            `;
        });
        itemsHTML += `</div>`;
    }
    return `
        <div class="view-container">
            <h2 class="view-title">Inbox Messages</h2>
            ${itemsHTML}
        </div>
    `;
}

function renderScheduleView() {
    let itemsHTML = '';
    if (state.schedule.length === 0) {
        itemsHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <p>No messages scheduled currently.</p>
            </div>
        `;
    } else {
        itemsHTML = `<div class="list-container">`;
        state.schedule.forEach(item => {
            itemsHTML += `
                <div class="list-item">
                    <div class="item-details">
                        <h4>To: ${item.recipient}</h4>
                        <p>${item.message}</p>
                    </div>
                    <div class="item-meta" style="text-align: right;">
                        <span style="display: block; color: var(--primary-cyan); font-weight: 500;">Scheduled for:</span>
                        <span>${item.scheduleTime}</span>
                    </div>
                </div>
            `;
        });
        itemsHTML += `</div>`;
    }
    return `
        <div class="view-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 12px;">
                <h2 class="view-title" style="margin-bottom: 0; border: none; padding: 0;">Scheduled Messages</h2>
                <button class="btn-submit" id="btnNewSchedule" style="padding: 6px 15px; font-size: 0.75rem;">+ Schedule New</button>
            </div>
            ${itemsHTML}
        </div>
    `;
}

function renderSendFileView() {
    return `
        <div class="view-container">
            <h2 class="view-title">Send SMS From File</h2>
            <form id="sendFileForm">
                <div class="form-group">
                    <label>Select File format (CSV, XLS, XLSX)</label>
                    <div style="border: 2px dashed rgba(255,255,255,0.15); border-radius: 8px; padding: 40px; text-align: center; cursor: pointer; transition: border-color 0.3s;" id="dropzone">
                        <svg viewBox="0 0 24 24" fill="none" stroke="var(--primary-cyan)" stroke-width="2" style="width: 48px; height: 48px; margin-bottom: 15px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                        <p style="font-size: 0.9rem; margin-bottom: 8px;">Drag & drop your list file here, or <span style="color: var(--primary-cyan); text-decoration: underline;">Browse</span></p>
                        <p style="font-size: 0.75rem; color: var(--text-secondary);">Supports .csv, .xls, .xlsx with mobile numbers in first column</p>
                        <input type="file" id="fileInput" style="display: none;" accept=".csv,.xls,.xlsx">
                    </div>
                    <div id="fileInfo" style="margin-top: 10px; font-size: 0.85rem; color: var(--primary-cyan); display: none;"></div>
                </div>
                <div class="form-group">
                    <label for="fileSenderId">Sender ID</label>
                    <input type="text" id="fileSenderId" class="form-control" value="Helport">
                </div>
                <div class="form-group">
                    <label for="fileMessage">SMS Broadcast Message</label>
                    <textarea id="fileMessage" class="form-control" placeholder="Compose bulk message broadcast..."></textarea>
                </div>
                <button type="submit" class="btn-submit">Broadcast File</button>
            </form>
        </div>
    `;
}

function renderPhonebookView() {
    let itemsHTML = '';
    if (state.contacts.length === 0) {
        itemsHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                <p>No contacts added yet.</p>
            </div>
        `;
    } else {
        itemsHTML = `<div class="list-container">`;
        state.contacts.forEach(item => {
            itemsHTML += `
                <div class="list-item">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>${item.phone} | ${item.email}</p>
                    </div>
                    <div class="item-meta">
                        <button class="btn-submit" style="background: transparent; color: var(--primary-cyan); border: 1px solid var(--primary-cyan); padding: 4px 10px; font-size: 0.7rem; border-radius: 4px;">Edit</button>
                    </div>
                </div>
            `;
        });
        itemsHTML += `</div>`;
    }
    return `
        <div class="view-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 12px;">
                <h2 class="view-title" style="margin-bottom: 0; border: none; padding: 0;">Phonebook Contacts</h2>
                <button class="btn-submit" id="btnAddContact" style="padding: 6px 15px; font-size: 0.75rem;">+ Add Contact</button>
            </div>
            ${itemsHTML}
        </div>
    `;
}

function renderTemplateView() {
    let itemsHTML = '';
    if (state.templates.length === 0) {
        itemsHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                <p>No custom templates found.</p>
            </div>
        `;
    } else {
        itemsHTML = `<div class="list-container">`;
        state.templates.forEach(item => {
            itemsHTML += `
                <div class="list-item">
                    <div class="item-details">
                        <h4 style="color: var(--primary-cyan);">${item.title}</h4>
                        <p>${item.content}</p>
                    </div>
                    <div class="item-meta">
                        <button class="btn-submit" style="background: transparent; color: var(--primary-teal); border: 1px solid var(--primary-teal); padding: 4px 10px; font-size: 0.7rem; border-radius: 4px;">Use</button>
                    </div>
                </div>
            `;
        });
        itemsHTML += `</div>`;
    }
    return `
        <div class="view-container">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 25px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); padding-bottom: 12px;">
                <h2 class="view-title" style="margin-bottom: 0; border: none; padding: 0;">Message Templates</h2>
                <button class="btn-submit" id="btnAddTemplate" style="padding: 6px 15px; font-size: 0.75rem;">+ Create Template</button>
            </div>
            ${itemsHTML}
        </div>
    `;
}

function renderEmailToSmsView() {
    return `
        <div class="view-container">
            <h2 class="view-title">My Email to SMS</h2>
            <div style="background: rgba(0, 229, 200, 0.03); border: 1px solid rgba(0, 229, 200, 0.15); border-radius: 6px; padding: 20px; margin-bottom: 25px;">
                <h3 style="margin-bottom: 10px; color: var(--primary-cyan); font-size: 1.1rem;">How it works</h3>
                <p style="font-size: 0.88rem; line-height: 1.6; color: var(--text-secondary);">
                    Send an email to <strong style="color: #fff;">sms@gateway.helport.com</strong> from your authorized email address. 
                    Helport will convert your email into an SMS and deliver it to your specified destinations.
                </p>
            </div>
            <form id="emailToSmsForm">
                <div class="form-group">
                    <label for="authorizedEmail">Authorized Sending Email</label>
                    <input type="email" id="authorizedEmail" class="form-control" value="yourusername@helport.com" required>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 5px; display: block;">Only emails received from this address will be processed.</small>
                </div>
                <div class="form-group">
                    <label for="defaultRecipient">Default Recipient (Optional)</label>
                    <input type="text" id="defaultRecipient" class="form-control" placeholder="e.g. +1234567890">
                </div>
                <div class="form-group">
                    <label for="gatewayKey">Security Token / Gateway Key</label>
                    <input type="text" id="gatewayKey" class="form-control" value="hp_tok_8f9da924b1029c" readonly>
                </div>
                <button type="submit" class="btn-submit">Update Gateway Settings</button>
            </form>
        </div>
    `;
}

function renderPreferencesView() {
    return `
        <div class="view-container">
            <h2 class="view-title">System Preferences</h2>
            <form id="preferencesForm">
                <div class="form-group">
                    <label for="prefLanguage">System Language</label>
                    <select id="prefLanguage" class="form-control" style="background: var(--darker-bg); cursor: pointer;">
                        <option value="en">English (US)</option>
                        <option value="ph">Filipino</option>
                        <option value="es">Español</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="prefTimezone">Default Timezone</label>
                    <select id="prefTimezone" class="form-control" style="background: var(--darker-bg); cursor: pointer;">
                        <option value="GMT+8">Manila, Shanghai (GMT+8)</option>
                        <option value="GMT+0">London (GMT+0)</option>
                        <option value="GMT-5">New York (GMT-5)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="prefSender">Default Sender ID</label>
                    <input type="text" id="prefSender" class="form-control" value="Helport">
                </div>
                <button type="submit" class="btn-submit">Save Preferences</button>
            </form>
        </div>
    `;
}

function renderUserConfigView() {
    return `
        <div class="view-container">
            <h2 class="view-title">User Configuration</h2>
            <form id="configForm">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                    <div class="form-group">
                        <label for="confUsername">Username</label>
                        <input type="text" id="confUsername" class="form-control" value="yourusername">
                    </div>
                    <div class="form-group">
                        <label for="confPhone">Mobile Number</label>
                        <input type="text" id="confPhone" class="form-control" value="00000000000">
                    </div>
                </div>
                <div class="form-group">
                    <label for="confApiKey">API Credentials Key</label>
                    <div style="display: flex; gap: 10px;">
                        <input type="password" id="confApiKey" class="form-control" value="helport_api_secret_key_99342410a" readonly>
                        <button type="button" class="btn-submit" id="btnToggleApiKey" style="padding: 10px 15px; font-family: sans-serif; font-size: 0.8rem; background: transparent; border: 1px solid var(--primary-cyan); color: var(--primary-cyan);">Show</button>
                    </div>
                </div>
                <div class="form-group">
                    <label for="confCallback">Webhook / Callback URL</label>
                    <input type="url" id="confCallback" class="form-control" placeholder="https://yourdomain.com/sms/callback">
                </div>
                <button type="submit" class="btn-submit">Save Account Configuration</button>
            </form>
        </div>
    `;
}

/* ---------- Views Events Hooks ---------- */

function afterViewLoad(viewName) {
    if (viewName === 'compose') {
        const textarea = document.getElementById('composeMessage');
        const charCount = document.getElementById('charCount');
        const smsParts = document.getElementById('smsParts');
        const form = document.getElementById('composeForm');
        
        if (textarea) {
            // Check for preloaded template
            const preloaded = sessionStorage.getItem('preloadedTemplate');
            if (preloaded) {
                textarea.value = preloaded;
                sessionStorage.removeItem('preloadedTemplate');
                
                // Trigger calculation immediately
                const len = preloaded.length;
                if (charCount) charCount.textContent = `Characters: ${len}`;
                if (smsParts) {
                    const parts = len <= 160 ? 1 : Math.ceil(len / 153);
                    smsParts.textContent = `SMS Parts: ${parts}`;
                }
            }

            textarea.addEventListener('input', () => {
                const len = textarea.value.length;
                charCount.textContent = `Characters: ${len}`;
                
                // Standard GSM 03.38 SMS parts calculation (160 chars per SMS, or 153 for multi-part)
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
                const mobile = document.getElementById('composeMobile').value;
                const message = document.getElementById('composeMessage').value;
                alert(`SMS successfully queued to ${mobile}!\nMessage: "${message}"`);
                form.reset();
                charCount.textContent = `Characters: 0`;
                smsParts.textContent = `SMS Parts: 0`;
            });
        }
    }
    
    if (viewName === 'send_file') {
        const dropzone = document.getElementById('dropzone');
        const fileInput = document.getElementById('fileInput');
        const fileInfo = document.getElementById('fileInfo');
        const form = document.getElementById('sendFileForm');
        
        if (dropzone && fileInput) {
            dropzone.addEventListener('click', () => fileInput.click());
            
            fileInput.addEventListener('change', () => {
                if (fileInput.files.length > 0) {
                    const file = fileInput.files[0];
                    fileInfo.textContent = `Selected File: ${file.name} (${Math.round(file.size / 1024)} KB)`;
                    fileInfo.style.display = 'block';
                    dropzone.style.borderColor = 'var(--primary-cyan)';
                }
            });
        }
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (!fileInput.files.length) {
                    alert('Please select a list file to broadcast.');
                    return;
                }
                const msg = document.getElementById('fileMessage').value;
                alert(`Broadcast started successfully for "${fileInput.files[0].name}"!\nBroadcast Message: "${msg}"`);
                form.reset();
                fileInfo.style.display = 'none';
                dropzone.style.borderColor = 'rgba(255,255,255,0.15)';
            });
        }
    }
    
    if (viewName === 'user_config') {
        const keyInput = document.getElementById('confApiKey');
        const toggleBtn = document.getElementById('btnToggleApiKey');
        const form = document.getElementById('configForm');
        
        if (toggleBtn && keyInput) {
            toggleBtn.addEventListener('click', () => {
                if (keyInput.type === 'password') {
                    keyInput.type = 'text';
                    toggleBtn.textContent = 'Hide';
                } else {
                    keyInput.type = 'password';
                    toggleBtn.textContent = 'Show';
                }
            });
        }
        
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const username = document.getElementById('confUsername').value;
                const phone = document.getElementById('confPhone').value;
                
                // Update layout elements
                const userSpan = document.getElementById('userMetaName');
                const phoneSpan = document.getElementById('userMetaPhone');
                if (userSpan) userSpan.textContent = username;
                if (phoneSpan) phoneSpan.textContent = phone;
                
                alert('Account configurations updated successfully!');
            });
        }
    }

    if (viewName === 'preferences') {
        const form = document.getElementById('preferencesForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('System preferences saved!');
            });
        }
    }

    if (viewName === 'email_to_sms') {
        const form = document.getElementById('emailToSmsForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Email gateway settings updated!');
            });
        }
    }
    
    if (viewName === 'phonebook') {
        const addBtn = document.getElementById('btnAddContact');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                const name = prompt('Enter Contact Name:');
                const phone = prompt('Enter Mobile Number:');
                const email = prompt('Enter Email Address (optional):') || 'n/a';
                
                if (name && phone) {
                    state.contacts.push({ name, phone, email });
                    loadView('phonebook'); // Reload phonebook
                }
            });
        }
    }
    
    if (viewName === 'template') {
        const addBtn = document.getElementById('btnAddTemplate');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                const title = prompt('Enter Template Title:');
                const content = prompt('Enter Template Message Content:');
                
                if (title && content) {
                    state.templates.push({ title, content });
                    loadView('template'); // Reload templates
                }
            });
        }
    }
}
