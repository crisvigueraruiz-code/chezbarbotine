/* =========================================================
   CHEZ BARBOTINE — comportement du site
   Les contenus modifiables viennent de /data/*.json (édités via /admin).
   Si un fichier JSON ne charge pas, le texte écrit dans le HTML reste affiché.
   ========================================================= */
(function () {
    'use strict';

    const root = document.documentElement;
    const reduced = root.classList.contains('rm');
    const hasGsap = typeof window.gsap !== 'undefined';
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let lenis = null;
    let siteData = null;

    /* ---------- Utilitaires ---------- */
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
    }

    async function loadJSON(path) {
        try {
            const res = await fetch(path, { cache: 'no-cache' });
            if (!res.ok) throw new Error(res.status + ' ' + res.statusText);
            return await res.json();
        } catch (err) {
            console.warn('[Chez Barbotine] Impossible de charger ' + path, err);
            return null;
        }
    }

    function safeStorage(method, key, value) {
        try { return sessionStorage[method](key, value); } catch (e) { return null; }
    }

    /* ---------- 1. Défilement fluide + ancres ---------- */
    function initScroll() {
        if (!reduced && hasGsap && typeof window.Lenis !== 'undefined') {
            lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
            if (window.ScrollTrigger) {
                gsap.registerPlugin(ScrollTrigger);
                lenis.on('scroll', ScrollTrigger.update);
            }
            gsap.ticker.add((time) => lenis.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
        }

        document.querySelectorAll('a[href^="#"]').forEach((link) => {
            link.addEventListener('click', (e) => {
                const id = link.getAttribute('href');
                if (id.length < 2) return;
                const target = document.querySelector(id);
                if (!target) return;
                e.preventDefault();
                closeMenu();
                if (lenis) lenis.scrollTo(target, { offset: -40 });
                else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
                history.replaceState(null, '', id);
            });
        });
    }

    /* ---------- 2. Menu mobile ---------- */
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    function setMenu(open) {
        if (!menuBtn || !mobileMenu) return;
        root.classList.toggle('menu-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
        mobileMenu.inert = !open;
        document.body.style.overflow = open ? 'hidden' : '';
        if (lenis) open ? lenis.stop() : lenis.start();
    }
    function closeMenu() { setMenu(false); }

    function initMenu() {
        if (!menuBtn || !mobileMenu) return;
        mobileMenu.inert = true;
        menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
        mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
        window.matchMedia('(min-width: 821px)').addEventListener('change', (e) => { if (e.matches) closeMenu(); });
    }

    /* ---------- 3. Transition entre pages ---------- */
    function initTransitions() {
        const curtain = document.getElementById('curtain');
        if (!curtain || reduced) return;

        // Arrivée : le rideau (déjà en place via la classe .curtain-in) se retire.
        requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('curtain-in')));

        // Retour arrière du navigateur : on ne laisse jamais le rideau fermé.
        window.addEventListener('pageshow', (e) => {
            if (e.persisted) { curtain.classList.remove('cover'); root.classList.remove('curtain-in'); }
        });

        document.querySelectorAll('a.page-link').forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                if (/^(https?:|mailto:|tel:|#)/.test(href) || link.target === '_blank') return;
                // Même page (ex. logo depuis l'accueil) : on laisse faire le navigateur.
                if (new URL(href, location.href).pathname === location.pathname && !href.includes('#')) return;
                e.preventDefault();
                safeStorage('setItem', 'curtain', '1');
                curtain.classList.add('cover');
                setTimeout(() => { window.location.href = href; }, 650);
            });
        });
    }

    /* ---------- 4. Curseur personnalisé (souris uniquement) ---------- */
    let cursor, cursorText;
    function initCursor() {
        cursor = document.getElementById('cursor');
        cursorText = document.getElementById('cursor-text');
        if (!cursor || !finePointer || reduced || !hasGsap) return;

        const moveX = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power2.out' });
        const moveY = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power2.out' });
        document.addEventListener('mousemove', (e) => {
            root.classList.add('has-cursor');
            moveX(e.clientX); moveY(e.clientY);
        });
        document.addEventListener('mouseleave', () => root.classList.remove('has-cursor'));
        bindCursorHover(document);
    }

    function bindCursorHover(scope) {
        if (!cursor || !finePointer || reduced) return;
        scope.querySelectorAll('a, button').forEach((node) => {
            if (node.dataset.cursorBound) return;
            node.dataset.cursorBound = '1';
            node.addEventListener('mouseenter', () => {
                const label = node.getAttribute('data-cursor');
                if (label && cursorText) { cursorText.textContent = label; cursor.classList.add('show-text'); }
                else cursor.classList.add('hover');
            });
            node.addEventListener('mouseleave', () => cursor.classList.remove('hover', 'show-text'));
        });
    }

    /* ---------- 5. Barre de progression ---------- */
    function initProgress() {
        const bar = document.getElementById('scroll-progress');
        if (!bar) return;
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
        };
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        update();
    }

    /* ---------- 6. Apparition au défilement ---------- */
    let revealObserver = null;
    function initReveal() {
        if (reduced || !('IntersectionObserver' in window)) {
            document.querySelectorAll('.reveal-up').forEach((n) => n.classList.add('in'));
            return;
        }
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
        document.querySelectorAll('.reveal-up').forEach((n) => revealObserver.observe(n));
    }
    function observeReveal(node) {
        if (revealObserver) revealObserver.observe(node);
        else node.classList.add('in');
    }

    /* ---------- 7. Hero + préchargeur ---------- */
    function splitWords(line) {
        const words = line.textContent.trim().split(/\s+/);
        line.classList.add('split');
        const em = line.querySelector('em');
        line.textContent = '';
        words.forEach((w, i) => {
            const span = el('span', 'word');
            if (em) { const inner = el('em', '', w); span.appendChild(inner); } else span.textContent = w;
            line.appendChild(span);
            if (i < words.length - 1) line.appendChild(document.createTextNode(' '));
        });
    }

    function initHero() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        hero.querySelectorAll('h1 .line').forEach(splitWords);

        if (!hasGsap || reduced) {
            const pre = document.getElementById('preloader');
            if (pre) pre.remove();
            return;
        }

        const tl = gsap.timeline({ delay: 0.1 });
        const pre = document.getElementById('preloader');
        if (pre && root.classList.contains('first-visit')) {
            tl.to('.preloader-text span', { y: 0, yPercent: 0, duration: 0.9, ease: 'power4.out' })
              .to(pre, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', delay: 0.2, onComplete: () => pre.remove() });
        } else if (pre) {
            pre.remove();
        }
        tl.to('.hero h1 .word', { y: 0, yPercent: 0, duration: 1.1, stagger: 0.09, ease: 'power4.out' }, pre ? '-=0.5' : 0)
          .from('.hero-content p', { opacity: 0, y: 20, duration: 0.9 }, '-=0.7');

        if (window.ScrollTrigger && document.getElementById('hero-img')) {
            gsap.to('#hero-img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        }
    }

    /* ---------- 8. Parcours terre / geste / feu ---------- */
    function initJourney() {
        const section = document.querySelector('.journey-section');
        if (!section || reduced || !hasGsap || !window.ScrollTrigger) return;

        const texts = gsap.utils.toArray('.j-text', section);
        const imgs = gsap.utils.toArray('.j-img', section);
        if (!texts.length) return;

        gsap.set(texts, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
        gsap.set(imgs, { autoAlpha: 0, scale: 1.1 });
        gsap.set(texts[0], { autoAlpha: 1 });
        if (imgs[0]) gsap.set(imgs[0], { autoAlpha: 1, scale: 1 });

        const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.6 }
        });
        // Chaque étape : 2 unités de pause, 1 unité de fondu vers la suivante.
        for (let i = 0; i < texts.length - 1; i++) {
            const t = i * 3 + 2;
            tl.to(texts[i], { autoAlpha: 0, y: -40, duration: 1 }, t)
              .fromTo(texts[i + 1], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1, immediateRender: false }, t);
            if (imgs[i]) tl.to(imgs[i], { autoAlpha: 0, scale: 1.05, duration: 1 }, t);
            if (imgs[i + 1]) tl.fromTo(imgs[i + 1], { autoAlpha: 0, scale: 1.1 }, { autoAlpha: 1, scale: 1, duration: 1, immediateRender: false }, t);
        }
        tl.to({}, { duration: 2 }); // pause finale
    }

    /* ---------- 9. Contenus éditables : réglages du site ---------- */
    function applySite(data) {
        if (!data) return;
        const c = data.contact || {};

        document.querySelectorAll('[data-helloasso]').forEach((a) => { if (c.adhesion) a.href = c.adhesion; });
        document.querySelectorAll('[data-instagram]').forEach((a) => { if (c.instagram) a.href = c.instagram; });
        document.querySelectorAll('[data-email]').forEach((a) => {
            if (!c.email) return;
            a.href = 'mailto:' + c.email;
            if (a.hasAttribute('data-email-text')) a.textContent = c.email;
        });

        const hero = data.hero || {};
        const lines = document.querySelectorAll('.hero h1 .line');
        if (hero.ligne1 && lines[0]) lines[0].textContent = hero.ligne1;
        if (hero.ligne2 && lines[1]) { lines[1].textContent = ''; lines[1].appendChild(el('em', '', hero.ligne2)); }
        const sub = document.getElementById('hero-sub');
        if (hero.sous_titre && sub) sub.textContent = hero.sous_titre;

        const a = data.annonce || {};
        const banner = document.getElementById('announce');
        if (banner && a.afficher && a.texte) {
            const key = 'announce:' + a.texte;
            if (!safeStorage('getItem', key)) {
                banner.querySelector('p').textContent = a.texte;
                banner.hidden = false;
                banner.querySelector('button').addEventListener('click', () => { banner.hidden = true; safeStorage('setItem', key, '1'); });
            }
        }
    }

    /* ---------- 10. Cours (depuis data/cours.json) ---------- */
    function buildCours(c, index) {
        const contact = (siteData && siteData.contact) || {};
        const statut = c.statut || 'dispo';
        const hello = c.link || contact.adhesion || 'https://www.helloasso.com/associations/chez-barbotine';
        const mail = 'mailto:' + (contact.email || 'chebarbotine@gmail.com') + '?subject=' + encodeURIComponent('Renseignements — ' + (c.title || 'cours'));

        let node;
        if (statut === 'complet') {
            node = el('div', 'cours-item is-full reveal-up');
        } else {
            node = el('a', 'cours-item reveal-up');
            if (statut === 'bientot') {
                node.href = mail;
                node.setAttribute('data-cursor', 'Écrire');
            } else {
                node.href = hello;
                node.setAttribute('data-cursor', 'Réserver');
                if (/^https?:/.test(hello)) { node.target = '_blank'; node.rel = 'noopener'; }
            }
        }
        if (c.image) node.setAttribute('data-image', c.image);
        node.style.transitionDelay = Math.min(index, 4) * 60 + 'ms';

        const title = el('div', 'cours-title');
        title.appendChild(el('h3', '', c.title));
        if (statut === 'complet') title.appendChild(el('span', 'badge', 'Complet'));
        if (statut === 'bientot') title.appendChild(el('span', 'badge', 'Bientôt'));

        const desc = el('p', 'cours-desc', c.description);
        if (c.note) desc.appendChild(el('small', 'cours-note', c.note));

        node.append(title, desc, el('span', 'cours-price', c.price));
        if (node.target === '_blank') node.appendChild(el('span', 'sr-only', ' (s’ouvre dans un nouvel onglet)'));
        return node;
    }

    function initHoverReveal(container) {
        const reveal = document.getElementById('hover-reveal');
        const img = document.getElementById('hover-img');
        if (!reveal || !img || !finePointer || reduced || !hasGsap) return;
        const moveX = gsap.quickTo(reveal, 'x', { duration: 0.4, ease: 'power2.out' });
        const moveY = gsap.quickTo(reveal, 'y', { duration: 0.4, ease: 'power2.out' });
        container.querySelectorAll('.cours-item[data-image]').forEach((item) => {
            item.addEventListener('mouseenter', () => { img.src = item.dataset.image; reveal.classList.add('active'); });
            item.addEventListener('mouseleave', () => reveal.classList.remove('active'));
            item.addEventListener('mousemove', (e) => { moveX(e.clientX + 24); moveY(e.clientY + 24); });
        });
    }

    async function initCours() {
        const container = document.getElementById('cours-container');
        if (!container) return;

        const data = await loadJSON('data/cours.json');
        const list = data && Array.isArray(data.cours) ? data.cours.filter((c) => c && c.actif !== false && c.title) : null;

        container.textContent = '';
        if (!list) {
            const p = el('p', 'cours-empty', 'Le programme ne s’affiche pas pour le moment. Écrivez-nous à ');
            const a = el('a', '', 'chebarbotine@gmail.com');
            a.href = 'mailto:chebarbotine@gmail.com';
            p.append(a, '.');
            container.appendChild(p);
            return;
        }
        if (!list.length) {
            container.appendChild(el('p', 'cours-empty', 'Les prochaines sessions seront annoncées bientôt.'));
            return;
        }

        list.forEach((c, i) => { const node = buildCours(c, i); container.appendChild(node); observeReveal(node); });
        bindCursorHover(container);
        initHoverReveal(container);
        if (window.ScrollTrigger) ScrollTrigger.refresh();
    }

    /* ---------- 11. Galerie + visionneuse ---------- */
    async function initGallery() {
        const grid = document.getElementById('gallery');
        if (!grid) return;

        const data = await loadJSON('data/galerie.json');
        const photos = data && Array.isArray(data.photos) ? data.photos.filter((p) => p && p.image) : [];
        grid.textContent = '';
        if (!photos.length) {
            grid.appendChild(el('p', 'gal-empty', 'Les photos arrivent bientôt.'));
            return;
        }

        const dialog = document.getElementById('lightbox');
        const lbImg = document.getElementById('lb-img');
        const lbCap = document.getElementById('lb-cap');
        let current = 0;

        function show(i) {
            current = (i + photos.length) % photos.length;
            lbImg.src = photos[current].image;
            lbImg.alt = photos[current].legende || 'Création en céramique';
            lbCap.textContent = photos[current].legende || '';
        }

        photos.forEach((p, i) => {
            const btn = el('button', 'gal-item');
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Agrandir : ' + (p.legende || 'photo ' + (i + 1)));
            const img = el('img');
            img.src = p.image; img.alt = p.legende || ''; img.loading = 'lazy'; img.decoding = 'async';
            btn.appendChild(img);
            btn.addEventListener('click', () => { show(i); if (dialog.showModal) dialog.showModal(); if (lenis) lenis.stop(); });
            grid.appendChild(btn);
        });
        bindCursorHover(grid);

        if (!dialog) return;
        const close = () => dialog.close();
        document.getElementById('lb-close').addEventListener('click', close);
        document.getElementById('lb-prev').addEventListener('click', () => show(current - 1));
        document.getElementById('lb-next').addEventListener('click', () => show(current + 1));
        dialog.addEventListener('close', () => { if (lenis) lenis.start(); });
        dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
        dialog.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') show(current - 1);
            if (e.key === 'ArrowRight') show(current + 1);
        });
    }

    /* ---------- Démarrage ---------- */
    document.addEventListener('DOMContentLoaded', async () => {
        initMenu();
        initScroll();
        initTransitions();
        initCursor();
        initProgress();
        initReveal();

        // On applique d'abord les réglages (texte du hero) puis on lance l'animation.
        siteData = await loadJSON('data/site.json');
        applySite(siteData);
        initHero();
        initJourney();
        initCours();
        initGallery();
        if (window.ScrollTrigger) window.addEventListener('load', () => ScrollTrigger.refresh());
    });
})();
