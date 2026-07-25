document.addEventListener('DOMContentLoaded', () => {
    // 1. Page Preloader
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        if (preloader) {
            preloader.style.opacity = '0';
            preloader.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    });

    // 2. Mobile Menu Toggle & Outside Click / Resize Handler
    const menuBtns = document.querySelectorAll('.menu-btn');
    const navbar = document.querySelector('.navbar');

    function closeMobileMenu() {
        if (navbar && !navbar.classList.contains('hidden')) {
            navbar.classList.add('hidden');
            navbar.classList.remove('flex', 'absolute', 'top-20', 'left-0', 'w-full', 'bg-white', 'dark:bg-gray-900', 'shadow-lg', 'p-6', 'flex-col');
        }
    }

    menuBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (navbar) {
                navbar.classList.toggle('hidden');
                navbar.classList.toggle('flex');
                navbar.classList.toggle('absolute');
                navbar.classList.toggle('top-20');
                navbar.classList.toggle('left-0');
                navbar.classList.toggle('w-full');
                navbar.classList.toggle('bg-white');
                navbar.classList.toggle('dark:bg-gray-900');
                navbar.classList.toggle('shadow-lg');
                navbar.classList.toggle('p-6');
                navbar.classList.toggle('flex-col');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navbar && !navbar.contains(e.target) && ![...menuBtns].some(btn => btn.contains(e.target))) {
            closeMobileMenu();
        }
    });

    // Close menu when resizing to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMobileMenu();
        }
    });

    // 3. Sticky Header Shadow
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('shadow-md', 'backdrop-blur-md', 'bg-white/90', 'dark:bg-gray-900/90');
            } else {
                header.classList.remove('shadow-md', 'backdrop-blur-md', 'bg-white/90', 'dark:bg-gray-900/90');
            }
        });
    }

    // 4. Scroll to Top Button
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.remove('hidden');
                scrollTopBtn.classList.add('flex');
            } else {
                scrollTopBtn.classList.add('hidden');
                scrollTopBtn.classList.remove('flex');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 5. Dark Mode Toggle (Saved in Local Storage)
    const themeBtn = document.querySelector(".theme-btn");

    const html = document.documentElement;

    function enableDarkMode() {

        html.classList.add("dark");

        localStorage.setItem("theme", "dark");

        if (themeBtn) {
            themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }

    }

    function disableDarkMode() {

        html.classList.remove("dark");

        localStorage.setItem("theme", "light");

        if (themeBtn) {
            themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }

    }

    if (localStorage.getItem("theme") === "dark") {

        enableDarkMode();

    } else {

        disableDarkMode();

    }

    if (themeBtn) {

        themeBtn.addEventListener("click", () => {

            if (html.classList.contains("dark")) {

                disableDarkMode();

            } else {

                enableDarkMode();

            }

        });

    }

    // 6. Smooth Active Navigation Highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNavigation() {
        let scrollY = window.pageYOffset;
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', highlightNavigation);

    // 7. Expandable Search Bar Toggle
    const searchBtns = document.querySelectorAll('.search-btn');
    
    searchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Looks for an input or container immediately next to or inside the parent container of the search button
            const searchContainer = btn.closest('.search-container') || btn.parentElement;
            let searchInput = searchContainer.querySelector('.search-input');

            if (!searchInput) {
                // If an input doesn't exist yet, create an expandable input inline
                searchInput = document.createElement('input');
                searchInput.type = 'text';
                searchInput.placeholder = 'Search...';
                searchInput.className = 'search-input transition-all duration-300 ease-in-out w-0 px-0 opacity-0 border-b border-gray-400 dark:border-gray-600 bg-transparent text-sm focus:outline-none dark:text-white';
                
                // Insert input right before or after the search button
                btn.insertAdjacentElement('beforebegin', searchInput);
                
                // Trigger reflow to apply transition smoothly
                setTimeout(() => {
                    searchInput.classList.remove('w-0', 'px-0', 'opacity-0');
                    searchInput.classList.add('w-48', 'px-2', 'opacity-100');
                    searchInput.focus();
                }, 10);
            } else {
                // Toggle width/expansion if it already exists
                if (searchInput.classList.contains('w-0')) {
                    searchInput.classList.remove('w-0', 'px-0', 'opacity-0');
                    searchInput.classList.add('w-48', 'px-2', 'opacity-100');
                    searchInput.focus();
                } else {
                    searchInput.classList.remove('w-48', 'px-2', 'opacity-100');
                    searchInput.classList.add('w-0', 'px-0', 'opacity-0');
                }
            }
        });
    });

    // Close expandable search when clicking outside
    document.addEventListener('click', (e) => {
        document.querySelectorAll('.search-input').forEach(input => {
            const container = input.closest('.search-container') || input.parentElement;
            if (!container.contains(e.target)) {
                input.classList.remove('w-48', 'px-2', 'opacity-100');
                input.classList.add('w-0', 'px-0', 'opacity-0');
            }
        });
    });

    // 8. Fade-in Animation on Scroll (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in, [data-aos]');
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
        fadeObserver.observe(el);
    });
});