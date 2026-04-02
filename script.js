// ── Animated metric counters on scroll ──────────────────
const items = document.querySelectorAll('.impact-item');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        // stagger delay
        setTimeout(() => {
            el.classList.add('visible');
            const target = parseInt(el.dataset.target);
            const countEl = el.querySelector('.count');
            let current = 0;
            const duration = 1200; // ms
            const steps = 60;
            const increment = target / steps;
            const interval = duration / steps;
            const timer = setInterval(() => {
                current = Math.min(current + increment, target);
                countEl.textContent = Math.floor(current);
                if (current >= target) clearInterval(timer);
            }, interval);
        }, idx * 120);
        observer.unobserve(el);
    });
}, { threshold: 0.3 });

items.forEach(el => observer.observe(el));

// ── Fade-up on scroll for cards ─────────────────────────
const fadeTargets = document.querySelectorAll('.featured-card, .small-card, .skill-group, .about-block');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.transitionDelay = `${idx * 40}ms`;
        el.classList.add('fade-in');
        fadeObserver.unobserve(el);
    });
}, { threshold: 0.1 });

fadeTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    fadeObserver.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
});

// add to CSS dynamically
const style = document.createElement('style');
style.textContent = `.fade-in { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ── Nav active state on scroll ───────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.style.color = link.getAttribute('href') === `#${entry.target.id}`
                    ? 'var(--accent)'
                    : '';
            });
        }
    });
}, { threshold: 0.5 });

sections.forEach(s => navObserver.observe(s));
