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
            <div class="relative z-10 w-full max-w-[760px] mx-auto px-[16px] py-[32px] text-center font-['Utopia_Std',Georgia,serif]">
                <img src="./assets/img/logo.png" alt="Rising Spirits Logo"
                    class="w-[64px] sm:w-[76px] aspect-square object-contain mx-auto mb-[24px]">
                <h2 class="font-['Utopia_Std',Georgia,serif] text-[clamp(32px,4.5vw,56px)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#F5F1E8]">
                    Hello There,<br>
                    Welcome to <span class="italic font-medium text-[#C6A15B]">Rising Spirits</span>
                </h2>
                <p class="font-['Utopia_Std',Georgia,serif] mt-[16px] text-[15px] sm:text-[17px] leading-[1.6] text-[#F5F1E8]/85 max-w-[46ch] mx-auto">
                    Please enter your birthdate as you need to be of legal drinking age:
                </p>
                <form id="age-gate-form" class="mt-[36px] sm:mt-[44px] flex flex-col items-center font-['Utopia_Std',Georgia,serif]" novalidate>
                    <div class="flex items-end justify-center gap-[10px] sm:gap-[16px]">
                        <input id="age-gate-day" type="text" inputmode="numeric" maxlength="2" placeholder="DATE"
                            aria-label="Birth Day"
                            class="font-['Utopia_Std',Georgia,serif] w-[78px] sm:w-[110px] bg-transparent border-0 border-b border-[#F5F1E8]/45 focus:border-[#C6A15B] focus:outline-none pb-[8px] text-center text-[13px] sm:text-[15px] tracking-[0.18em] text-[#F5F1E8] placeholder:text-[#F5F1E8]/60 transition-colors">
                        <span class="font-['Utopia_Std',Georgia,serif] text-[22px] sm:text-[28px] leading-none text-[#F5F1E8]/55 pb-[4px]" aria-hidden="true">/</span>
                        <input id="age-gate-month" type="text" inputmode="numeric" maxlength="2" placeholder="MONTH"
                            aria-label="Birth Month"
                            class="font-['Utopia_Std',Georgia,serif] w-[86px] sm:w-[118px] bg-transparent border-0 border-b border-[#F5F1E8]/45 focus:border-[#C6A15B] focus:outline-none pb-[8px] text-center text-[13px] sm:text-[15px] tracking-[0.18em] text-[#F5F1E8] placeholder:text-[#F5F1E8]/60 transition-colors">
                        <span class="font-['Utopia_Std',Georgia,serif] text-[22px] sm:text-[28px] leading-none text-[#F5F1E8]/55 pb-[4px]" aria-hidden="true">/</span>
                        <input id="age-gate-year" type="text" inputmode="numeric" maxlength="4" placeholder="YEAR"
                            aria-label="Birth Year"
                            class="font-['Utopia_Std',Georgia,serif] w-[86px] sm:w-[118px] bg-transparent border-0 border-b border-[#F5F1E8]/45 focus:border-[#C6A15B] focus:outline-none pb-[8px] text-center text-[13px] sm:text-[15px] tracking-[0.18em] text-[#F5F1E8] placeholder:text-[#F5F1E8]/60 transition-colors">
                    </div>
                    <button type="submit"
                        class="font-['Utopia_Std',Georgia,serif] mt-[36px] sm:mt-[44px] px-[34px] py-[11px] border border-[#C6A15B]/60 hover:bg-[#C6A15B] text-[#F5F1E8] hover:text-[#17392D] text-[15px] sm:text-[17px] tracking-[0.14em] uppercase rounded-[4px] cursor-pointer transition-colors duration-300">
                        Enter
                    </button>
                    <p id="age-gate-error" class="font-['Utopia_Std',Georgia,serif] hidden mt-[18px] text-[14px] text-[#C6A15B] leading-[1.5]"></p>
                </form>
                <p class="font-['Utopia_Std',Georgia,serif] mt-[36px] text-[12px] text-[#F5F1E8]/55 leading-[1.5]">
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
                    <a href="./index.html" class="flex items-center justify-center shrink-0">
                        <img src="./assets/img/logo.png" alt="Rising Spirits Logo"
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
                        <p class="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] mb-[14px]">Explore</p>
                        <ul class="flex flex-col gap-[8px] text-[16px] sm:text-[18px] leading-[1.5] text-[#F5F1E8]">
                            <li><a href="${homePrefix}#home" class="hover:text-[#C6A15B] transition-colors">Home</a></li>
                            <li><a href="./about-us.html" class="hover:text-[#C6A15B] transition-colors">About Us</a></li>
                            <li><a href="./our-partners.html" class="hover:text-[#C6A15B] transition-colors">Our Partners</a></li>
                            <li><a href="./what-we-do.html" class="hover:text-[#C6A15B] transition-colors">What We Do</a></li>
                            <li><a href="./our-work.html" class="hover:text-[#C6A15B] transition-colors">Our Work</a></li>
                            <li><a href="./contact-us.html" class="hover:text-[#C6A15B] transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <p class="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] mb-[14px]">Contact Us</p>
                        <div class="flex flex-col gap-[14px] text-[16px] sm:text-[18px] leading-[1.5] text-[#F5F1E8]">
                            <div>
                                <p class="font-medium text-[#F5F1E8]">Rising Spirits</p>
                                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@risingspirits.in"
                                    target="_blank" rel="noopener noreferrer"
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
                            <div>
                                <p class="font-medium text-[#F5F1E8]">Address</p>
                                <a href="https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan+India"
                                    target="_blank" rel="noopener noreferrer"
                                    class="break-words text-[#F5F1E8]/85 hover:text-[#C6A15B] transition-colors">
                                    Jaipur, Rajasthan, India
                                </a>
                            </div>
                        </div>
                    </div>

                    <div class="sm:col-span-2 lg:col-span-1">
                        <p class="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B] mb-[14px]"></p>
                        <div class="w-full h-[180px] sm:h-[200px] overflow-hidden rounded-[6px] border border-[#C6A15B]/30 bg-[#132f25]">
                            <iframe
                                src="https://maps.google.com/maps?q=Jaipur,Rajasthan,India&t=m&z=11&output=embed"
                                title="Rising Spirits Location Map"
                                class="w-full h-full border-0 grayscale-[20%] contrast-[1.02]"
                                loading="lazy"
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                        </div>
                    </div>
                </div>

                <div
                    class="pt-[12px] border-t border-[#94743C]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[12px] text-[12px] text-[#F5F1E8]/75">
                    <p>&copy; ${new Date().getFullYear()} Rising Spirits. All rights reserved.</p>
                    <div class="flex flex-wrap items-center gap-[5px]">
                        <p>Design &amp; Develop By </p>
                        <p> Shapebytes </p>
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

    // Floating Quick-Contact Widget (Fixed across all pages)
    if (!document.getElementById('rs-floating-contact')) {
        const floatingWrap = document.createElement('div');
        floatingWrap.id = 'rs-floating-contact';
        floatingWrap.className = 'fixed bottom-[22px] right-[22px] sm:bottom-[28px] sm:right-[28px] z-[90] flex flex-col items-center gap-[12px]';

        floatingWrap.innerHTML = `
            <div id="rs-floating-actions"
                class="flex flex-col items-center gap-[12px] pointer-events-none"
                aria-hidden="true">
                <a href="tel:+919829000000" aria-label="Call Rising Spirits"
                    class="rs-float-item w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#F5F1E8] text-[#17392D] border border-[#C6A15B]/60 hover:bg-[#C6A15B] hover:text-[#17392D] shadow-[0_8px_24px_rgba(23,57,45,0.16)] flex items-center justify-center transition-all duration-300 ease-out"
                    style="opacity: 0; transform: translateY(14px) scale(0.85); transition-delay: 100ms;">
                    <svg class="w-[20px] h-[20px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                    </svg>
                </a>

                <a href="https://wa.me/919829000000" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Rising Spirits"
                    class="rs-float-item w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#F5F1E8] text-[#17392D] border border-[#C6A15B]/60 hover:bg-[#C6A15B] hover:text-[#17392D] shadow-[0_8px_24px_rgba(23,57,45,0.16)] flex items-center justify-center transition-all duration-300 ease-out"
                    style="opacity: 0; transform: translateY(14px) scale(0.85); transition-delay: 50ms;">
                    <svg class="w-[22px] h-[22px]" fill="currentColor" viewBox="0 0 448 512" aria-hidden="true">
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                    </svg>
                </a>

                <a href="https://www.instagram.com/risingspirits.rajasthan/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Rising Spirits"
                    class="rs-float-item w-[46px] h-[46px] sm:w-[50px] sm:h-[50px] rounded-full bg-[#F5F1E8] text-[#17392D] border border-[#C6A15B]/60 hover:bg-[#C6A15B] hover:text-[#17392D] shadow-[0_8px_24px_rgba(23,57,45,0.16)] flex items-center justify-center transition-all duration-300 ease-out"
                    style="opacity: 0; transform: translateY(14px) scale(0.85); transition-delay: 0ms;">
                    <svg class="w-[20px] h-[20px]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                </a>
            </div>

            <button id="rs-floating-toggle" type="button" aria-label="Open quick contact options" aria-expanded="false"
                class="w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-full bg-[#F5F1E8] text-[#17392D] border border-[#C6A15B]/75 hover:bg-[#C6A15B] hover:text-[#17392D] shadow-[0_10px_28px_rgba(23,57,45,0.18)] flex items-center justify-center cursor-pointer transition-all duration-300">
                <svg id="rs-float-msg-icon" class="w-[24px] h-[24px]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.084 2 11.123c0 2.796 1.38 5.297 3.553 6.968v3.13c0 .604.677.96 1.175.618l3.186-2.186A11.1 11.1 0 0 0 12 20.246c5.523 0 10-4.084 10-9.123S17.523 2 12 2Zm-4.25 6.85h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5Zm0 3h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5Zm0 3h5.5a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 1 0-1.5Z" />
                </svg>
                <svg id="rs-float-close-icon" class="w-[22px] h-[22px] hidden" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        `;

        document.body.appendChild(floatingWrap);

        const toggleBtn = document.getElementById('rs-floating-toggle');
        const actionsBox = document.getElementById('rs-floating-actions');
        const actionItems = floatingWrap.querySelectorAll('.rs-float-item');
        const msgIcon = document.getElementById('rs-float-msg-icon');
        const closeIcon = document.getElementById('rs-float-close-icon');
        let isFloatingOpen = false;

        function setFloatingOpen(open) {
            isFloatingOpen = open;
            toggleBtn.setAttribute('aria-expanded', String(open));
            toggleBtn.setAttribute('aria-label', open ? 'Close quick contact options' : 'Open quick contact options');
            actionsBox.setAttribute('aria-hidden', String(!open));
            actionsBox.classList.toggle('pointer-events-none', !open);
            actionsBox.classList.toggle('pointer-events-auto', open);

            msgIcon.classList.toggle('hidden', open);
            closeIcon.classList.toggle('hidden', !open);

            actionItems.forEach((item) => {
                item.style.opacity = open ? '1' : '0';
                item.style.transform = open ? 'translateY(0) scale(1)' : 'translateY(14px) scale(0.85)';
            });
        }

        toggleBtn.addEventListener('click', () => {
            setFloatingOpen(!isFloatingOpen);
        });
    }
})();
