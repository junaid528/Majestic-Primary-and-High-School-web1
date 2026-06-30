document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    // 🌟 DYNAMIC DESKTOP NAVBAR UNIFICATION & ANNOUNCEMENT TICKER
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const isAboutActive = ['guiding-philosophy.html', 'about.html'].includes(currentPath);
        const isSchoolInfoActive = [
            'academics.html', 'school-timings.html', 'parent-guidelines.html', 
            'student-guidelines.html', 'excellence-gallery.html', 'events.html', 'safety-security.html'
        ].includes(currentPath);
        const isFacilitiesActive = ['campus-facilities.html', 'facilities.html', 'science-laboratory.html', 'computer-laboratory.html', 'kids-playground.html', 'islamiyat-quran.html', 'seminar-hall.html'].includes(currentPath);
        const isAdmissionsActive = ['admissions.html', 'registration.html'].includes(currentPath);
        const isAchievementsActive = ['student-achievements.html', 'academic-outcomes.html'].includes(currentPath);

        navLinks.innerHTML = `
            <li class="nav-item ${currentPath === 'index.html' ? 'active' : ''}"><a href="index.html">Home</a></li>
            <li class="nav-item has-dropdown ${isAboutActive ? 'active' : ''}">
                <a href="about.html">About <i class="fas fa-chevron-down"></i></a>
                <ul class="nav-dropdown">
                    <li><a href="guiding-philosophy.html">Vision & Mission</a></li>
                    <li><a href="about.html">History</a></li>
                </ul>
            </li>
            <li class="nav-item ${currentPath === 'chairman.html' ? 'active' : ''}"><a href="chairman.html">Chairman</a></li>
            <li class="nav-item ${currentPath === 'academics.html' ? 'active' : ''}"><a href="academics.html">Academics</a></li>
            <li class="nav-item has-dropdown ${isSchoolInfoActive ? 'active' : ''}">
                <a href="#">School Information <i class="fas fa-chevron-down"></i></a>
                <ul class="nav-dropdown">
                    <li><a href="academics.html">Curriculum</a></li>
                    <li><a href="school-timings.html">School Timings</a></li>
                    <li><a href="parent-guidelines.html">Parent Guidelines</a></li>
                    <li><a href="student-guidelines.html">Student Guidelines</a></li>
                    <li><a href="excellence-gallery.html">Gallery</a></li>
                    <li><a href="events.html">Events</a></li>
                    <li><a href="safety-security.html">Transport</a></li>
                </ul>
            </li>
            <li class="nav-item has-dropdown ${isFacilitiesActive ? 'active' : ''}">
                <a href="campus-facilities.html">Campus Facilities <i class="fas fa-chevron-down"></i></a>
                <ul class="nav-dropdown">
                    <li><a href="campus-facilities.html">Campus Facilities (Main)</a></li>
                    <li><a href="science-laboratory.html">Science Lab</a></li>
                    <li><a href="computer-laboratory.html">Computer Lab</a></li>
                    <li><a href="kids-playground.html">Playground</a></li>
                    <li><a href="islamiyat-quran.html">Islamiyat & Quran Classes</a></li>
                    <li><a href="seminar-hall.html">Seminar Hall</a></li>
                </ul>
            </li>
            <li class="nav-item has-dropdown ${isAdmissionsActive ? 'active' : ''}">
                <a href="admissions.html">Admissions <i class="fas fa-chevron-down"></i></a>
                <ul class="nav-dropdown">
                    <li><a href="admissions.html">Admission Guidelines</a></li>
                    <li><a href="registration.html">Registration Form</a></li>
                </ul>
            </li>
            <li class="nav-item has-dropdown ${isAchievementsActive ? 'active' : ''}">
                <a href="#">Achievements <i class="fas fa-chevron-down"></i></a>
                <ul class="nav-dropdown">
                    <li><a href="student-achievements.html">Student Achievements</a></li>
                    <li><a href="academic-outcomes.html">Academic Outcomes</a></li>
                </ul>
            </li>
            <li class="nav-item ${currentPath === 'contact.html' ? 'active' : ''}"><a href="contact.html">Contact</a></li>
        `;
    }

    // 🌟 DYNAMIC PORTAL LOGIN SANITIZATION (Removing Parent Login & Clean Spacing)
    document.querySelectorAll('.portal-logins').forEach(el => {
        el.innerHTML = `
            <a href="login.html" class="portal-link">Student Login</a>
            <span class="divider">|</span>
            <a href="admin-login.html" class="portal-link">Staff Login</a>
        `;
    });

    // Remove Enquire Now button completely from Desktop header actions
    const enquireBtn = document.querySelector('.navbar-enquire-btn');
    if (enquireBtn) {
        enquireBtn.remove();
    }

    // Dynamic continuous news ticker update
    const newsTicker = document.querySelector('.news-ticker');
    if (newsTicker) {
        newsTicker.innerHTML = `
            <div class="ticker-content" style="display: inline-block; padding-left: 100%; animation: ticker-scroll 32s linear infinite; white-space: nowrap;">
                <span style="display: inline-block; padding-right: 120px; font-weight: 700; letter-spacing: 0.5px;">✦ "Education is the most powerful weapon which you can use to change the world." ✦</span>
                <span style="display: inline-block; padding-right: 120px; font-weight: 700; letter-spacing: 0.5px;">✦ "The future belongs to those who prepare for it today." ✦</span>
                <span style="display: inline-block; padding-right: 120px; font-weight: 700; letter-spacing: 0.5px;">✦ "Shaping Minds, Building Character, Creating Future Leaders." ✦</span>
            </div>
        `;
    }

    const hamburgers = document.querySelectorAll('.hamburger');
    if (hamburgers.length === 0) return;

    // Accessibility attributes for hamburgers
    hamburgers.forEach(hamburger => {
        hamburger.setAttribute('role', 'button');
        hamburger.setAttribute('tabindex', '0');
        hamburger.setAttribute('aria-label', 'Open navigation menu');
        hamburger.setAttribute('aria-expanded', 'false');
    });

    // Create the overlay if it doesn't exist
    let overlay = document.querySelector('.mobile-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';
        body.appendChild(overlay);
    }

    // Always create a clean, fresh mobile drawer to avoid page duplication
    let navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.remove();
    }

    // Build the container
    navMenu = document.createElement('nav');
    navMenu.className = 'nav-menu';
    navMenu.id = 'mobile-nav-drawer';
    navMenu.setAttribute('aria-label', 'Mobile Navigation');
    navMenu.setAttribute('aria-hidden', 'true');
    body.appendChild(navMenu);

    // Dynamic Mobile-specific Navigation Structure (matches the exact prompt structure)
    const menuData = [
        { title: 'Home', link: 'index.html' },
        {
            title: 'About',
            link: '#',
            dropdown: [
                { title: 'Vision & Mission', link: 'guiding-philosophy.html' },
                { title: 'History', link: 'about.html' }
            ]
        },
        { title: 'Chairman', link: 'chairman.html' },
        { title: 'Academics', link: 'academics.html' },
        {
            title: 'School Information',
            link: '#',
            dropdown: [
                { title: 'Curriculum', link: 'academics.html' },
                { title: 'School Timings', link: 'school-timings.html' },
                { title: 'Parent Guidelines', link: 'parent-guidelines.html' },
                { title: 'Student Guidelines', link: 'student-guidelines.html' },
                { title: 'Gallery', link: 'excellence-gallery.html' },
                { title: 'Events', link: 'events.html' },
                { title: 'Transport', link: 'safety-security.html' }
            ]
        },
        {
            title: 'Campus Facilities',
            link: '#',
            dropdown: [
                { title: 'Science Lab', link: 'science-laboratory.html' },
                { title: 'Computer Lab', link: 'computer-laboratory.html' },
                { title: 'Playground', link: 'kids-playground.html' },
                { title: 'Islamiyat & Quran Classes', link: 'islamiyat-quran.html' },
                { title: 'Seminar Hall', link: 'seminar-hall.html' }
            ]
        },
        {
            title: 'Admissions',
            link: '#',
            dropdown: [
                { title: 'Admission Guidelines', link: 'admissions.html' },
                { title: 'Registration Form', link: 'registration.html' }
            ]
        },
        {
            title: 'Achievements',
            link: '#',
            dropdown: [
                { title: 'Student Achievements', link: 'student-achievements.html' },
                { title: 'Academic Outcomes', link: 'academic-outcomes.html' }
            ]
        },
        { title: 'Contact', link: 'contact.html' },
        { title: 'Login', link: 'login.html' }
    ];

    // Build Header Content
    const headerHtml = `
        <div class="mobile-drawer-header">
            <button class="mobile-close-btn" id="drawerClose" aria-label="Close Navigation Menu">
                <i class="fas fa-times" aria-hidden="true"></i>
            </button>
            <div class="mobile-drawer-logo-container">
                <img src="assets/logo.png" alt="Majestic School Crest Logo" class="mobile-drawer-logo">
            </div>
            <h3 class="mobile-drawer-title">Majestic</h3>
            <p class="mobile-drawer-subtitle">Primary & High School</p>
            <div class="mobile-drawer-divider"></div>
        </div>
    `;

    // Process and generate the list recursively or sequentially
    let listHtml = '<ul class="mobile-menu-list" role="menubar">';
    menuData.forEach((item, index) => {
        if (item.dropdown) {
            const submenuId = `submenu-${index}`;
            listHtml += `
                <li class="dropdown" role="none">
                    <a href="#" class="menu-trigger" role="button" aria-haspopup="true" aria-expanded="false" aria-controls="${submenuId}" tabindex="0">
                        <span>${item.title}</span>
                        <i class="fas fa-chevron-down mobile-arrow" aria-hidden="true"></i>
                    </a>
                    <ul id="${submenuId}" class="dropdown-menu" role="menu" aria-label="${item.title} Submenu" style="max-height: 0px;">
                        ${item.dropdown.map(subItem => `
                            <li role="none">
                                <a href="${subItem.link}" role="menuitem" tabindex="-1">${subItem.title}</a>
                            </li>
                        `).join('')}
                    </ul>
                </li>
            `;
        } else {
            if (item.isLogin) {
                listHtml += `
                    <li class="mobile-login-container" role="none">
                        <a href="${item.link}" class="login-btn" role="menuitem" tabindex="0">${item.title}</a>
                    </li>
                `;
            } else {
                listHtml += `
                    <li role="none">
                        <a href="${item.link}" role="menuitem" tabindex="0">${item.title}</a>
                    </li>
                `;
            }
        }
    });
    listHtml += '</ul>';

    // Inject everything into navMenu
    navMenu.innerHTML = headerHtml + listHtml;

    const closeBtn = navMenu.querySelector('#drawerClose');
    const triggers = navMenu.querySelectorAll('.menu-trigger');
    const mobileDropdowns = navMenu.querySelectorAll('.dropdown');

    // Toggle menu state
    const toggleMenu = (forceClose = false) => {
        const isActive = navMenu.classList.contains('active');
        const shouldClose = forceClose || isActive;

        if (shouldClose) {
            hamburgers.forEach(h => {
                h.classList.remove('active');
                h.setAttribute('aria-expanded', 'false');
            });
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            navMenu.setAttribute('aria-hidden', 'true');
            body.style.overflow = '';
            
            // Focus trap: Return focus to first hamburger
            if (hamburgers[0]) hamburgers[0].focus();
        } else {
            hamburgers.forEach(h => {
                h.classList.add('active');
                h.setAttribute('aria-expanded', 'true');
            });
            navMenu.classList.add('active');
            overlay.classList.add('active');
            navMenu.setAttribute('aria-hidden', 'false');
            body.style.overflow = 'hidden';

            // Accessibility: Focus first focusable element inside drawer (close button)
            setTimeout(() => {
                closeBtn.focus();
            }, 100);
        }
    };

    // Click/keyboard triggers for all hamburgers
    hamburgers.forEach(h => {
        h.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        h.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu(true);
    });

    overlay.addEventListener('click', () => toggleMenu(true));

    // Handle ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            toggleMenu(true);
        }
    });

    // Accordion expand/collapse
    triggers.forEach(trigger => {
        const li = trigger.parentElement;
        const submenu = li.querySelector('.dropdown-menu');
        const arrow = trigger.querySelector('.mobile-arrow');

        const toggleDropdown = (e) => {
            e.preventDefault();
            e.stopPropagation();

            const isOpen = li.classList.contains('open');

            // Close all other dropdowns
            mobileDropdowns.forEach(d => {
                if (d !== li) {
                    d.classList.remove('open');
                    const otherTrigger = d.querySelector('.menu-trigger');
                    const otherMenu = d.querySelector('.dropdown-menu');
                    const otherArrow = d.querySelector('.mobile-arrow');
                    
                    if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                    if (otherMenu) {
                        otherMenu.style.maxHeight = '0px';
                        // Keep subitems out of tab order when closed
                        otherMenu.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
                    }
                    if (otherArrow) otherArrow.classList.remove('rotated');
                }
            });

            // Toggle current dropdown
            if (isOpen) {
                li.classList.remove('open');
                trigger.setAttribute('aria-expanded', 'false');
                if (submenu) {
                    submenu.style.maxHeight = '0px';
                    submenu.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
                }
                if (arrow) arrow.classList.remove('rotated');
            } else {
                li.classList.add('open');
                trigger.setAttribute('aria-expanded', 'true');
                if (submenu) {
                    submenu.style.maxHeight = submenu.scrollHeight + 'px';
                    submenu.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '0'));
                }
                if (arrow) arrow.classList.add('rotated');
            }
        };

        trigger.addEventListener('click', toggleDropdown);
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleDropdown(e);
            }
        });
    });

    // Highlight current active tab page
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const allLinks = navMenu.querySelectorAll('a');
    allLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('active');
            let parentLi = link.closest('.dropdown');
            if (parentLi) {
                parentLi.classList.add('active');
                const pTrigger = parentLi.querySelector('.menu-trigger');
                const pSubmenu = parentLi.querySelector('.dropdown-menu');
                const pArrow = parentLi.querySelector('.mobile-arrow');
                
                // Keep the active dropdown expanded by default! This is great UX!
                parentLi.classList.add('open');
                if (pTrigger) pTrigger.setAttribute('aria-expanded', 'true');
                if (pSubmenu) {
                    // Let scrollHeight compute on next frame so dimensions exist
                    setTimeout(() => {
                        pSubmenu.style.maxHeight = pSubmenu.scrollHeight + 'px';
                    }, 200);
                    pSubmenu.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '0'));
                }
                if (pArrow) pArrow.classList.add('rotated');
            }
        }
    });

    // Handle tab keys for focus trap inside active drawer
    navMenu.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;

        // Get only visible/available items in drawer
        const focusableElements = Array.from(navMenu.querySelectorAll('button, a[tabindex="0"]')).filter(el => {
            // Check if element is deep hidden inside a closed dropdown
            const dropdownParent = el.closest('.dropdown-menu');
            if (dropdownParent) {
                return dropdownParent.style.maxHeight !== '0px';
            }
            return true;
        });
        
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    });

    // Auto close drawer on viewport resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992 && navMenu.classList.contains('active')) {
            toggleMenu(true);
        }
    });
});
