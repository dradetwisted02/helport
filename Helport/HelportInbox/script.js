/* ============================================
   Helport Inbox Page - Functionality
   Separated logic file for maintainability
   ============================================ */

// Inbox conversations mock data
let conversations = [
    {
        id: 1,
        sender: '+1234567890',
        unread: true,
        lastTime: '10 mins ago',
        messages: [
            { id: 101, type: 'incoming', content: 'Hello! Your verification code is 4820.', time: '10 mins ago' }
        ]
    },
    {
        id: 2,
        sender: 'HelportAlert',
        unread: false,
        lastTime: '2 hours ago',
        messages: [
            { id: 201, type: 'incoming', content: 'Backup system has completed successfully.', time: '4 hours ago' },
            { id: 202, type: 'incoming', content: 'Alert: CPU usage exceeded 85% on node-2.', time: '2 hours ago' }
        ]
    },
    {
        id: 3,
        sender: '+1987654321',
        unread: false,
        lastTime: '1 day ago',
        messages: [
            { id: 301, type: 'incoming', content: 'Meeting scheduled for tomorrow at 2:00 PM.', time: '1 day ago' },
            { id: 302, type: 'outgoing', content: 'Can we move it to 3:00 PM?', time: '1 day ago' },
            { id: 303, type: 'incoming', content: 'Yes, that works fine.', time: '1 day ago' }
        ]
    }
];

let activeConversationId = null;
let currentFilter = 'all'; // 'all', 'unread', 'read'
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    renderConversations();
    initSearchAndFilter();
    initReplyForm();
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

/* ---------- Render Conversations List ---------- */
function renderConversations() {
    const listContainer = document.getElementById('msgItems');
    if (!listContainer) return;

    listContainer.innerHTML = '';

    const filtered = conversations.filter(conv => {
        // Filter by unread state
        if (currentFilter === 'unread' && !conv.unread) return false;
        if (currentFilter === 'read' && conv.unread) return false;

        // Filter by search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const senderMatch = conv.sender.toLowerCase().includes(query);
            const msgMatch = conv.messages.some(m => m.content.toLowerCase().includes(query));
            return senderMatch || msgMatch;
        }

        return true;
    });

    if (filtered.length === 0) {
        listContainer.innerHTML = `
            <div style="padding: 30px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">
                No messages found
            </div>
        `;
        return;
    }

    filtered.forEach(conv => {
        const lastMsg = conv.messages[conv.messages.length - 1];
        const isUnreadClass = conv.unread ? 'unread' : '';
        const isActiveClass = conv.id === activeConversationId ? 'active' : '';

        const itemHTML = `
            <div class="msg-item ${isUnreadClass} ${isActiveClass}" data-id="${conv.id}">
                <div class="msg-header">
                    <span class="msg-sender">${conv.sender}</span>
                    <span class="msg-time">${conv.lastTime}</span>
                </div>
                <div class="msg-preview">${lastMsg.content}</div>
            </div>
        `;
        
        listContainer.insertAdjacentHTML('beforeend', itemHTML);
    });

    // Attach click events
    document.querySelectorAll('.msg-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.getAttribute('data-id'));
            selectConversation(id);
        });
    });
}

/* ---------- Select & Render Active Conversation ---------- */
function selectConversation(id) {
    activeConversationId = id;
    
    // Find conversation
    const convIndex = conversations.findIndex(c => c.id === id);
    if (convIndex === -1) return;

    // Mark as read
    conversations[convIndex].unread = false;

    // Render updated lists & details
    renderConversations();
    renderConversationDetail(conversations[convIndex]);
}

function renderConversationDetail(conv) {
    const detailPane = document.getElementById('msgDetailPane');
    if (!detailPane) return;

    // Render full messaging view
    detailPane.innerHTML = `
        <div class="detail-header">
            <div class="detail-sender-info">
                <h3>${conv.sender}</h3>
                <p>Status: Active Gateway Connection</p>
            </div>
            <div class="detail-actions">
                <button class="action-btn" id="btnMarkUnread">Mark Unread</button>
                <button class="action-btn delete" id="btnDeleteConversation">Delete</button>
            </div>
        </div>
        <div class="conversation-thread" id="conversationThread">
            ${conv.messages.map(msg => `
                <div class="bubble ${msg.type}">
                    <div>${msg.content}</div>
                    <div class="bubble-meta">${msg.time}</div>
                </div>
            `).join('')}
        </div>
        <div class="reply-pane">
            <form class="reply-form" id="replyForm">
                <input type="text" id="replyInput" class="reply-input" placeholder="Type quick reply to ${conv.sender}..." autocomplete="off" required>
                <button type="submit" class="reply-submit">
                    <svg viewBox="0 0 24 24" stroke="currentColor">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                </button>
            </form>
        </div>
    `;

    // Scroll to bottom of conversation thread
    const thread = document.getElementById('conversationThread');
    if (thread) thread.scrollTop = thread.scrollHeight;

    // Hook detail listeners
    document.getElementById('btnMarkUnread').addEventListener('click', () => {
        conv.unread = true;
        activeConversationId = null;
        renderConversations();
        renderEmptyState();
    });

    document.getElementById('btnDeleteConversation').addEventListener('click', () => {
        if (confirm(`Are you sure you want to delete the conversation with ${conv.sender}?`)) {
            conversations = conversations.filter(c => c.id !== conv.id);
            activeConversationId = null;
            renderConversations();
            renderEmptyState();
        }
    });

    // Reinitialize reply form listener
    initReplyForm();
}

function renderEmptyState() {
    const detailPane = document.getElementById('msgDetailPane');
    if (!detailPane) return;

    detailPane.innerHTML = `
        <div class="empty-detail">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            <p>Select a message to read details and reply.</p>
        </div>
    `;
}

/* ---------- Search and Filters Controls ---------- */
function initSearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderConversations();
        });
    }

    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            currentFilter = tab.getAttribute('data-filter');
            renderConversations();
        });
    });
}

/* ---------- Quick Reply Form Submission ---------- */
function initReplyForm() {
    const form = document.getElementById('replyForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const input = document.getElementById('replyInput');
        const content = input.value.trim();

        if (content && activeConversationId !== null) {
            const convIndex = conversations.findIndex(c => c.id === activeConversationId);
            if (convIndex !== -1) {
                // Add new message
                const newMsg = {
                    id: Date.now(),
                    type: 'outgoing',
                    content: content,
                    time: 'Just now'
                };
                conversations[convIndex].messages.push(newMsg);
                conversations[convIndex].lastTime = 'Just now';

                // Re-render conversation details & list items
                renderConversationDetail(conversations[convIndex]);
                renderConversations();

                input.value = '';
            }
        }
    });
}
