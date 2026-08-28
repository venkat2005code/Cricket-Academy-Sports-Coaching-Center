document.addEventListener('DOMContentLoaded', () => {
    // --- Theme Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Check local storage or system preference
    const currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'light');
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'; // Sun icon
    } else {
        themeToggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'; // Moon icon
    }
    
    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
        }
    });

    // --- RTL/LTR Toggle ---
    const langToggle = document.getElementById('lang-toggle');
    
    // Check local storage for direction
    const currentDir = localStorage.getItem('dir') || 'ltr';
    document.documentElement.setAttribute('dir', currentDir);
    
    // Requirement: show 'LTR' when in LTR mode, 'RTL' when in RTL mode
    langToggle.innerText = currentDir.toUpperCase();
    
    langToggle.addEventListener('click', () => {
        let dir = document.documentElement.getAttribute('dir');
        if (dir === 'ltr') {
            document.documentElement.setAttribute('dir', 'rtl');
            localStorage.setItem('dir', 'rtl');
            langToggle.innerText = 'RTL';
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            localStorage.setItem('dir', 'ltr');
            langToggle.innerText = 'LTR';
        }
    });

    // --- Mobile Menu Toggle & Actions Reflow ---
    const hamburgerBtn = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');
    
    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
                document.documentElement.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
                document.documentElement.style.overflow = '';
            }
        });

        const handleResize = () => {
            if (window.innerWidth <= 768) {
                if (navActions && navLinks && !navLinks.querySelector('.mobile-actions-container')) {
                    const mobileContainer = document.createElement('li');
                    mobileContainer.className = 'mobile-actions-container';
                    mobileContainer.style.display = 'flex';
                    mobileContainer.style.gap = '15px';
                    mobileContainer.style.padding = '15px 0 0 0';
                    mobileContainer.style.flexWrap = 'wrap';
                    mobileContainer.style.alignItems = 'center';
                    mobileContainer.style.width = '100%';
                    mobileContainer.style.borderTop = '1px solid var(--border-color)';
                    mobileContainer.style.marginTop = '10px';
                    
                    // Move all children of navActions to mobileContainer, except the hamburger
                    Array.from(navActions.children).forEach(child => {
                        if (!child.classList.contains('hamburger')) {
                            mobileContainer.appendChild(child);
                        }
                    });
                    navLinks.appendChild(mobileContainer);
                }
            } else {
                if (navActions && navLinks) {
                    // Always close menu and unlock scroll when switching to desktop
                    navLinks.classList.remove('active');
                    document.body.style.overflow = '';
                    document.documentElement.style.overflow = '';
                    
                    const mobileContainer = navLinks.querySelector('.mobile-actions-container');
                    if (mobileContainer) {
                        Array.from(mobileContainer.children).forEach(child => {
                            navActions.appendChild(child);
                        });
                        mobileContainer.remove();
                    }
                }
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial check
    }
});
