// ============================================
// Alvaro Cardenas Orozco — sitio personal
// Menú móvil y aparición al desplazarse
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // ===== MENÚ MÓVIL =====
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    const setMenu = (open) => {
        links.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };

    toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && links.classList.contains('open')) {
            setMenu(false);
            toggle.focus();
        }
    });

    // ===== COPIAR ENLACE DE UN ARTÍCULO =====
    document.querySelectorAll('[data-share="copiar"]').forEach(btn => {
        btn.addEventListener('click', () => {
            const label = btn.textContent;
            const done = () => { btn.textContent = 'Enlace copiado'; setTimeout(() => { btn.textContent = label; }, 2000); };
            if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.url).then(done, () => {});
        });
    });

    // ===== LECTURAS DE ARTÍCULOS =====
    // Contador en Abacus (sin cookies). Suma una vez por navegador y solo se muestra desde 50.
    const VIEWS_API = 'https://abacus.jasoncameron.dev';
    const VIEWS_NS = 'alvarocardenasorozco-com';
    const VIEWS_MIN = 50;
    document.querySelectorAll('[data-views]').forEach(el => {
        const slug = el.dataset.slug;
        let mode = 'get';
        if (el.dataset.views === 'hit' && !navigator.webdriver) {
            try {
                if (!localStorage.getItem('leido:' + slug)) { mode = 'hit'; localStorage.setItem('leido:' + slug, '1'); }
            } catch (e) { mode = 'hit'; }
        }
        fetch(`${VIEWS_API}/${mode}/${VIEWS_NS}/${slug}`)
            .then(r => (r.ok ? r.json() : null))
            .then(d => {
                const n = d && d.value;
                if (n >= VIEWS_MIN) { el.querySelector('span').textContent = n.toLocaleString('es-CO'); el.hidden = false; }
            })
            .catch(() => {});
    });

    // ===== MENÚ «RECURSOS» DE CADA LIBRO =====
    // Se cierra al elegir una opción, al tocar fuera, al abrir otro o con Escape.
    const menus = document.querySelectorAll('.rx-menu');
    if (menus.length) {
        document.addEventListener('click', (e) => menus.forEach(m => {
            if (m.open && (!m.contains(e.target) || e.target.closest('.rx-menu a'))) m.open = false;
        }));
        document.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape') return;
            menus.forEach(m => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
        });
    }

    // ===== VISTAS Y DESCARGAS DE ZENODO =====
    // assets/metricas.json se actualiza cada lunes (_herramientas/metricas.py). Cada obra se muestra desde 100 descargas.
    const METRICAS_MIN = 100;
    const fichas = document.querySelectorAll('[data-metricas]');
    if (fichas.length) {
        const num = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
        const dia = (f) => new Date(f + 'T12:00:00').toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
        const texto = (m) => `${num(m.vistas)} vistas · ${num(m.descargas)} descargas en Zenodo · actualizado el ${dia(m.fecha)}`;
        fetch('assets/metricas.json', { cache: 'no-cache' })
            .then(r => (r.ok ? r.json() : null))
            .then(datos => {
                if (!datos) return;
                fichas.forEach(el => {
                    const m = datos[el.dataset.metricas];
                    if (m && m.descargas >= METRICAS_MIN) { el.textContent = texto(m); el.hidden = false; }
                });
                const total = document.querySelector('[data-metricas-total]');
                const tomos = [...document.querySelectorAll('#milc [data-metricas]')].map(el => datos[el.dataset.metricas]);
                if (total && tomos.length && tomos.every(Boolean)) {
                    total.textContent = 'Toda la colección: ' + texto({
                        vistas: tomos.reduce((s, m) => s + m.vistas, 0),
                        descargas: tomos.reduce((s, m) => s + m.descargas, 0),
                        fecha: tomos.map(m => m.fecha).sort()[0]
                    });
                    total.hidden = false;
                }
            })
            .catch(() => {});
    }

    // ===== APARICIÓN AL DESPLAZARSE =====
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('visible'));
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    // Escalonar las tarjetas dentro de cada rejilla
    document.querySelectorAll('.hero, .services, .quotes').forEach(grid => {
        grid.querySelectorAll('.reveal').forEach((el, i) => {
            el.style.transitionDelay = `${i * 0.08}s`;
        });
    });

    items.forEach(el => observer.observe(el));
});
