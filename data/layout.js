(function () {
    const path = window.location.pathname.toLowerCase();
    const isAboutPage = path.endsWith('/about-us.html') || path.endsWith('about-us.html');
    const isPartnersPage = path.endsWith('/our-partners.html') || path.endsWith('our-partners.html');
    const isWhatWeDoPage = path.endsWith('/what-we-do.html') || path.endsWith('what-we-do.html');
    const isWorkPage = path.endsWith('/our-work.html') || path.endsWith('our-work.html');
    const isContactPage = path.endsWith('/contact-us.html') || path.endsWith('contact-us.html');
    const isHomePage = !isAboutPage && !isPartnersPage && !isWhatWeDoPage && !isWorkPage && !isContactPage;

    const homePrefix = isHomePage ? '' : './index.html';

    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');

    if (headerMount) {
        const navTheme = headerMount.dataset.navTheme === 'dark' ? 'dark' : 'light';
        const isDarkTheme = navTheme === 'dark';

        const navTextClass = isDarkTheme ? 'text-[#F5F1E8]/90' : 'text-[#17392D]/90';
        const mobileBtnClass = isDarkTheme
            ? 'text-[#F5F1E8] hover:bg-white/10'
            : 'text-[#17392D] hover:bg-[#17392D]/10';

        const activeDesktop = 'text-[#C6A15B] transition-colors whitespace-nowrap';
        const defaultDesktop = 'hover:text-[#C6A15B] transition-colors whitespace-nowrap';

        const activeMobile = 'mobile-link px-[12px] py-[10px] rounded-[8px] text-[#C6A15B] bg-white/5';
        const defaultMobile = 'mobile-link px-[12px] py-[10px] rounded-[8px] hover:bg-white/10';

        headerMount.innerHTML = `
        <header id="navbar"
            class="fixed top-0 left-0 right-0 z-50 bg-transparent border-b border-transparent transition-all duration-300 motion-reduce:transition-none">
            <div class="w-full max-w-[1920px] mx-auto px-[clamp(24px,8vw,160px)] py-[12px] sm:py-[14px]">
                <div
                    class="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-[clamp(16px,2.5vw,36px)]">

                    <!-- Left Navigation -->
                    <nav class="hidden lg:flex items-center justify-end gap-[clamp(14px,2vw,40px)] text-[15px] font-normal leading-none ${navTextClass}"
                        aria-label="Left Navigation">
                        <a href="${homePrefix}#home" class="${isHomePage ? activeDesktop : defaultDesktop}">Home</a>
                        <a href="./about-us.html" class="${isAboutPage ? activeDesktop : defaultDesktop}">About Us</a>
                        <a href="./our-partners.html" class="${isPartnersPage ? activeDesktop : defaultDesktop}">Our Partners</a>
                    </nav>

                    <!-- Center Logo -->
                    <a href="${homePrefix}#home" class="flex items-center justify-center shrink-0">
                        <img src="./assets/img/logo-transparent.png" alt="Rising Spirits Logo"
                            class="w-[48px] sm:w-[56px] lg:w-[64px] aspect-square object-contain shrink-0">
                    </a>

                    <!-- Right Navigation -->
                    <nav class="hidden lg:flex items-center justify-start gap-[clamp(14px,2vw,40px)] text-[15px] font-normal leading-none ${navTextClass}"
                        aria-label="Right Navigation">
                        <a href="./what-we-do.html" class="${isWhatWeDoPage ? activeDesktop : defaultDesktop}">What We Do</a>
                        <a href="./our-work.html" class="${isWorkPage ? activeDesktop : defaultDesktop}">Our Work</a>
                        <a href="./contact-us.html" class="${isContactPage ? activeDesktop : defaultDesktop}">Contact</a>
                    </nav>

                    <!-- Mobile Menu Button -->
                    <button id="menu-btn" type="button"
                        class="lg:hidden p-[8px] rounded-[8px] ${mobileBtnClass} transition-colors"
                        aria-label="Toggle Menu" aria-controls="mobile-menu" aria-expanded="false">
                        <svg id="open-icon" class="w-[24px] h-[24px]" fill="none" stroke="currentColor" stroke-width="2"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <svg id="close-icon" class="w-[24px] h-[24px] hidden" fill="none" stroke="currentColor"
                            stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobile-menu"
                class="hidden lg:hidden max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-[#C6A15B]/25 bg-[#17392D]/95 backdrop-blur-md">
                <nav class="max-w-[1280px] mx-auto flex flex-col px-[16px] sm:px-[24px] py-[16px] gap-[4px] text-[15px] font-normal text-[#F5F1E8]"
                    aria-label="Mobile Navigation">
                    <a href="${homePrefix}#home" class="${isHomePage ? activeMobile : defaultMobile}">Home</a>
                    <a href="./about-us.html" class="${isAboutPage ? activeMobile : defaultMobile}">About Us</a>
                    <a href="./our-partners.html" class="${isPartnersPage ? activeMobile : defaultMobile}">Our Partners</a>
                    <a href="./what-we-do.html" class="${isWhatWeDoPage ? activeMobile : defaultMobile}">What We Do</a>
                    <a href="./our-work.html" class="${isWorkPage ? activeMobile : defaultMobile}">Our Work</a>
                    <a href="./contact-us.html" class="${isContactPage ? activeMobile : defaultMobile}">Contact</a>
                </nav>
            </div>
        </header>`;

        const navbar = document.getElementById('navbar');
        const menuBtn = document.getElementById('menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const openIcon = document.getElementById('open-icon');
        const closeIcon = document.getElementById('close-icon');
        const mobileLinks = document.querySelectorAll('.mobile-link');

        function setMobileMenu(isOpen) {
            if (!mobileMenu || !menuBtn) return;
            mobileMenu.classList.toggle('hidden', !isOpen);
            if (openIcon) openIcon.classList.toggle('hidden', isOpen);
            if (closeIcon) closeIcon.classList.toggle('hidden', !isOpen);
            menuBtn.setAttribute('aria-expanded', String(isOpen));
        }

        if (menuBtn) {
            menuBtn.addEventListener('click', () => {
                const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
                setMobileMenu(!isOpen);
            });
        }

        mobileLinks.forEach((link) => {
            link.addEventListener('click', () => setMobileMenu(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                setMobileMenu(false);
            }
        });

        let lastScrollY = window.scrollY;
        const scrolledBgClass = isDarkTheme ? 'bg-[#17392D]/14' : 'bg-[#F5F1E8]/80';
        const scrolledBorderClass = isDarkTheme ? 'border-[#F5F1E8]/10' : 'border-[#17392D]/10';

        function updateNavbarOnScroll() {
            if (!navbar) return;
            const currentScrollY = window.scrollY;
            const isScrolled = currentScrollY > 40;
            const isMobileOpen = mobileMenu && !mobileMenu.classList.contains('hidden');

            navbar.classList.toggle('bg-transparent', !isScrolled);
            navbar.classList.toggle('border-transparent', !isScrolled);
            navbar.classList.toggle(scrolledBgClass, isScrolled);
            navbar.classList.toggle('backdrop-blur-[18px]', isScrolled);
            navbar.classList.toggle(scrolledBorderClass, isScrolled);

            if (currentScrollY <= 80 || isMobileOpen) {
                navbar.classList.remove('-translate-y-full');
            } else if (currentScrollY > lastScrollY + 4) {
                navbar.classList.add('-translate-y-full');
            } else if (currentScrollY < lastScrollY - 4) {
                navbar.classList.remove('-translate-y-full');
            }

            lastScrollY = currentScrollY;
        }

        window.addEventListener('scroll', updateNavbarOnScroll, { passive: true });
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 1024) {
                setMobileMenu(false);
            }
        }, { passive: true });
        updateNavbarOnScroll();
    }

    if (footerMount) {
        footerMount.innerHTML = `
        <footer
            class="relative w-full min-h-0 lg:min-h-[100svh] bg-[#17392D] text-[#F5F1E8] flex flex-col justify-between pt-[clamp(48px,8svh,96px)] pb-[clamp(24px,4svh,40px)]">
            <div
                class="w-full max-w-[1920px] mx-auto px-[clamp(24px,8vw,160px)] flex-1 flex flex-col justify-between gap-[clamp(28px,4vw,64px)]">

                <div>
                    <h2
                        class="font-['Utopia_Std',Georgia,serif] font-normal text-[clamp(38px,6.2vw,108px)] leading-[1.04] tracking-[-0.035em] text-[#F5F1E8] max-w-[1320px]">
                        Let’s connect <em class="italic text-[#C6A15B]">exceptional</em><br class="hidden sm:inline">
                        <em class="italic text-[#C6A15B]">brands</em> with people.
                    </h2>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[36px] sm:gap-[48px] lg:gap-[64px]">
                    <div>
                        <p class="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] mb-[14px]">Our Partners</p>
                        <ul class="flex flex-col gap-[8px] text-[16px] sm:text-[18px] leading-[1.5] text-[#F5F1E8]">
                            <li><a href="${homePrefix}#our-partners" class="hover:text-[#C6A15B] transition-colors">Grover Zampa Vineyards</a></li>
                            <li><a href="${homePrefix}#our-partners" class="hover:text-[#C6A15B] transition-colors">Sonarys &amp; Co.</a></li>
                            <li><a href="${homePrefix}#our-partners" class="hover:text-[#C6A15B] transition-colors">Himalaya Spirits</a></li>
                            <li><a href="${homePrefix}#what-we-do" class="hover:text-[#C6A15B] transition-colors">Sales &amp; Distribution</a></li>
                            <li><a href="${homePrefix}#our-work" class="hover:text-[#C6A15B] transition-colors">Events &amp; Tastings</a></li>
                        </ul>
                    </div>

                    <div>
                        <p class="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] mb-[14px]">Explore</p>
                        <ul class="flex flex-col gap-[8px] text-[16px] sm:text-[18px] leading-[1.5] text-[#F5F1E8]">
                            <li><a href="${homePrefix}#home" class="hover:text-[#C6A15B] transition-colors">Home</a></li>
                            <li><a href="./about-us.html" class="hover:text-[#C6A15B] transition-colors">About Us</a></li>
                            <li><a href="./our-partners.html" class="hover:text-[#C6A15B] transition-colors">Our Partners</a></li>
                            <li><a href="./what-we-do.html" class="hover:text-[#C6A15B] transition-colors">What We Do</a></li>
                            <li><a href="./contact-us.html" class="hover:text-[#C6A15B] transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <p class="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] mb-[14px]">Contact Us</p>
                        <div class="flex flex-col gap-[14px] text-[16px] sm:text-[18px] leading-[1.5] text-[#F5F1E8]">
                            <div>
                                <p class="font-medium text-[#F5F1E8]">Rising Spirits</p>
                                <a href="mailto:info@risingspirits.in"
                                    class="break-words text-[#F5F1E8]/85 hover:text-[#C6A15B] transition-colors">
                                    info@risingspirits.in
                                </a>
                            </div>
                            <div>
                                <p class="font-medium text-[#F5F1E8]">Enquiries</p>
                                <a href="tel:+919829000000"
                                    class="break-words text-[#F5F1E8]/85 hover:text-[#C6A15B] transition-colors">
                                    +91 98290 00000
                                </a>
                            </div>
                            <p class="text-[15px] sm:text-[16px] text-[#94743C]">Jaipur, Rajasthan, India</p>
                        </div>
                    </div>
                </div>

                <div
                    class="pt-[12px] border-t border-[#94743C]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[12px] text-[12px] text-[#F5F1E8]/75">
                    <p>&copy; 2026 Rising Spirits. All rights reserved.</p>
                    <div class="flex flex-wrap items-center gap-[20px]">
                        <a href="./contact-us.html" class="hover:text-[#C6A15B] transition-colors">Privacy Policy</a>
                        <a href="./contact-us.html" class="hover:text-[#C6A15B] transition-colors">Terms &amp; Conditions</a>
                    </div>
                </div>
            </div>
        </footer>`;
    }
})();
