/* ============================================================
   Five Security · Site scripts (2026 refresh)
   ============================================================ */
(() => {
    'use strict';

    /* ---------- Render Lucide icons ---------- */
    const renderIcons = () => {
        if (window.lucide && typeof window.lucide.createIcons === 'function') {
            window.lucide.createIcons();
        }
    };
    renderIcons();
    // Fallback if lucide loaded after this script
    window.addEventListener('load', renderIcons);

    /* ---------- Year in footer ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Sticky nav state ---------- */
    const nav = document.getElementById('nav');
    const onScroll = () => {
        if (!nav) return;
        if (window.scrollY > 40) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');

        // Scroll progress bar
        const progress = document.getElementById('scroll-progress');
        if (progress) {
            const h = document.documentElement;
            const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight);
            progress.style.width = `${Math.min(scrolled * 100, 100)}%`;
        }

        // Hero parallax
        const parallax = document.querySelector('.parallax-bg');
        if (parallax && window.scrollY < window.innerHeight) {
            parallax.style.transform = `translate3d(0, ${window.scrollY * 0.25}px, 0) scale(1.05)`;
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu ---------- */
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('mobile-menu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const isOpen = menu.style.maxHeight && menu.style.maxHeight !== '0px';
            menu.style.maxHeight = isOpen ? '0px' : menu.scrollHeight + 'px';
            toggle.setAttribute('aria-expanded', String(!isOpen));
        });
        menu.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => { menu.style.maxHeight = '0px'; })
        );
    }

    /* ---------- Reveal on scroll ---------- */
    const reveals = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // tiny stagger inside each group
                    setTimeout(() => entry.target.classList.add('is-visible'), i * 40);
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
        reveals.forEach(el => io.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('is-visible'));
    }

    /* ---------- Animated counters ---------- */
    const counters = document.querySelectorAll('[data-counter]');
    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target || '0', 10);
        const duration = 1600;
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(target * eased).toString();
            if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    if ('IntersectionObserver' in window && counters.length) {
        const co = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    animateCounter(e.target);
                    co.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(c => co.observe(c));
    }

    /* ---------- Smooth anchor scrolling (handles external redirects) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const id = a.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    /* ---------- Contact form: open mailto with a clean body ---------- */
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = new FormData(form);
            const nombre = (data.get('Nombre') || '').toString().trim();
            const correo = (data.get('Correo') || '').toString().trim();
            const telefono = (data.get('Telefono') || '').toString().trim();
            const servicio = (data.get('Servicio') || '').toString().trim();
            const mensaje = (data.get('Mensaje') || '').toString().trim();

            const subject = `Cotización · ${servicio || 'Consulta general'} · ${nombre}`;
            const body =
`Nombre: ${nombre}
Correo: ${correo}
Teléfono: ${telefono}
Servicio: ${servicio}

Mensaje:
${mensaje}
`;

            const mailto = `mailto:fivesecurity@gmail.com?cc=administracion@fivesecurityservice.com&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
        });
    }
})();
