

function makeLoader() {
    const startScrollAndGSAP = () => {
        initScrollAndGSAP();
    };

    if (sessionStorage.getItem('portfolio_visited') === 'true') {
        $("#PRELOADER").hide();
        if (document.readyState === 'complete') {
            startScrollAndGSAP();
        } else {
            $(window).on("load", startScrollAndGSAP);
        }
    } else {
        const handleFullLoad = () => {
            $("#PRELOADER").delay(500).fadeOut(500, function() {
                sessionStorage.setItem('portfolio_visited', 'true');
                startScrollAndGSAP();
            });
        };
        if (document.readyState === 'complete') {
            handleFullLoad();
        } else {
            $(window).on("load", handleFullLoad);
        }
    }
}

function makeDesign() {
    const canvas = document.getElementById('particles-js');
    if (!canvas) return;

    // Replace the div with a canvas element
    const c = document.createElement('canvas');
    c.id = 'particles-canvas';
    c.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;';
    canvas.style.position = 'relative';
    canvas.appendChild(c);

    const ctx = c.getContext('2d');
    let W = c.width  = canvas.offsetWidth  || window.innerWidth;
    let H = c.height = canvas.offsetHeight || window.innerHeight;

    const isMobile = window.innerWidth <= 768;
    const COUNT    = isMobile ? 40 : 80;
    const MAX_DIST = 200;   // max distance to draw a connecting line
    const MOUSE_RADIUS = 160; // radius of mouse influence
    const SPEED    = 0.6;

    let mouse = { x: -9999, y: -9999 };

    // Track mouse on the WINDOW so it works even when particles-js div clips pointer-events
    window.addEventListener('mousemove', (e) => {
        const rect = c.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });

    window.addEventListener('resize', () => {
        W = c.width  = canvas.offsetWidth  || window.innerWidth;
        H = c.height = canvas.offsetHeight || window.innerHeight;
        initParticles();
    });

    class Particle {
        constructor() { this.reset(true); }
        reset(init) {
            this.x  = Math.random() * W;
            this.y  = Math.random() * H;
            this.r  = Math.random() * 2 + 1;
            const angle = Math.random() * Math.PI * 2;
            this.vx = Math.cos(angle) * SPEED;
            this.vy = Math.sin(angle) * SPEED;
            this.opacity = Math.random() * 0.3 + 0.35;
        }
        update() {
            // Mouse attraction — particles steer toward cursor
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < MOUSE_RADIUS && dist > 0) {
                // Steer factor: strongest close to cursor, fades at edge
                const force  = (1 - dist / MOUSE_RADIUS) * 0.04;
                this.vx += (dx / dist) * force;
                this.vy += (dy / dist) * force;
            }

            // Clamp speed so attraction doesn't make them too fast
            const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
            if (speed > SPEED * 3.5) {
                this.vx = (this.vx / speed) * SPEED * 3.5;
                this.vy = (this.vy / speed) * SPEED * 3.5;
            }
            // Gradually restore natural speed when far from mouse
            if (dist >= MOUSE_RADIUS) {
                this.vx *= 0.995;
                this.vy *= 0.995;
                const s = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                if (s < SPEED * 0.5 && s > 0) {
                    this.vx = (this.vx / s) * SPEED * 0.5;
                    this.vy = (this.vy / s) * SPEED * 0.5;
                }
            }

            this.x += this.vx;
            this.y += this.vy;

            // Wrap around edges
            if (this.x < -10) this.x = W + 10;
            if (this.x > W + 10) this.x = -10;
            if (this.y < -10) this.y = H + 10;
            if (this.y > H + 10) this.y = -10;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(180,180,180,${this.opacity})`;
            ctx.fill();
        }
    }

    let particles = [];
    function initParticles() {
        particles = [];
        for (let i = 0; i < COUNT; i++) particles.push(new Particle());
    }
    initParticles();

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx   = particles[i].x - particles[j].x;
                const dy   = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MAX_DIST) {
                    const alpha = (1 - dist / MAX_DIST) * 0.3;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }

            // Extra bright line from particle to mouse cursor
            const mdx  = particles[i].x - mouse.x;
            const mdy  = particles[i].y - mouse.y;
            const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mdist < MOUSE_RADIUS * 0.85) {
                const alpha = (1 - mdist / (MOUSE_RADIUS * 0.85)) * 0.55;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);
        drawLines();
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(loop);
    }
    loop();
}


function typedAnimation() {
    var typeData = new Typed(".role", {
        strings: [
            "I'm a Full Stack Cross-Platform Mobile App Developer",
            "I have 1.5 Years of React Native Experience",
            "I Build Production-Ready Apps with React Native",
            "I Develop Scalable Backends with Node.js & Express",
            "I Love Solving Complex Engineering Problems",
        ],
        loop: true,
        typeSpeed: 100,
        backSpeed: 80,
        backDelay: 1000,
    });
}

const form = document.querySelector("form");
function sendMail() {
    Email.send({
        Host: "smtp.elasticemail.com",
        Username: "examplePoject323@gmail.com",
        Password: "3DF0FF70CC67214D8AB1C166BB835CB5837B",
        To: "examplePoject323@gmail.com",
        From: "examplePoject323@gmail.com",
        Subject: "This is the subject",
        Body: "And this is the body",
    }).then((message) => alert(message));
}

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        sendMail();
    });
}

makeDesign();
makeLoader();
typedAnimation();

// Mobile click handler for tech stack tooltips
document.addEventListener("DOMContentLoaded", () => {
    const pills = document.querySelectorAll(".skill-pill");
    pills.forEach((pill) => {
        pill.addEventListener("click", (e) => {
            if (window.innerWidth <= 968) {
                e.stopPropagation();
                const isActive = pill.classList.contains("active-tooltip");
                // Close all tooltips
                pills.forEach((p) => p.classList.remove("active-tooltip"));
                // Toggle this tooltip
                if (!isActive) {
                    pill.classList.add("active-tooltip");
                }
            }
        });
    });

    // Close tooltip when clicking outside
    document.addEventListener("click", () => {
        const pills = document.querySelectorAll(".skill-pill");
        pills.forEach((p) => p.classList.remove("active-tooltip"));
    });

    // Mobile click handler to navigate to project details on click of the project box
    const projectBoxes = document.querySelectorAll(".project-box");
    projectBoxes.forEach((box) => {
        box.addEventListener("click", (e) => {
            if (window.innerWidth <= 968) {
                // If user clicked directly on a link (App Store, Play Store, etc.) or button, don't override
                if (e.target.closest("a") || e.target.closest("button")) {
                    return;
                }
                const detailsLink = box.querySelector(".details-link");
                if (detailsLink) {
                    window.location.href = detailsLink.getAttribute("href");
                }
            }
        });
    });
});

// scrollRestoration is already set to 'manual' in <head> — no need to repeat here.

let scroller;

function initScrollAndGSAP() {
    // Hard-reset the scroll container before Locomotive touches it.
    // This prevents the browser's restored scroll position from leaking
    // into Locomotive's internal state after a reload from mid-page.
    const scrollEl = document.querySelector('#main-scroll-container');
    if (scrollEl) {
        scrollEl.scrollTop = 0;
        scrollEl.scrollLeft = 0;
    }
    window.scrollTo(0, 0);

    // 1. Initialize Locomotive Scroll
    scroller = new LocomotiveScroll({
        el: scrollEl || document.querySelector('#main-scroll-container'),
        smooth: true,
        multiplier: 1.25,
        lerp: 0.1,
        initPosition: { x: 0, y: 0 },
        smartphone: {
            smooth: false
        },
        tablet: {
            smooth: false
        }
    });

    // Force Locomotive to the very top immediately after init
    scroller.scrollTo(0, { duration: 0, disableLerp: true });

    // Update ScrollTrigger when Locomotive scroll updates
    scroller.on('scroll', (args) => {
        ScrollTrigger.update();

        // Hero blur: increases as user scrolls past the hero section
        const heroOverlay = document.getElementById('heroBlurOverlay');
        if (heroOverlay) {
            const scrollY   = args.scroll ? args.scroll.y : 0;
            if (scrollY <= 5) {
                heroOverlay.style.opacity = '0';
            } else {
                const vh = window.innerHeight;
                // progress: 0 at top, 1 when scroll = 1 viewport height
                const progress = Math.min(Math.max(scrollY / vh, 0), 1);
                
                // Disable on mobile completely to save battery/performance,
                // On desktop, only update the hardware-accelerated opacity property.
                if (window.innerWidth > 768) {
                    heroOverlay.style.opacity = progress.toString();
                } else {
                    heroOverlay.style.opacity = '0';
                }
            }
        }
    });

    // Automatically recalculate scroll height when page content height shifts
    let resizeTimeout;
    const resizeObserver = new ResizeObserver(() => {
        scroller.update();
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);
    });
    resizeObserver.observe(document.querySelector('#main-scroll-container'));

    // 2. Configure ScrollTrigger Proxy
    ScrollTrigger.scrollerProxy('#main-scroll-container', {
        scrollTop(value) {
            return arguments.length ? scroller.scrollTo(value, 0, 0) : scroller.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0, 
                left: 0, 
                width: window.innerWidth, 
                height: window.innerHeight
            };
        },
        pinType: document.querySelector('#main-scroll-container').style.transform ? "transform" : "fixed"
    });

    // 3. Set up page navigation anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                if (targetId === '#') {
                    return; // Ignore placeholder links
                }
                e.preventDefault();

                // Close mobile menu if a link inside the menu was clicked
                const menuCheckbox = document.querySelector('.nav input[type="checkbox"]');
                if (menuCheckbox && this.closest('.menu')) {
                    menuCheckbox.checked = false;
                }

                if (targetId === '#home') {
                    const spacer = document.querySelector('.hero-spacer');
                    if (spacer) {
                        scroller.scrollTo(spacer);
                    } else {
                        scroller.scrollTo('top');
                    }
                    return;
                }
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    scroller.scrollTo(targetElement);
                }
            }
        });
    });

    // 4. GSAP ENTRANCE ANIMATIONS (Hero section)
    const heroTl = gsap.timeline();
    
    heroTl.from('.nav-body', {
        y: -80,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out'
    });
    
    heroTl.from('.social-icons', {
        x: -80,
        opacity: 0,
        duration: 1,
        ease: 'power4.out'
    }, "-=0.8");
    
    heroTl.from('.hero-section h1, .hero-section .hero-title', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power4.out'
    }, "-=0.8");
    
    heroTl.from('#particles-js', {
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out'
    }, "-=1.2");

    // 5. SCROLL TRIGGER ANIMATIONS (Only run on desktop to prevent scroll lag on mobile/tablet)
    if (window.innerWidth > 768) {
        // ABOUT ME Section
        gsap.from('#aboutme .head-me', {
            scrollTrigger: {
                trigger: '#aboutme',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.about-me-container-left .profile-img-frame', {
            scrollTrigger: {
                trigger: '#aboutme',
                scroller: '#main-scroll-container',
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            x: -80,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        });

        gsap.from('.about-me-container-right > *', {
            scrollTrigger: {
                trigger: '#aboutme',
                scroller: '#main-scroll-container',
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // SKILLS Section
        gsap.from('#skills .head-title', {
            scrollTrigger: {
                trigger: '#skills',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.skills-category-card', {
            scrollTrigger: {
                trigger: '#skills',
                scroller: '#main-scroll-container',
                start: 'top 70%',
                toggleActions: 'play none none none'
            },
            y: 60,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
            onComplete: function() {
                gsap.set('.skills-category-card', { clearProps: "all" });
                document.querySelectorAll('.skills-category-card').forEach(card => {
                    card.classList.add('show-transition');
                });
            }
        });

        // PROJECTS Section
        gsap.from('#projects .head-title', {
            scrollTrigger: {
                trigger: '#projects',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.kickscore-box', {
            scrollTrigger: {
                trigger: '.kickscore-box',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            x: -120,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        });

        gsap.from('.veels-box', {
            scrollTrigger: {
                trigger: '.veels-box',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            x: 120,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        });

        gsap.from('.stationery-box', {
            scrollTrigger: {
                trigger: '.stationery-box',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            x: -120,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        });

        // OTHER PROJECTS Section
        gsap.from('.other-container .item', {
            scrollTrigger: {
                trigger: '.other-container',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            scale: 0.92,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // CONTACT Section
        gsap.from('#contactme', {
            scrollTrigger: {
                trigger: '#contactme',
                scroller: '#main-scroll-container',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 60,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }

    // Refresh ScrollTrigger and update Locomotive Scroll
    ScrollTrigger.addEventListener('refresh', () => scroller.update());
    ScrollTrigger.refresh();

    // Handle initial hash scroll if present (after all ScrollTriggers are refreshed)
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                scroller.scrollTo(target, { duration: 0, disableLerp: true });
                ScrollTrigger.refresh();
            }, 200);
        }
    }
}

// ============================================================
// HERO MOUSE-MOVE PARALLAX
// ============================================================
(function () {
    const heroSection = document.getElementById('heroSection');
    if (!heroSection) return;

    const layers = heroSection.querySelectorAll('.parallax-layer');
    if (!layers.length) return;

    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    const ease = 0.08; // smoothing — lower = slower/smoother

    let isVisible = true;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            isVisible = entry.isIntersecting;
        });
    });
    observer.observe(heroSection);

    // Track mouse relative to viewport center
    document.addEventListener('mousemove', (e) => {
        if (!isVisible) return;
        // Normalize to -1 → +1 range from center
        targetX = (e.clientX / window.innerWidth  - 0.5) * 2;
        targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function parallaxLoop() {
        if (isVisible) {
            // Lerp toward target
            currentX += (targetX - currentX) * ease;
            currentY += (targetY - currentY) * ease;

            layers.forEach((layer) => {
                const depth  = parseFloat(layer.dataset.depth) || 0.05;
                const moveX  = currentX * depth * 60; // max px shift
                const moveY  = currentY * depth * 40;
                gsap.set(layer, { x: moveX, y: moveY });
            });
        }
        requestAnimationFrame(parallaxLoop);
    }
    parallaxLoop();
})();



// ============================================================
// SCROLL INDICATOR — hide after user scrolls past hero
// ============================================================
(function () {
    const indicator = document.getElementById('scrollIndicator');
    if (!indicator) return;

    // Fallback: native scroll (for browsers without Locomotive)
    window.addEventListener('scroll', () => {
        indicator.classList.toggle('is-hidden', window.scrollY > 80);
    }, { passive: true });

    // Locomotive Scroll integration (waits until scroller is initialized)
    let attempts = 0;
    const waitForScroller = setInterval(() => {
        attempts++;
        if (typeof scroller !== 'undefined' && scroller) {
            clearInterval(waitForScroller);
            scroller.on('scroll', (args) => {
                const y = args.scroll ? args.scroll.y : 0;
                indicator.classList.toggle('is-hidden', y > 80);
            });
        } else if (attempts > 50) {
            clearInterval(waitForScroller); // Prevent memory leak
        }
    }, 200);
})();
