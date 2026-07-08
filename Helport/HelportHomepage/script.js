/* ============================================
   Helport Homepage - Functionality
   Separated logic file for maintainability
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavCards();
});

/* ---------- Background Particles ---------- */
function initParticles() {
    const container = document.getElementById('bgParticles');
    if (!container) return;

    const PARTICLE_COUNT = 25;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle = document.createElement('span');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = (60 + Math.random() * 40) + '%';
        particle.style.animationDuration = (4 + Math.random() * 8) + 's';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.width = particle.style.height = (2 + Math.random() * 3) + 'px';
        container.appendChild(particle);
    }
}

/* ---------- Navigation Card Interactions ---------- */
function initNavCards() {
    const cards = document.querySelectorAll('.nav-card');

    cards.forEach(card => {
        // Keyboard accessibility
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.click();
            }
        });

        // Click handler — navigate to the card's href
        card.addEventListener('click', (e) => {
            const href = card.getAttribute('href');

            // If href is "#" or empty, show a placeholder message
            if (!href || href === '#') {
                e.preventDefault();
                showComingSoon(card);
            }
            // Otherwise, normal link navigation happens
        });
    });
}

/* ---------- Coming Soon Tooltip ---------- */
function showComingSoon(cardElement) {
    // Remove any existing tooltip
    const existing = document.querySelector('.coming-soon-tooltip');
    if (existing) existing.remove();

    const tooltip = document.createElement('div');
    tooltip.className = 'coming-soon-tooltip';
    tooltip.textContent = 'Coming Soon';

    // Style the tooltip inline (keeps CSS file clean)
    Object.assign(tooltip.style, {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%) scale(0.9)',
        background: 'rgba(0, 229, 200, 0.12)',
        border: '1px solid rgba(0, 229, 200, 0.3)',
        backdropFilter: 'blur(12px)',
        color: '#00e5c8',
        padding: '12px 28px',
        borderRadius: '50px',
        fontFamily: "'Orbitron', monospace",
        fontSize: '0.85rem',
        fontWeight: '600',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        zIndex: '1000',
        opacity: '0',
        transition: 'all 0.35s ease',
        pointerEvents: 'none',
        boxShadow: '0 8px 32px rgba(0, 229, 200, 0.15)',
    });

    document.body.appendChild(tooltip);

    // Animate in
    requestAnimationFrame(() => {
        tooltip.style.opacity = '1';
        tooltip.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Animate out and remove
    setTimeout(() => {
        tooltip.style.opacity = '0';
        tooltip.style.transform = 'translate(-50%, -50%) scale(0.9)';
        setTimeout(() => tooltip.remove(), 350);
    }, 1200);
}
