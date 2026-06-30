/* ==========================================================================
   🏫 MAJESTIC PRIMARY & HIGH SCHOOL - REDESIGNED HEADER FUNCTIONALITY
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. STICKY HEADER SCROLL EFFECT (Desktop and Mobile)
    const navbar = document.querySelector('.redesigned-navbar');
    const mobileHeader = document.querySelector('.redesigned-mobile-header');
    
    const handleScroll = () => {
        const scrollTop = window.scrollY;
        
        if (navbar) {
            if (scrollTop > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        
        if (mobileHeader) {
            if (scrollTop > 10) {
                mobileHeader.classList.add('scrolled');
            } else {
                mobileHeader.classList.remove('scrolled');
            }
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial invocation

    // 2. HIGHLIGHT ACTIVE MENU TAB & PARENT DROPDOWNS
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-links .nav-item');

    navItems.forEach(item => {
        const link = item.querySelector('a');
        const dropdownLinks = item.querySelectorAll('.nav-dropdown a');
        let isChildActive = false;

        dropdownLinks.forEach(subLink => {
            const subHref = subLink.getAttribute('href');
            if (subHref && subHref === currentPath) {
                subLink.classList.add('active');
                subLink.style.color = 'var(--header-green)';
                subLink.style.backgroundColor = 'var(--header-light-bg)';
                isChildActive = true;
            }
        });

        if (link) {
            const href = link.getAttribute('href');
            if (href === currentPath || isChildActive) {
                item.classList.add('active');
            }
        }
    });

    // 3. ACTION BUTTONS CLICK RIPPLE EFFECT
    const actionBtns = document.querySelectorAll('.navbar-enquire-btn, .navbar-login-btn');
    actionBtns.forEach(button => {
        button.addEventListener('click', function (e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const circle = document.createElement('span');
            circle.style.position = 'absolute';
            circle.style.backgroundColor = 'rgba(255, 255, 255, 0.45)';
            circle.style.width = '120px';
            circle.style.height = '120px';
            circle.style.borderRadius = '50%';
            circle.style.left = `${x - 60}px`;
            circle.style.top = `${y - 60}px`;
            circle.style.transform = 'scale(0)';
            circle.style.transition = 'transform 0.5s ease-out, opacity 0.5s ease-out';
            circle.style.pointerEvents = 'none';
            circle.style.opacity = '1';

            const oldRipple = button.querySelector('.ripple-effect');
            if (oldRipple) oldRipple.remove();

            circle.classList.add('ripple-effect');
            button.appendChild(circle);

            requestAnimationFrame(() => {
                circle.style.transform = 'scale(2.5)';
                circle.style.opacity = '0';
            });

            setTimeout(() => {
                circle.remove();
            }, 600);
        });
    });
});
