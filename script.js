// Stackly Banking - NAVIGATION SCROLLS TO SECTIONS
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ---------- ELEMENTS ----------
    const overlay = document.getElementById('init-overlay');
    const progressBar = document.getElementById('progressBar');
    const errorModal = document.getElementById('error404-modal');
    const closeErrorBtn = document.getElementById('closeErrorBtn');
    const logoTriggers = document.querySelectorAll('.stackly-logo');
    const navButtons = document.querySelectorAll('.nav-btn');
    const mobileToggle = document.getElementById('mobileToggle');
    const primaryNav = document.querySelector('.primary-nav');
    
    // ---------- INITIALIZATION ----------
    function triggerStacklyInit(event) {
        if (event) event.preventDefault();
        
        overlay.classList.remove('init-hidden');
        progressBar.style.width = '0%';
        
        let startTime = null;
        const duration = 1000 + Math.random() * 500;
        
        function animateProgress(timestamp) {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            let progress = Math.min(elapsed / duration, 1);
            progressBar.style.width = (progress * 100) + '%';
            
            if (progress < 1) {
                requestAnimationFrame(animateProgress);
            } else {
                overlay.classList.add('init-hidden');
                window.location.reload();
            }
        }
        
        requestAnimationFrame(animateProgress);
    }

    // ---------- SMOOTH SCROLL TO SECTION ----------
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offset = 80;
            const elementPosition = section.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    // ---------- ACTIVATE NAV BUTTON ----------
    function activateNavButton(sectionId) {
        navButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.section === sectionId) {
                btn.classList.add('active');
            }
        });
    }

    // ---------- NAVIGATION CLICK HANDLER ----------
    navButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const sectionId = this.dataset.section;
            
            activateNavButton(sectionId);
            scrollToSection(sectionId);
            history.pushState(null, null, `#${sectionId}`);
            
            if (window.innerWidth <= 768 && primaryNav) {
                primaryNav.classList.remove('show');
            }
        });
    });

    // ---------- HIGHLIGHT ACTIVE SECTION ON SCROLL ----------
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 100;
        
        document.querySelectorAll('.scroll-section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                navButtons.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.section === sectionId) {
                        btn.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);

    // ---------- LOGO CLICK ----------
    logoTriggers.forEach(logo => {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            triggerStacklyInit(e);
        });
    });

    // ---------- 404 HANDLER ----------
    function show404Modal() {
        errorModal.classList.add('show');
    }

    document.addEventListener('click', function(e) {
        if (e.target.closest('.fake-nav')) {
            e.preventDefault();
            show404Modal();
        }
    });

    if (closeErrorBtn) {
        closeErrorBtn.addEventListener('click', function() {
            errorModal.classList.remove('show');
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target === errorModal) {
            errorModal.classList.remove('show');
        }
    });

    // ---------- MOBILE MENU ----------
    if (mobileToggle && primaryNav) {
        mobileToggle.addEventListener('click', function() {
            primaryNav.classList.toggle('show');
        });
    }

    // ---------- CHECK URL HASH ON LOAD ----------
    if (window.location.hash) {
        const sectionId = window.location.hash.substring(1);
        const section = document.getElementById(sectionId);
        if (section) {
            setTimeout(() => {
                scrollToSection(sectionId);
                activateNavButton(sectionId);
            }, 100);
        }
    }

    // Hide overlay
    overlay.classList.add('init-hidden');

    console.log('✅ Stackly Banking - BRAND NEW SOCIAL ICONS: WhatsApp, Telegram, Signal, Discord');
});