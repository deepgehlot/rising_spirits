

(function () {
    /* ABOUT SCROLL REVEAL */

    const revealElements = document.querySelectorAll('.scroll-reveal');

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    let animationFrame = null;


    function clamp(value, min, max) {

        return Math.min(Math.max(value, min), max);

    }


    function updateScrollAnimations() {

        const viewportHeight = window.innerHeight;

        const scrollTop = window.scrollY;

        const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - viewportHeight
        );

        revealElements.forEach((element) => {

            if (reducedMotion.matches) {

                element.style.opacity = '1';
                element.style.transform = 'none';

                return;

            }

            const rect = element.getBoundingClientRect();

            const currentTranslateY =
                Number(element.dataset.translateY || 0);

            const elementTop =
                rect.top + scrollTop - currentTranslateY;

            const startRatio =
                Number(element.dataset.start || 0.95);

            const endRatio =
                Number(element.dataset.end || 0.75);


            let start =
                elementTop - viewportHeight * startRatio;

            let end =
                elementTop - viewportHeight * endRatio;


            end = Math.min(end, maxScroll);

            start = Math.min(start, end - 1);


            const progress = clamp(
                (scrollTop - start) / (end - start),
                0,
                1
            );


            const easedProgress =
                progress * progress * (3 - 2 * progress);


            const translateY =
                (1 - easedProgress) * 18;


            element.style.opacity =
                easedProgress.toFixed(3);

            element.style.transform =
                `translate3d(0, ${translateY.toFixed(2)}px, 0)`;

            element.dataset.translateY =
                String(translateY);

        });

    }


    function updatePage() {

        updateScrollAnimations();

        animationFrame = null;

    }


    function handleScroll() {

        if (animationFrame === null) {

            animationFrame =
                window.requestAnimationFrame(updatePage);

        }

    }


    window.addEventListener(
        'scroll',
        handleScroll,
        { passive: true }
    );


    window.addEventListener('resize', () => {

        handleScroll();

    });


    window.addEventListener('load', handleScroll);


    reducedMotion.addEventListener('change', handleScroll);


    if (document.fonts && document.fonts.ready) {

        document.fonts.ready.then(handleScroll);

    }



    updatePage();




    // WHAT WE DO - WORD BY WORD SCROLL REVEAL

    (function () {

        function initWhatWeDo() {

            const section = document.querySelector(
                '#what-we-do'
            );

            const stage = document.querySelector(
                '#wwd-heading-stage'
            );

            const heading = document.querySelector(
                '#what-we-do-heading'
            );

            if (
                !section ||
                !stage ||
                !heading ||
                !window.gsap ||
                !window.ScrollTrigger
            ) {
                return;
            }


            // Prevent duplicate initialization

            if (section.dataset.wwdInitialized === 'true') {
                return;
            }

            section.dataset.wwdInitialized = 'true';


            // Register GSAP ScrollTrigger

            gsap.registerPlugin(ScrollTrigger);


            // ANIMATION SETTINGS

            const settings = {

                initialOpacity: 0,

                scrollDistance: 1.4,

                scrub: 0.3,

                wordDuration: 0.2,

                wordStagger: 0.2,

                endPause: 0.15

            };


            // Preserve original heading

            const originalHTML = heading.innerHTML;


            // SPLIT HEADING INTO INDIVIDUAL WORDS

            function splitHeadingIntoWords(element) {

                const walker = document.createTreeWalker(

                    element,

                    NodeFilter.SHOW_TEXT

                );

                const textNodes = [];

                while (walker.nextNode()) {

                    textNodes.push(walker.currentNode);

                }


                textNodes.forEach(function (node) {

                    const fragment =
                        document.createDocumentFragment();

                    const words =
                        node.textContent.split(/(\s+)/);


                    words.forEach(function (word) {

                        if (!word) return;


                        // Preserve original spaces

                        if (/^\s+$/.test(word)) {

                            fragment.appendChild(

                                document.createTextNode(word)

                            );

                            return;

                        }


                        // Outer word mask

                        const mask =
                            document.createElement('span');

                        mask.className =

                            'wwd-word-mask inline-block ' +
                            'overflow-hidden align-bottom ' +
                            'whitespace-nowrap';


                        // Inner animated word

                        const inner =
                            document.createElement('span');

                        inner.className =

                            'wwd-reveal-word inline-block ' +
                            'will-change-transform';


                        inner.textContent = word;


                        // Completely hide word before animation

                        inner.style.opacity = '0';

                        inner.style.visibility = 'hidden';

                        inner.style.transform =
                            'translate3d(0, 110%, 0)';


                        // Append word inside mask

                        mask.appendChild(inner);

                        fragment.appendChild(mask);

                    });


                    node.replaceWith(fragment);

                });

            }


            // RESPONSIVE ANIMATION

            const media = gsap.matchMedia();


            media.add(

                '(prefers-reduced-motion: no-preference)',

                function () {


                    // Split heading while preserving italic styles

                    splitHeadingIntoWords(heading);


                    const words = heading.querySelectorAll(

                        '.wwd-reveal-word'

                    );


                    if (!words.length) return;


                    // Initial animation state
                    // All words completely hidden

                    gsap.set(words, {

                        autoAlpha: 0,

                        yPercent: 110,

                        y: 0

                    });


                    // HEADING SCROLL TIMELINE

                    const canPin = stage.offsetHeight <= window.innerHeight + 2;

                    const timeline = gsap.timeline({

                        defaults: {

                            ease: 'none'

                        },

                        scrollTrigger: {

                            trigger: stage,

                            start: canPin ? 'top top' : 'top 80%',

                            end: function () {

                                if (!canPin) {
                                    return 'bottom 35%';
                                }

                                return '+=' + Math.max(

                                    window.innerHeight *
                                    settings.scrollDistance,

                                    words.length * 55

                                );

                            },


                            // Pin only when heading fits the viewport

                            pin: canPin,

                            pinSpacing: canPin,


                            // Connect animation to scroll

                            scrub: settings.scrub,


                            anticipatePin: 1,

                            invalidateOnRefresh: true,

                            markers: false

                        }

                    });


                    // WORD BY WORD REVEAL

                    timeline.to(words, {

                        autoAlpha: 1,

                        yPercent: 0,

                        y: 0,

                        duration: settings.wordDuration,

                        stagger: {

                            each: settings.wordStagger,

                            from: 'start'

                        },

                        ease: 'none'

                    });


                    // Hold completed heading briefly

                    timeline.to({}, {

                        duration: settings.endPause

                    });


                    // Cleanup on media preference change

                    return function () {

                        heading.innerHTML = originalHTML;

                    };

                }

            );


            // REFRESH AFTER FONT LOADING

            if (document.fonts && document.fonts.ready) {

                document.fonts.ready.then(function () {

                    ScrollTrigger.refresh();

                });

            }


            ScrollTrigger.refresh();

        }


        // INITIALIZE AFTER DOM LOAD

        if (document.readyState === 'loading') {

            document.addEventListener(

                'DOMContentLoaded',

                initWhatWeDo,

                { once: true }

            );

        } else {

            initWhatWeDo();

        }

    })();

    // WHAT WE DO ANIMATION END



    // ==========================================
    // OUR PARTNERS - PINNED SCROLL ANIMATION
    // ==========================================

    (function () {

        function initPartners() {

            const section = document.querySelector('#our-partners');

            const stage = document.querySelector('#partners-stage');

            if (!section || !stage) {
                return;
            }

            if (section.dataset.partnersInitialized === 'true') {
                return;
            }

            section.dataset.partnersInitialized = 'true';

            const slides = Array.from(
                stage.querySelectorAll('.partner-slide')
            );

            if (!slides.length) {
                return;
            }


            // ======================================
            // ANIMATION SETTINGS
            // ======================================

            const settings = {

                scrollDistance: 1.2,

                scrub: 0.5,

                holdDuration: 1,

                exitDuration: 0.45,

                imageDuration: 0.65,

                textDuration: 0.4,

                textStagger: 0.12

            };


            // ======================================
            // FALLBACK FOR SMALL SCREENS
            // AND REDUCED MOTION
            // ======================================

            function showStaticPartners() {

                stage.classList.remove(
                    'h-[100svh]',
                    'overflow-hidden'
                );

                stage.classList.add('h-auto');

                slides.forEach(function (slide) {

                    slide.classList.remove(
                        'absolute',
                        'inset-0',
                        'h-full',
                        'invisible',
                        'opacity-0'
                    );

                    slide.classList.add(
                        'relative',
                        'min-h-[100svh]',
                        'h-auto'
                    );

                    slide.removeAttribute('inert');

                    slide.removeAttribute('aria-hidden');

                });

            }


            function restorePinnedLayout() {

                stage.classList.remove('h-auto');

                stage.classList.add(
                    'h-[100svh]',
                    'overflow-hidden'
                );

                slides.forEach(function (slide, index) {

                    slide.classList.remove(
                        'relative',
                        'min-h-[100svh]',
                        'h-auto'
                    );

                    slide.classList.add(
                        'absolute',
                        'inset-0',
                        'h-full'
                    );

                    if (index === 0) {

                        slide.classList.remove(
                            'invisible',
                            'opacity-0'
                        );

                        slide.removeAttribute('inert');

                        slide.removeAttribute('aria-hidden');

                    } else {

                        slide.classList.add(
                            'invisible',
                            'opacity-0'
                        );

                        slide.setAttribute('inert', '');

                        slide.setAttribute('aria-hidden', 'true');

                    }

                });

            }


            // Show content even if GSAP fails to load

            if (!window.gsap || !window.ScrollTrigger) {

                showStaticPartners();

                return;

            }

            gsap.registerPlugin(ScrollTrigger);


            // ======================================
            // ACTIVE SLIDE ACCESSIBILITY
            // ======================================

            let activeIndex = -1;

            function setActiveSlide(index) {

                if (activeIndex === index) {
                    return;
                }

                activeIndex = index;

                slides.forEach(function (slide, slideIndex) {

                    const isActive = slideIndex === index;

                    slide.inert = !isActive;

                    slide.setAttribute(
                        'aria-hidden',
                        String(!isActive)
                    );

                    slide.style.pointerEvents = isActive
                        ? 'auto'
                        : 'none';

                });

            }


            // ======================================
            // RESPONSIVE ANIMATION
            // ======================================

            const media = gsap.matchMedia();

            media.add(

                {

                    desktop: '(min-width: 1024px)',

                    enoughHeight: '(min-height: 480px)',

                    reducedMotion:
                        '(prefers-reduced-motion: reduce)'

                },

                function (context) {

                    const {

                        desktop,

                        enoughHeight,

                        reducedMotion

                    } = context.conditions;


                    // Disable pinning for short screens
                    // or users who prefer reduced motion

                    if (reducedMotion || !enoughHeight) {

                        showStaticPartners();

                        return function () {

                            restorePinnedLayout();

                        };

                    }


                    restorePinnedLayout();


                    // ==================================
                    // GET SLIDE ELEMENTS
                    // ==================================

                    const slideElements = slides.map(
                        function (slide) {

                            return {

                                slide: slide,

                                imageWrapper:
                                    slide.querySelector(
                                        '.partner-image-wrapper'
                                    ),

                                image:
                                    slide.querySelector(
                                        '.partner-image'
                                    ),

                                text: [

                                    slide.querySelector(
                                        '.partner-heading'
                                    ),

                                    slide.querySelector(
                                        '.partner-description'
                                    ),

                                    slide.querySelector(
                                        '.partner-button'
                                    )

                                ].filter(Boolean)

                            };

                        }
                    );


                    // ==================================
                    // INITIAL SLIDE STATES
                    // ==================================

                    slideElements.forEach(
                        function (item, index) {

                            gsap.set(item.slide, {

                                autoAlpha: index === 0 ? 1 : 0,

                                zIndex: index + 1

                            });

                            gsap.set(item.imageWrapper, {

                                clipPath:
                                    'inset(0% 0% 0% 0%)'

                            });

                            gsap.set(item.image, {

                                scale: 1

                            });

                            gsap.set(item.text, {

                                autoAlpha: 1,

                                y: 0

                            });

                        }
                    );

                    activeIndex = -1;

                    setActiveSlide(0);


                    // ==================================
                    // MAIN PINNED TIMELINE
                    // ==================================

                    const timeline = gsap.timeline({

                        defaults: {

                            ease: 'none'

                        },

                        scrollTrigger: {

                            trigger: stage,

                            start: 'top top',

                            end: function () {

                                return '+=' + (

                                    window.innerHeight *

                                    slides.length *

                                    settings.scrollDistance

                                );

                            },


                            // Keep all partners in one place

                            pin: true,

                            pinSpacing: true,


                            // Connect animation with scrolling

                            scrub: settings.scrub,

                            anticipatePin: 1,

                            invalidateOnRefresh: true,

                            markers: false

                        }

                    });


                    // Store slide positions for accessibility

                    const slidePositions = [0];


                    // Hold first partner

                    timeline.to({}, {

                        duration: settings.holdDuration

                    });


                    // ==================================
                    // PARTNER TRANSITIONS
                    // ==================================

                    for (
                        let index = 0;
                        index < slideElements.length - 1;
                        index++
                    ) {

                        const current = slideElements[index];

                        const next = slideElements[index + 1];


                        // Alternate image reveal direction

                        const nextImageOnLeft =
                            (index + 1) % 2 === 1;

                        const exitClip = desktop

                            ? (
                                nextImageOnLeft

                                    ? 'inset(0% 0% 0% 100%)'

                                    : 'inset(0% 100% 0% 0%)'
                            )

                            : 'inset(0% 0% 100% 0%)';


                        const enterClip = desktop

                            ? (
                                nextImageOnLeft

                                    ? 'inset(0% 100% 0% 0%)'

                                    : 'inset(0% 0% 0% 100%)'
                            )

                            : 'inset(100% 0% 0% 0%)';


                        const exitLabel =
                            'partner-exit-' + index;

                        timeline.addLabel(exitLabel);


                        // ==============================
                        // STEP 1
                        // Current text disappears
                        // ==============================

                        timeline.to(

                            current.text,

                            {

                                autoAlpha: 0,

                                y: -25,

                                duration:
                                    settings.exitDuration,

                                stagger: 0.05

                            },

                            exitLabel

                        );


                        // ==============================
                        // STEP 2
                        // Current image disappears
                        // ==============================

                        timeline.to(

                            current.imageWrapper,

                            {

                                clipPath: exitClip,

                                duration:
                                    settings.exitDuration + 0.15

                            },

                            exitLabel

                        );


                        // Hide previous partner

                        timeline.set(current.slide, {

                            autoAlpha: 0

                        });


                        // ==============================
                        // STEP 3
                        // Prepare next partner
                        // ==============================

                        timeline.set(next.imageWrapper, {

                            clipPath: enterClip

                        });

                        timeline.set(next.image, {

                            scale: 1.06

                        });

                        timeline.set(next.text, {

                            autoAlpha: 0,

                            y: 35

                        });

                        timeline.set(next.slide, {

                            autoAlpha: 1

                        });


                        // Record next partner position

                        slidePositions.push(
                            timeline.duration()
                        );


                        // ==============================
                        // STEP 4
                        // Reveal next image
                        // ==============================

                        timeline.to(next.imageWrapper, {

                            clipPath:
                                'inset(0% 0% 0% 0%)',

                            duration:
                                settings.imageDuration,

                            ease: 'power2.inOut'

                        });

                        timeline.to(

                            next.image,

                            {

                                scale: 1,

                                duration:
                                    settings.imageDuration,

                                ease: 'power2.out'

                            },

                            '<'

                        );


                        // ==============================
                        // STEP 5
                        // Reveal next partner content
                        // ==============================

                        timeline.to(next.text, {

                            autoAlpha: 1,

                            y: 0,

                            duration:
                                settings.textDuration,

                            stagger:
                                settings.textStagger,

                            ease: 'power2.out'

                        });


                        // Hold completed partner

                        timeline.to({}, {

                            duration:
                                settings.holdDuration

                        });

                    }


                    // ==================================
                    // UPDATE ACTIVE PARTNER
                    // FOR FORWARD AND REVERSE SCROLL
                    // ==================================

                    timeline.eventCallback(

                        'onUpdate',

                        function () {

                            const currentTime = timeline.time();

                            let currentIndex = 0;

                            slidePositions.forEach(
                                function (position, index) {

                                    if (currentTime >= position) {

                                        currentIndex = index;

                                    }

                                }
                            );

                            setActiveSlide(currentIndex);

                        }

                    );


                    // ==================================
                    // CLEANUP ON SCREEN SIZE CHANGE
                    // ==================================

                    return function () {

                        activeIndex = -1;

                        slides.forEach(function (slide) {

                            slide.style.removeProperty(
                                'pointer-events'
                            );

                        });

                        restorePinnedLayout();

                    };

                }

            );


            // ======================================
            // REFRESH AFTER IMAGES LOAD
            // ======================================

            const images = stage.querySelectorAll('img');

            images.forEach(function (image) {

                if (!image.complete) {

                    image.addEventListener(

                        'load',

                        function () {

                            ScrollTrigger.refresh();

                        },

                        { once: true }

                    );

                }

            });


            // Refresh after custom fonts load

            if (document.fonts && document.fonts.ready) {

                document.fonts.ready.then(function () {

                    ScrollTrigger.refresh();

                });

            }

            ScrollTrigger.refresh();

        }


        // ======================================
        // INITIALIZE AFTER DOM LOAD
        // ======================================

        if (document.readyState === 'loading') {

            document.addEventListener(

                'DOMContentLoaded',

                initPartners,

                { once: true }

            );

        } else {

            initPartners();

        }

    })();

    // ==========================================
    // OUR PARTNERS ANIMATION END
    // ==========================================


    // ==========================================
    // OUR WORK - DYNAMIC INFINITE IMAGE MARQUEE
    // ==========================================

    (function () {

        // ======================================
        // MANAGE ALL CONTENT FROM HERE
        // ======================================

        const workData = {

            heading: {

                first: "Bringing Brands",

                second: "Closer to People."

            },


            description:

                "Through thoughtfully curated events, tastings " +
                "and brand experiences, we bring our partner " +
                "brands closer to the people and places that " +
                "appreciate them. Every experience reflects our " +
                "commitment to meaningful connections and " +
                "refined hospitality.",


            // ==================================
            // EVENT 01
            // ==================================

            events: [

                {

                    id: "wine-tasting",

                    name: "Wine Tasting Events",

                    direction: "down",

                    speed: 35,

                    link: "./wine-tasting-events.html",

                    images: [

                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0015.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0016.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0017.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0018.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0019.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0020.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0021.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0022.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0023.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0024.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0025.jpg",
                        "./assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0026.jpg"

                    ]

                },


                // ==============================
                // EVENT 02
                // ==============================

                {

                    id: "brand-promotion",

                    name: "Brand Promotion Events",

                    direction: "up",

                    speed: 40,

                    link: "./brand-promotion-events.html",

                    images: [

                        "./assets/img/Samode Haveli/IMG-20261001-WA0003.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0005.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0008.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0009.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0011.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0014.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0019(1).jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0019.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0027.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0030.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0045.jpg",
                        "./assets/img/Samode Haveli/IMG-20261001-WA0048.jpg"

                    ]

                },


                // ==============================
                // EVENT 03
                // ==============================

                {

                    id: "hospitality-experiences",

                    name: "Hospitality Experiences",

                    direction: "down",

                    speed: 35,

                    link: "./hospitality-experiences.html",

                    images: [

                        "./assets/img/Jaipur Marriott/IMG-20260907-WA0006.jpg",
                        "./assets/img/Jaipur Marriott/IMG-20260910-WA0007.jpg",
                        "./assets/img/Jaipur Marriott/IMG-20260910-WA0010.jpg",
                        "./assets/img/Jaipur Marriott/IMG-20260910-WA0011.jpg",
                        "./assets/img/Jaipur Marriott/IMG-20260910-WA0012.jpg",
                        "./assets/img/Jaipur Marriott/IMG-20260910-WA0015.jpg",
                        "./assets/img/The Leela Palace Jaipur/IMG-20260910-WA0033.jpg",
                        "./assets/img/The Leela Palace Jaipur/IMG-20260910-WA0035.jpg",
                        "./assets/img/The Leela Palace Jaipur/IMG-20260910-WA0037.jpg",
                        "./assets/img/The Leela Palace Jaipur/IMG-20260910-WA0039.jpg",
                        "./assets/hero-event.jpg",
                        "./assets/about-event.jpg"

                    ]

                }

            ]

        };


        // ======================================
        // GALLERY SETTINGS
        // ======================================

        const settings = {

            // Number of visible images per column

            visibleImages: 3,

            // Desktop vertical image gap

            desktopGap: 26,

            // Tablet vertical image gap

            tabletGap: 18,

            // Mobile vertical image gap

            mobileGap: 10

        };


        // ======================================
        // INITIALIZE OUR WORK SECTION
        // ======================================

        function initOurWork() {

            const section = document.querySelector('#our-work');

            if (!section) return;


            // Prevent duplicate initialization

            if (section.dataset.workInitialized === 'true') {
                return;
            }

            section.dataset.workInitialized = 'true';


            const gallery = section.querySelector('#work-gallery');

            const eventList = section.querySelector('#work-event-list');

            const headingFirst = section.querySelector(
                '#work-heading-first'
            );

            const headingSecond = section.querySelector(
                '#work-heading-second'
            );

            const description = section.querySelector(
                '#work-description'
            );

            if (!gallery || !eventList) return;


            // Store running animations

            const animations = new Map();


            // Accessibility preference

            const reducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            );


            // ==================================
            // UPDATE HEADING AND DESCRIPTION
            // ==================================

            function renderContent() {

                if (headingFirst) {

                    headingFirst.textContent =
                        workData.heading.first;

                }

                if (headingSecond) {

                    headingSecond.textContent =
                        workData.heading.second;

                }

                if (description) {

                    description.textContent =
                        workData.description;

                }

            }


            // ==================================
            // RENDER DYNAMIC EVENT LINKS
            // ==================================

            function renderEventList() {

                eventList.replaceChildren();

                workData.events.forEach(function (event) {

                    const link = document.createElement('a');

                    link.href = event.link || '#our-work';

                    link.className =

                        'group flex items-center ' +
                        'justify-between gap-[15px] ' +
                        'w-full py-[15px] sm:py-[18px] ' +
                        'border-b border-[#17392D]/25 ' +
                        "font-['Utopia_Std',Georgia,serif] font-medium " +
                        'text-[11px] sm:text-[12px] ' +
                        'xl:text-[13px] ' +
                        'uppercase tracking-[0.13em] ' +
                        'text-[#17392D] ' +
                        'hover:text-[#94743C] ' +
                        'transition-colors duration-300';


                    const name = document.createElement('span');

                    name.textContent = event.name;


                    const arrow = document.createElement('span');

                    arrow.className =

                        'text-[20px] leading-none ' +
                        'font-normal shrink-0 ' +
                        'transition-transform duration-300 ' +
                        'group-hover:translate-x-[4px]';

                    arrow.textContent = '→';

                    arrow.setAttribute('aria-hidden', 'true');


                    link.append(name, arrow);

                    eventList.appendChild(link);

                });

            }


            // ==================================
            // RESPONSIVE IMAGE GAP
            // ==================================

            function getImageGap() {

                if (window.innerWidth >= 1280) {

                    return settings.desktopGap;

                }

                if (window.innerWidth >= 640) {

                    return settings.tabletGap;

                }

                return settings.mobileGap;

            }


            // ==================================
            // CALCULATE IMAGE HEIGHT
            // ==================================

            function getImageHeight(column) {

                const columnHeight = column.clientHeight;

                const gap = getImageGap();

                const visible = settings.visibleImages;


                // Keep exactly three image slots
                // inside each column viewport

                return Math.max(

                    1,

                    (
                        columnHeight -
                        gap * (visible - 1)
                    ) / visible

                );

            }


            // ==================================
            // CREATE INDIVIDUAL IMAGE
            // ==================================

            function createImage(

                source,

                event,

                index,

                imageHeight,

                gap,

                isDuplicate

            ) {

                const wrapper = document.createElement('div');

                wrapper.className =

                    'work-image-item relative ' +
                    'w-full shrink-0 overflow-hidden ' +
                    'bg-[#E8E4DA]';


                wrapper.style.height = imageHeight + 'px';

                wrapper.style.marginBottom = gap + 'px';


                const image = document.createElement('img');

                image.src = source;

                image.alt = isDuplicate

                    ? ''

                    : event.name + ' - Image ' + (index + 1);


                image.className =

                    'block w-full h-full ' +
                    'object-cover object-center ' +
                    'select-none pointer-events-none';


                image.decoding = 'async';

                image.draggable = false;


                // Preload images to avoid empty spaces
                // during continuous scrolling

                image.loading = 'eager';


                if (isDuplicate) {

                    wrapper.setAttribute('aria-hidden', 'true');

                }


                // Handle invalid image paths

                image.addEventListener(

                    'error',

                    function () {

                        image.classList.add('hidden');

                        if (!isDuplicate) {

                            console.warn(

                                'Our Work image not found:',

                                source

                            );

                        }

                    },

                    { once: true }

                );


                wrapper.appendChild(image);

                return wrapper;

            }


            // ==================================
            // CREATE IMAGE GROUP
            // ==================================

            function createImageGroup(

                event,

                imageHeight,

                gap,

                isDuplicate

            ) {

                const group = document.createElement('div');

                group.className =

                    'work-image-group ' +
                    'flex flex-col w-full shrink-0';


                if (isDuplicate) {

                    group.setAttribute('aria-hidden', 'true');

                }


                event.images.forEach(

                    function (source, index) {

                        const image = createImage(

                            source,

                            event,

                            index,

                            imageHeight,

                            gap,

                            isDuplicate

                        );

                        group.appendChild(image);

                    }

                );

                return group;

            }


            // ==================================
            // STOP OLD ANIMATION
            // ==================================

            function cancelAnimation(columnId) {

                const oldAnimation = animations.get(columnId);

                if (oldAnimation) {

                    oldAnimation.cancel();

                    animations.delete(columnId);

                }

            }


            // ==================================
            // CREATE INFINITE COLUMN ANIMATION
            // ==================================

            function renderColumn(event, columnIndex) {

                const columnId = 'work-column-' + (columnIndex + 1);

                const column = section.querySelector('#' + columnId);

                if (!column) return;


                const track = column.querySelector(
                    '.work-marquee-track'
                );

                if (!track) return;


                // Preserve progress when resizing
                // so animation does not restart suddenly

                const oldAnimation = animations.get(columnId);

                let previousProgress = 0;

                if (oldAnimation && oldAnimation.effect) {

                    const timing =
                        oldAnimation.effect.getComputedTiming();

                    previousProgress = timing.progress || 0;

                }


                cancelAnimation(columnId);

                track.replaceChildren();


                // Handle empty image arrays

                if (!Array.isArray(event.images) ||
                    event.images.length === 0) {

                    return;

                }


                const gap = getImageGap();

                const imageHeight = getImageHeight(column);


                // ==============================
                // CREATE ORIGINAL IMAGE GROUP
                // ==============================

                const originalGroup = createImageGroup(

                    event,

                    imageHeight,

                    gap,

                    false

                );

                track.appendChild(originalGroup);


                // ==============================
                // CALCULATE EXACT LOOP DISTANCE
                // ==============================

                const groupHeight = originalGroup.offsetHeight;

                if (groupHeight <= 0) return;


                // Duplicate enough groups to keep the
                // entire viewport filled at all times

                const totalGroups = Math.max(

                    2,

                    Math.ceil(
                        column.clientHeight / groupHeight
                    ) + 2

                );


                for (let i = 1; i < totalGroups; i++) {

                    const duplicateGroup = createImageGroup(

                        event,

                        imageHeight,

                        gap,

                        true

                    );

                    track.appendChild(duplicateGroup);

                }


                // ==============================
                // REDUCED MOTION FALLBACK
                // ==============================

                if (reducedMotion.matches ||
                    typeof track.animate !== 'function') {

                    column.classList.remove('overflow-hidden');

                    column.classList.add('overflow-y-auto');

                    track.classList.remove('absolute');

                    track.classList.add('relative');

                    track.replaceChildren(originalGroup);

                    return;

                }


                column.classList.remove('overflow-y-auto');

                column.classList.add('overflow-hidden');

                track.classList.remove('relative');

                track.classList.add('absolute');


                // ==============================
                // ANIMATION DIRECTION
                // ==============================

                let keyframes;


                // Top to bottom

                if (event.direction === 'down') {

                    keyframes = [

                        {
                            transform:

                                'translate3d(0, -' +
                                groupHeight +
                                'px, 0)'
                        },

                        {
                            transform: 'translate3d(0, 0, 0)'
                        }

                    ];

                } else {

                    // Bottom to top

                    keyframes = [

                        {
                            transform: 'translate3d(0, 0, 0)'
                        },

                        {
                            transform:

                                'translate3d(0, -' +
                                groupHeight +
                                'px, 0)'
                        }

                    ];

                }


                // ==============================
                // CONSTANT PIXEL-BASED SPEED
                // ==============================

                const speed = Math.max(

                    1,

                    Number(event.speed) || 35

                );


                const duration =

                    (groupHeight / speed) * 800;


                // ==============================
                // START INFINITE ANIMATION
                // ==============================

                const animation = track.animate(

                    keyframes,

                    {

                        duration: duration,

                        iterations: Infinity,

                        easing: 'linear',

                        fill: 'both'

                    }

                );


                // Restore progress after resize

                animation.currentTime =

                    previousProgress * duration;


                animations.set(columnId, animation);


                // No mouseenter or mouseleave handlers.
                // Animation continues even during hover.

            }


            // ==================================
            // RENDER ALL THREE COLUMNS
            // ==================================

            function renderGallery() {

                workData.events.slice(0, 3).forEach(

                    function (event, index) {

                        renderColumn(event, index);

                    }

                );

            }


            // ==================================
            // INITIAL RENDER
            // ==================================

            renderContent();

            renderEventList();

            renderGallery();


            // ==================================
            // RESPONSIVE RESIZE HANDLING
            // ==================================

            let resizeFrame = null;

            let previousWidth = gallery.clientWidth;

            let previousHeight = gallery.clientHeight;


            function handleResize() {

                if (resizeFrame) {

                    cancelAnimationFrame(resizeFrame);

                }

                resizeFrame = requestAnimationFrame(

                    function () {

                        const currentWidth =
                            gallery.clientWidth;

                        const currentHeight =
                            gallery.clientHeight;


                        if (

                            currentWidth === previousWidth &&

                            currentHeight === previousHeight

                        ) {

                            return;

                        }


                        previousWidth = currentWidth;

                        previousHeight = currentHeight;

                        renderGallery();

                    }

                );

            }


            if ('ResizeObserver' in window) {

                const observer = new ResizeObserver(

                    handleResize

                );

                observer.observe(gallery);

            } else {

                window.addEventListener(

                    'resize',

                    handleResize,

                    { passive: true }

                );

            }


            // ==================================
            // REDUCED MOTION CHANGE HANDLING
            // ==================================

            if (reducedMotion.addEventListener) {

                reducedMotion.addEventListener(

                    'change',

                    renderGallery

                );

            }


            // ==================================
            // PUBLIC DATA MANAGEMENT
            // ==================================

            window.risingSpiritsWork = {

                data: workData,

                refresh: function () {

                    renderContent();

                    renderEventList();

                    renderGallery();

                }

            };

        }


        // ======================================
        // INITIALIZE AFTER DOM LOAD
        // ======================================

        if (document.readyState === 'loading') {

            document.addEventListener(

                'DOMContentLoaded',

                initOurWork,

                { once: true }

            );

        } else {

            initOurWork();

        }

    })();

    // ==========================================
    // OUR WORK SECTION JAVASCRIPT END
    // ==========================================

    // WHAT WE DO HEADING BACKGROUND HOVER EFFECT
    (function () {
        const wwdHoverImages = [
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0015.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0016.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0017.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0018.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0019.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0020.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0021.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0022.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0023.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0024.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0025.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0026.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0027.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0028.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0029.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0030.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0031.jpg',
            './assets/img/Baradari and Sarvatto Jaipur 12Aug2026/IMG-20260812-WA0032.jpg'
        ];

        function initWwdHeadingHover() {
            const stage = document.getElementById('wwd-heading-stage');
            const grid = document.getElementById('wwd-hover-grid');

            if (!stage || !grid || wwdHoverImages.length === 0) return;

            // Build hidden image tiles dynamically from wwdHoverImages array
            const fragment = document.createDocumentFragment();
            const tiles = wwdHoverImages.map((src) => {
                const tile = document.createElement('div');
                tile.className = 'relative w-full h-full min-h-0 overflow-hidden rounded-[6px] will-change-transform';
                tile.style.opacity = '0';
                tile.style.transform = 'scale(0.92)';
                tile.style.transition = 'opacity 500ms ease-out, transform 500ms ease-out';

                const img = document.createElement('img');
                img.src = src;
                img.alt = '';
                img.decoding = 'async';
                img.className = 'w-full h-full object-cover';
                img.style.opacity = '0.55';

                tile.appendChild(img);
                fragment.appendChild(tile);
                return tile;
            });

            grid.appendChild(fragment);

            let activeIndex = -1;
            let touchHideTimer = null;

            function getColumnCount() {
                if (window.innerWidth >= 1024) return 6;
                if (window.innerWidth >= 768) return 4;
                return 3;
            }

            function setActiveTile(nextIndex) {
                if (nextIndex === activeIndex) return;

                if (activeIndex >= 0 && tiles[activeIndex]) {
                    tiles[activeIndex].style.opacity = '0';
                    tiles[activeIndex].style.transform = 'scale(0.92)';
                }

                if (nextIndex >= 0 && tiles[nextIndex]) {
                    tiles[nextIndex].style.opacity = '1';
                    tiles[nextIndex].style.transform = 'scale(1)';
                }

                activeIndex = nextIndex;
            }

            function showTileAtPoint(clientX, clientY) {
                const rect = stage.getBoundingClientRect();
                if (!rect.width || !rect.height) return;

                const isInside =
                    clientX >= rect.left &&
                    clientX <= rect.right &&
                    clientY >= rect.top &&
                    clientY <= rect.bottom;

                if (!isInside) {
                    setActiveTile(-1);
                    return;
                }

                const cols = getColumnCount();
                const rows = Math.max(1, Math.ceil(tiles.length / cols));

                const relX = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 0.9999);
                const relY = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 0.9999);

                const col = Math.floor(relX * cols);
                const row = Math.floor(relY * rows);
                const index = Math.min(row * cols + col, tiles.length - 1);

                setActiveTile(index);
            }

            document.addEventListener('pointermove', (event) => {
                if (event.pointerType !== 'touch') {
                    showTileAtPoint(event.clientX, event.clientY);
                }
            }, { passive: true });

            document.addEventListener('mousemove', (event) => {
                showTileAtPoint(event.clientX, event.clientY);
            }, { passive: true });

            document.addEventListener('mouseleave', () => {
                setActiveTile(-1);
            });

            // Mobile / Touch Screen Support
            stage.addEventListener('touchstart', (event) => {
                if (touchHideTimer) {
                    clearTimeout(touchHideTimer);
                    touchHideTimer = null;
                }
                const touch = event.touches[0];
                if (touch) {
                    showTileAtPoint(touch.clientX, touch.clientY);
                }
            }, { passive: true });

            stage.addEventListener('touchmove', (event) => {
                const touch = event.touches[0];
                if (touch) {
                    showTileAtPoint(touch.clientX, touch.clientY);
                }
            }, { passive: true });

            stage.addEventListener('touchend', () => {
                touchHideTimer = setTimeout(() => {
                    setActiveTile(-1);
                }, 700);
            }, { passive: true });

            stage.addEventListener('touchcancel', () => {
                setActiveTile(-1);
            }, { passive: true });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initWwdHeadingHover, { once: true });
        } else {
            initWwdHeadingHover();
        }
    })();

    // CONTACT ENQUIRY FORM
    (function () {
        function initContactForm() {
            const form = document.getElementById('contact-form');
            const successMsg = document.getElementById('contact-success');

            if (!form || !successMsg) return;

            form.addEventListener('submit', (event) => {
                event.preventDefault();
                successMsg.classList.remove('hidden');
                form.reset();
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initContactForm, { once: true });
        } else {
            initContactForm();
        }
    })();





    // OUR JOURNEY & LEADERSHIP SCROLL ANIMATION


    (function () {

        function initJourney() {

            const section = document.querySelector('#our-journey');

            const stage = document.querySelector('#journey-stage');

            if (!section || !stage) return;

            if (!window.gsap || !window.ScrollTrigger) return;

            if (section.dataset.journeyInitialized === 'true') return;

            section.dataset.journeyInitialized = 'true';

            gsap.registerPlugin(ScrollTrigger);


            // ======================================
            // GET ALL ELEMENTS
            // ======================================

            const firstScreen = section.querySelector(
                '#journey-first-screen'
            );

            const secondScreen = section.querySelector(
                '#journey-second-screen'
            );

            const imageWrapper = section.querySelector(
                '#journey-image-wrapper'
            );

            const image = section.querySelector(
                '#journey-image'
            );

            const journeyContent = section.querySelector(
                '#journey-content'
            );

            const label = section.querySelector(
                '#journey-label'
            );

            const firstDigit = section.querySelector(
                '#journey-digit-one'
            );

            const secondDigit = section.querySelector(
                '#journey-digit-two'
            );

            const plus = section.querySelector(
                '#journey-plus'
            );

            const experience = section.querySelector(
                '#journey-experience'
            );

            const description = section.querySelector(
                '#journey-description'
            );

            const leadershipItems = gsap.utils.toArray(
                '.journey-leader-item',
                section
            );


            // ======================================
            // ANIMATION SETTINGS
            // ======================================

            const settings = {

                scrollDistance: 3.5,

                scrub: 0.5,

                digitDuration: 0.9,

                imageDuration: 0.8,

                firstScreenHold: 0.8,

                transitionDuration: 0.7,

                leadershipStagger: 0.15,

                leadershipDuration: 0.5,

                lastScreenHold: 0.8

            };


            // ======================================
            // RESPONSIVE ANIMATION
            // ======================================

            const media = gsap.matchMedia();

            media.add(

                '(prefers-reduced-motion: no-preference)',

                function () {

                    // Calculate the space required by both screens.
                    // Prevent content from getting cut on small screens.

                    const viewportHeight = window.innerHeight;
                    const isDesktopViewport = window.innerWidth >= 1024 && viewportHeight >= 520;

                    const requiredHeight = Math.max(

                        firstScreen.scrollHeight,

                        secondScreen.scrollHeight

                    );


                    // On mobile/tablet or very short screens, keep normal
                    // document scrolling and animate both screens on scroll.

                        if (!isDesktopViewport && requiredHeight > viewportHeight + 8) {

                            const mobileTimeline = gsap.timeline({

                                scrollTrigger: {

                                    trigger: firstDigit,

                                    start: 'top 90%',

                                    end: 'bottom 40%',

                                    scrub: settings.scrub,

                                    invalidateOnRefresh: true

                                }

                            });

                            mobileTimeline.fromTo(

                                firstDigit,

                                {
                                    yPercent: 110,
                                    autoAlpha: 0
                                },

                                {
                                    yPercent: 0,
                                    autoAlpha: 1,
                                    duration: 1,
                                    ease: 'none'
                                },

                                0

                            );

                            mobileTimeline.fromTo(

                                secondDigit,

                                {
                                    yPercent: -110,
                                    autoAlpha: 0
                                },

                                {
                                    yPercent: 0,
                                    autoAlpha: 1,
                                    duration: 1,
                                    ease: 'none'
                                },

                                0

                            );

                            mobileTimeline.fromTo(

                                plus,

                                {
                                    autoAlpha: 0,
                                    scale: 0.7
                                },

                                {
                                    autoAlpha: 1,
                                    scale: 1,
                                    duration: 0.4
                                }

                            );

                            return;

                        }


                        // ==================================
                        // CREATE SINGLE PINNED SCREEN
                        // ==================================

                        gsap.set(stage, {

                            height: viewportHeight,

                            overflow: 'hidden'

                        });


                        gsap.set(
                            [firstScreen, secondScreen],
                            {
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                minHeight: 0,
                                overflowY: 'auto'
                            }
                        );


                        // ==================================
                        // INITIAL STATES
                        // ==================================

                        gsap.set(firstScreen, {

                            autoAlpha: 1,

                            zIndex: 2

                        });

                        gsap.set(secondScreen, {

                            autoAlpha: 0,

                            zIndex: 3

                        });


                        // Image hidden initially

                        gsap.set(imageWrapper, {

                            clipPath: 'inset(100% 0% 0% 0%)'

                        });

                        gsap.set(image, {

                            scale: 1.06

                        });


                        // First digit comes from bottom

                        gsap.set(firstDigit, {

                            yPercent: 110,

                            autoAlpha: 0

                        });


                        // Second digit comes from top

                        gsap.set(secondDigit, {

                            yPercent: -110,

                            autoAlpha: 0

                        });


                        // Plus symbol

                        gsap.set(plus, {

                            autoAlpha: 0,

                            scale: 0.7

                        });


                        // Remaining journey content

                        gsap.set(

                            [label, experience, description],

                            {

                                autoAlpha: 0,

                                y: 30

                            }

                        );


                        // Leadership content hidden

                        gsap.set(leadershipItems, {

                            autoAlpha: 0,

                            y: 40

                        });


                        // Accessibility

                        secondScreen.inert = true;

                        secondScreen.setAttribute(
                            'aria-hidden',
                            'true'
                        );


                        // ==================================
                        // MAIN SCROLL TIMELINE
                        // ==================================

                        const timeline = gsap.timeline({

                            defaults: {

                                ease: 'none'

                            },

                            scrollTrigger: {

                                trigger: stage,

                                start: 'top top',

                                end: function () {

                                    return '+=' + (

                                        window.innerHeight *
                                        settings.scrollDistance

                                    );

                                },

                                pin: true,

                                pinSpacing: true,

                                scrub: settings.scrub,

                                anticipatePin: 1,

                                invalidateOnRefresh: true,

                                markers: false

                            }

                        });


                        // ==================================
                        // STEP 01 - IMAGE REVEAL
                        // ==================================

                        timeline.to(

                            imageWrapper,

                            {

                                clipPath: 'inset(0% 0% 0% 0%)',

                                duration: settings.imageDuration,

                                ease: 'power2.inOut'

                            }

                        );

                        timeline.to(

                            image,

                            {

                                scale: 1,

                                duration: settings.imageDuration,

                                ease: 'power2.out'

                            },

                            '<'

                        );


                        // ==================================
                        // STEP 02 - OUR JOURNEY LABEL
                        // ==================================

                        timeline.to(label, {

                            autoAlpha: 1,

                            y: 0,

                            duration: 0.3

                        });


                        // ==================================
                        // STEP 03 - OPPOSITE DIGIT REVEAL
                        // ==================================

                        timeline.addLabel('digits-reveal');


                        // First 2: bottom to top

                        timeline.to(

                            firstDigit,

                            {

                                yPercent: 0,

                                autoAlpha: 1,

                                duration: settings.digitDuration,

                                ease: 'power3.out'

                            },

                            'digits-reveal'

                        );


                        // Second 2: top to bottom

                        timeline.to(

                            secondDigit,

                            {

                                yPercent: 0,

                                autoAlpha: 1,

                                duration: settings.digitDuration,

                                ease: 'power3.out'

                            },

                            'digits-reveal'

                        );


                        // ==================================
                        // STEP 04 - PLUS SYMBOL
                        // ==================================

                        timeline.to(plus, {

                            autoAlpha: 1,

                            scale: 1,

                            duration: 0.4,

                            ease: 'power2.out'

                        });


                        // ==================================
                        // STEP 05 - EXPERIENCE HEADING
                        // ==================================

                        timeline.to(experience, {

                            autoAlpha: 1,

                            y: 0,

                            duration: 0.45,

                            ease: 'power2.out'

                        });


                        // ==================================
                        // STEP 06 - DESCRIPTION
                        // ==================================

                        timeline.to(description, {

                            autoAlpha: 1,

                            y: 0,

                            duration: 0.4

                        });


                        // Hold first screen

                        timeline.to({}, {

                            duration: settings.firstScreenHold

                        });


                        // ==================================
                        // STEP 07 - REMOVE FIRST SCREEN
                        // ==================================

                        timeline.addLabel('journey-exit');


                        // Image disappears towards the top

                        timeline.to(

                            imageWrapper,

                            {

                                clipPath: 'inset(0% 0% 100% 0%)',

                                duration: settings.transitionDuration,

                                ease: 'power2.inOut'

                            },

                            'journey-exit'

                        );


                        // Right side content disappears

                        timeline.to(

                            journeyContent,

                            {

                                autoAlpha: 0,

                                y: -45,

                                duration: settings.transitionDuration,

                                ease: 'power2.inOut'

                            },

                            'journey-exit'

                        );


                        // Hide complete first screen

                        timeline.set(firstScreen, {

                            autoAlpha: 0

                        });


                        // ==================================
                        // STEP 08 - SHOW LEADERSHIP SCREEN
                        // ==================================

                        timeline.addLabel('leadership-start');

                        timeline.set(secondScreen, {

                            autoAlpha: 1

                        });


                        // ==================================
                        // STEP 09 - LEADERSHIP CONTENT REVEAL
                        // ==================================

                        timeline.to(leadershipItems, {

                            autoAlpha: 1,

                            y: 0,

                            duration: settings.leadershipDuration,

                            stagger: settings.leadershipStagger,

                            ease: 'power2.out'

                        });


                        // Hold complete leadership content

                        timeline.to({}, {

                            duration: settings.lastScreenHold

                        });


                        // ==================================
                        // ACTIVE SCREEN MANAGEMENT
                        // ==================================

                        function updateActiveScreen() {

                            const leadershipActive =

                                timeline.time() >=
                                timeline.labels['leadership-start'];


                            firstScreen.inert = leadershipActive;

                            secondScreen.inert = !leadershipActive;


                            firstScreen.setAttribute(

                                'aria-hidden',

                                String(leadershipActive)

                            );


                            secondScreen.setAttribute(

                                'aria-hidden',

                                String(!leadershipActive)

                            );

                        }


                        timeline.eventCallback(

                            'onUpdate',

                            updateActiveScreen

                        );


                        updateActiveScreen();


                        // ==================================
                        // CLEANUP
                        // ==================================

                        return function () {

                            firstScreen.inert = false;

                            secondScreen.inert = false;

                            firstScreen.removeAttribute('aria-hidden');

                            secondScreen.removeAttribute('aria-hidden');

                        };

                    }

                );


            // Rebuild layout when viewport size changes

            let resizeTimer;

            let previousWidth = window.innerWidth;

            let previousHeight = window.innerHeight;

            window.addEventListener('resize', function () {

                clearTimeout(resizeTimer);

                resizeTimer = setTimeout(function () {

                    const widthChanged =

                        previousWidth !== window.innerWidth;

                    const heightChanged =

                        Math.abs(
                            previousHeight - window.innerHeight
                        ) > 40;


                    if (!widthChanged && !heightChanged) return;

                    previousWidth = window.innerWidth;

                    previousHeight = window.innerHeight;

                    gsap.matchMediaRefresh();

                    ScrollTrigger.refresh();

                }, 200);

            }, { passive: true });


            ScrollTrigger.refresh();

        }


        // ======================================
        // INITIALIZE AFTER FONTS ARE LOADED
        // ======================================

        function startJourney() {

            if (document.fonts && document.fonts.ready) {

                document.fonts.ready.then(initJourney);

            } else {

                initJourney();

            }

        }


        if (document.readyState === 'loading') {

            document.addEventListener(

                'DOMContentLoaded',

                startJourney,

                { once: true }

            );

        } else {

            startJourney();

        }

    })();

    //  OUR JOURNEY & LEADERSHIP ANIMATION END

    // GLOBAL SCROLLTRIGGER REFRESH ON VIEWPORT RESIZE
    (function () {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

        let globalResizeTimer;
        let lastW = window.innerWidth;
        let lastH = window.innerHeight;

        window.addEventListener('resize', () => {
            clearTimeout(globalResizeTimer);
            globalResizeTimer = setTimeout(() => {
                const wChanged = lastW !== window.innerWidth;
                const hChanged = Math.abs(lastH - window.innerHeight) > 40;
                if (!wChanged && !hChanged) return;

                lastW = window.innerWidth;
                lastH = window.innerHeight;

                gsap.matchMediaRefresh();
                ScrollTrigger.refresh();
            }, 180);
        }, { passive: true });
    })();

})();