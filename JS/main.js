document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('header nav');
    const navContainer = nav?.querySelector('.container');
    const toggleButton = document.getElementById('responsive');
    const menu = document.getElementById('main-navigation');
    const navLinks = Array.from(document.querySelectorAll('header nav a[href^="#"]'));

    if (!nav || !toggleButton || !menu) return;

    const setMenuState = (open) => {
        nav.classList.toggle('nav-open', open);
        toggleButton.setAttribute('aria-expanded', String(open));
        toggleButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    toggleButton.addEventListener('click', () => {
        setMenuState(!nav.classList.contains('nav-open'));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const target = document.querySelector(link.hash);
            if (!target) return;

            event.preventDefault();
            const navHeight = nav.offsetHeight;
            const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            history.replaceState(null, '', link.hash);
            setMenuState(false);
        });
    });

    document.addEventListener('click', (event) => {
        if (nav.classList.contains('nav-open') && navContainer && !navContainer.contains(event.target)) {
            setMenuState(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenuState(false);
    });

    const desktopMedia = window.matchMedia('(min-width: 768px)');
    desktopMedia.addEventListener?.('change', (event) => {
        if (event.matches) setMenuState(false);
    });

    const sections = navLinks
        .map((link) => document.querySelector(link.hash))
        .filter(Boolean);

    const updateActiveLink = () => {
        const navOffset = nav.offsetHeight + 120;
        let current = sections[0];

        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= navOffset) current = section;
        });

        navLinks.forEach((link) => {
            const active = current && link.hash === `#${current.id}`;
            if (active) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
        });
    };

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    window.addEventListener('resize', updateActiveLink);
    updateActiveLink();
});