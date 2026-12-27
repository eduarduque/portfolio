// Scroll fade-in
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card, .timeline-item, .about-grid, .contact-wrapper').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 220) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

function setMenu(open) {
    navLinksEl.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => {
    setMenu(!navLinksEl.classList.contains('open'));
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinksEl.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
    }
});

// Close mobile nav on link click
navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});
