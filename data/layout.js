(function () {
    // Age Gate Check for New Visitors
    const AGE_STORAGE_KEY = 'rs_age_verified';
    let isAgeVerified = false;
    try {
        isAgeVerified = localStorage.getItem(AGE_STORAGE_KEY) === 'true';
    } catch (e) {
        isAgeVerified = false;
    }

    if (!isAgeVerified) {
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const gate = document.createElement('div');
        gate.id = 'age-gate-overlay';
        gate.setAttribute('role', 'dialog');
        gate.setAttribute('aria-modal', 'true');
        gate.setAttribute('aria-label', 'Age Verification');
        gate.className =
            'fixed inset-0 z-[9999] bg-[#17392D] text-[#F5F1E8] flex items-center justify-center p-[24px] overflow-y-auto';

        gate.innerHTML = `
            <img src="./assets/hero-event.jpg" alt="" aria-hidden="true"
                class="fixed inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none">
            <div class="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(23,57,45,0.68)_0%,rgba(13,34,26,0.94)_100%)] pointer-events-none"
                aria-hidden="true"></div>
            <div class="relative z-10 w-full max-w-[760px] mx-auto px-[16px] py-[32px] text-center">
                <img src="./assets/img/logo-transparent.png" alt="Rising Spirits Logo"
                    class="w-[64px] sm:w-[76px] aspect-square object-contain mx-auto mb-[24px]">
                <h2 class="font-['Utopia_Std',Georgia,serif] text-[clamp(24px,3.6vw,44px)] font-normal uppercase tracking-[0.14em] leading-[1.28] text-[#F5F1E8]">
                    Hello There,<br>
                    Welcome To <span class="italic text-[#C6A15B]">Rising Spirits</span>
                </h2>
                <p class="mt-[16px] text-[14px] sm:text-[17px] leading-[1.6] text-[#F5F1E8]/85 max-w-[46ch] mx-auto">
                    Please enter your birthdate as you need to be of legal drinking age:
                </p>
                <form id="age-gate-form" class="mt-[36px] sm:mt-[44px] flex flex-col items-center" novalidate>
                    <div class="flex items-end justify-center gap-[10px] sm:gap-[16px]">
                        <input id="age-gate-day" type="text" inputmode="numeric" maxlength="2" placeholder="DATE"
                            aria-label="Birth Day"
                            class="w-[78px] sm:w-[110px] bg-transparent border-0 border-b border-[#F5F1E8]/45 focus:border-[#C6A15B] focus:outline-none pb-[8px] text-center text-[13px] sm:text-[15px] tracking-[0.18em] text-[#F5F1E8] placeholder:text-[#F5F1E8]/60 transition-colors">
                        <span class="text-[22px] sm:text-[28px] leading-none text-[#F5F1E8]/55 pb-[4px]" aria-hidden="true">/</span>
                        <input id="age-gate-month" type="text" inputmode="numeric" maxlength="2" placeholder="MONTH"
                            aria-label="Birth Month"
                            class="w-[86px] sm:w-[118px] bg-transparent border-0 border-b border-[#F5F1E8]/45 focus:border-[#C6A15B] focus:outline-none pb-[8px] text-center text-[13px] sm:text-[15px] tracking-[0.18em] text-[#F5F1E8] placeholder:text-[#F5F1E8]/60 transition-colors">
                        <span class="text-[22px] sm:text-[28px] leading-none text-[#F5F1E8]/55 pb-[4px]" aria-hidden="true">/</span>
                        <input id="age-gate-year" type="text" inputmode="numeric" maxlength="4" placeholder="YEAR"
                            aria-label="Birth Year"
                            class="w-[86px] sm:w-[118px] bg-transparent border-0 border-b border-[#F5F1E8]/45 focus:border-[#C6A15B] focus:outline-none pb-[8px] text-center text-[13px] sm:text-[15px] tracking-[0.18em] text-[#F5F1E8] placeholder:text-[#F5F1E8]/60 transition-colors">
                    </div>
                    <button type="submit"
                        class="mt-[36px] sm:mt-[44px] px-[34px] py-[11px] border border-[#C6A15B]/60 hover:bg-[#C6A15B] text-[#F5F1E8] hover:text-[#17392D] text-[15px] sm:text-[17px] tracking-[0.14em] uppercase rounded-[4px] cursor-pointer transition-colors duration-300">
                        Enter
                    </button>
                    <p id="age-gate-error" class="hidden mt-[18px] text-[14px] text-[#C6A15B] leading-[1.5]"></p>
                </form>
                <p class="mt-[36px] text-[12px] text-[#F5F1E8]/55 leading-[1.5]">
                    By entering, you confirm you are of legal drinking age and agree to enjoy responsibly.
                </p>
            </div>
        `;

        document.body.appendChild(gate);

        const gateForm = document.getElementById('age-gate-form');
        const dayInput = document.getElementById('age-gate-day');
        const monthInput = document.getElementById('age-gate-month');
        const yearInput = document.getElementById('age-gate-year');
        const errorMsg = document.getElementById('age-gate-error');

        function bindDigits(input, maxLen, nextInput) {
            input.addEventListener('input', () => {
                input.value = input.value.replace(/\D/g, '').slice(0, maxLen);
                if (input.value.length === maxLen && nextInput) {
                    nextInput.focus();
                }
            });
        }

        bindDigits(dayInput, 2, monthInput);
        bindDigits(monthInput, 2, yearInput);
        bindDigits(yearInput, 4, null);

        gateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            errorMsg.classList.add('hidden');

            const day = parseInt(dayInput.value, 10);
            const month = parseInt(monthInput.value, 10);
            const year = parseInt(yearInput.value, 10);
            const currentYear = new Date().getFullYear();

            if (!day || !month || !year || year < 1900 || year > currentYear || month < 1 || month > 12 || day < 1 || day > 31) {
                errorMsg.textContent = 'Please enter a valid birthdate (DD / MM / YYYY).';
                errorMsg.classList.remove('hidden');
                return;
            }

            const dob = new Date(year, month - 1, day);
            if (dob.getFullYear() !== year || dob.getMonth() !== month - 1 || dob.getDate() !== day) {
                errorMsg.textContent = 'Please enter a valid calendar date.';
                errorMsg.classList.remove('hidden');
                return;
            }

            const today = new Date();
            let age = today.getFullYear() - dob.getFullYear();
            const mDiff = today.getMonth() - dob.getMonth();
            if (mDiff < 0 || (mDiff === 0 && today.getDate() < dob.getDate())) {
                age--;
            }

            if (age < 21) {
                errorMsg.textContent = 'We’re sorry — you must be at least 21 years old to access Rising Spirits.';
                errorMsg.classList.remove('hidden');
                return;
            }

            try {
                localStorage.setItem(AGE_STORAGE_KEY, 'true');
            } catch (err) { }
            document.body.style.overflow = prevOverflow;
            gate.remove();
        });
    }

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

    // Shared Scroll-Reveal for Hero Descriptions (.hero-scroll-description)
    const heroDescriptions = document.querySelectorAll('.hero-scroll-description');
    if (heroDescriptions.length > 0) {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReducedMotion) {
            heroDescriptions.forEach((el) => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        } else if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            heroDescriptions.forEach((el) => {
                const triggerSection = el.closest('section') || el;
                gsap.fromTo(
                    el,
                    { opacity: 0, y: 28 },
                    {
                        opacity: 1,
                        y: 0,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: triggerSection,
                            start: 'top+=10 top',
                            end: 'top+=160 top',
                            scrub: 0.5
                        }
                    }
                );
            });
        } else {
            const updateHeroDescriptions = () => {
                const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
                const progress = Math.min(Math.max((scrollTop - 10) / 150, 0), 1);
                const translateY = (1 - progress) * 28;
                heroDescriptions.forEach((el) => {
                    el.style.opacity = progress.toFixed(3);
                    el.style.transform = `translateY(${translateY.toFixed(2)}px)`;
                });
            };
            window.addEventListener('scroll', updateHeroDescriptions, { passive: true });
            window.addEventListener('load', updateHeroDescriptions);
            updateHeroDescriptions();
        }
    }
})();
