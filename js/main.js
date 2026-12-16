/**
 * Portfolio V2 — Main Application Script
 * Vanilla ES6+, IntersectionObserver animations, interactive architecture map,
 * and centralized data hydration from window.PORTFOLIO_DATA.
 */
(function () {
    "use strict";

    const DATA = window.PORTFOLIO_DATA;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    /* ----------------------------------------------------------------------
       1. PRELOADER
       ---------------------------------------------------------------------- */
    function initPreloader() {
        const preloader = document.getElementById("PRELOADER");
        if (!preloader) return;

        if (sessionStorage.getItem("portfolio_visited") === "true") {
            preloader.style.display = "none";
            return;
        }

        const hideLoader = () => {
            setTimeout(() => {
                preloader.style.transition = "opacity 0.45s ease";
                preloader.style.opacity = "0";
                setTimeout(() => {
                    preloader.style.display = "none";
                    sessionStorage.setItem("portfolio_visited", "true");
                }, 460);
            }, 450);
        };

        if (document.readyState === "complete") {
            hideLoader();
        } else {
            window.addEventListener("load", hideLoader, { once: true });
        }
    }

    /* ----------------------------------------------------------------------
       2. HERO PARTICLES (Preserved visual identity)
       ---------------------------------------------------------------------- */
    function initParticles() {
        const container = document.getElementById("particles-js");
        if (!container) return;

        const canvas = document.createElement("canvas");
        canvas.id = "particles-canvas";
        canvas.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;";
        container.style.position = "relative";
        container.appendChild(canvas);

        const ctx = canvas.getContext("2d");
        let W = (canvas.width = container.offsetWidth || window.innerWidth);
        let H = (canvas.height = container.offsetHeight || window.innerHeight);

        const isMobile = window.innerWidth <= 768;
        const COUNT = isMobile ? 36 : 72;
        const MAX_DIST = 190;
        const MOUSE_RADIUS = 160;
        const SPEED = 0.55;
        const mouse = { x: -9999, y: -9999 };

        if (!prefersReducedMotion) {
            window.addEventListener("mousemove", (e) => {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            });
            window.addEventListener("mouseleave", () => {
                mouse.x = -9999;
                mouse.y = -9999;
            });
        }

        class Particle {
            constructor() {
                this.x = Math.random() * W;
                this.y = Math.random() * H;
                this.r = Math.random() * 2 + 1;
                const angle = Math.random() * Math.PI * 2;
                this.vx = Math.cos(angle) * SPEED;
                this.vy = Math.sin(angle) * SPEED;
                this.opacity = Math.random() * 0.3 + 0.35;
            }
            update() {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < MOUSE_RADIUS && dist > 0) {
                    const force = (1 - dist / MOUSE_RADIUS) * 0.04;
                    this.vx += (dx / dist) * force;
                    this.vy += (dy / dist) * force;
                }
                const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                if (speed > SPEED * 3.5) {
                    this.vx = (this.vx / speed) * SPEED * 3.5;
                    this.vy = (this.vy / speed) * SPEED * 3.5;
                }
                this.x += this.vx;
                this.y += this.vy;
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
        function seed() {
            particles = Array.from({ length: COUNT }, () => new Particle());
        }
        seed();

        window.addEventListener("resize", () => {
            W = (canvas.width = container.offsetWidth || window.innerWidth);
            H = (canvas.height = container.offsetHeight || window.innerHeight);
            seed();
        });

        function drawFrame() {
            ctx.clearRect(0, 0, W, H);
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < MAX_DIST) {
                        const alpha = (1 - dist / MAX_DIST) * 0.28;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
                        ctx.lineWidth = 0.7;
                        ctx.stroke();
                    }
                }
                if (!prefersReducedMotion) {
                    particles[i].update();
                }
                particles[i].draw();
            }
            if (!prefersReducedMotion) {
                requestAnimationFrame(drawFrame);
            }
        }
        drawFrame();
    }

    /* ----------------------------------------------------------------------
       3. HERO TYPED & MOUSE PARALLAX
       ---------------------------------------------------------------------- */
    function initHeroEffects() {
        const roleEl = document.querySelector(".role");
        if (roleEl && typeof window.Typed === "function") {
            if (prefersReducedMotion) {
                roleEl.textContent = "Full-Stack Mobile & Web Developer";
            } else {
                new window.Typed(".role", {
                    strings: [
                        "Full-Stack Mobile & Web Developer",
                        "Building applications from idea to production",
                        "React Native · Next.js · Node.js · PostgreSQL · AWS"
                    ],
                    loop: true,
                    typeSpeed: 65,
                    backSpeed: 40,
                    backDelay: 1400
                });
            }
        }

        if (prefersReducedMotion) return;

        const heroSection = document.getElementById("heroSection");
        if (!heroSection) return;
        const layers = heroSection.querySelectorAll(".parallax-layer");
        if (!layers.length) return;

        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let isVisible = true;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isVisible = entry.isIntersecting;
            });
        });
        observer.observe(heroSection);

        document.addEventListener("mousemove", (e) => {
            if (!isVisible) return;
            targetX = (e.clientX / window.innerWidth - 0.5) * 2;
            targetY = (e.clientY / window.innerHeight - 0.5) * 2;
        });

        function loop() {
            if (isVisible) {
                currentX += (targetX - currentX) * 0.08;
                currentY += (targetY - currentY) * 0.08;
                layers.forEach((layer) => {
                    const depth = parseFloat(layer.dataset.depth) || 0.05;
                    layer.style.transform = `translate3d(${currentX * depth * 55}px, ${currentY * depth * 35}px, 0)`;
                });
            }
            requestAnimationFrame(loop);
        }
        loop();
    }

    /* ----------------------------------------------------------------------
       4. NATIVE SCROLL EFFECTS (Hero Blur + Scroll Indicator + Nav Close)
       ---------------------------------------------------------------------- */
    function initScrollBehavior() {
        const heroOverlay = document.getElementById("heroBlurOverlay");
        const indicator = document.getElementById("scrollIndicator");
        const progressBar = document.getElementById("scrollProgress");
        let ticking = false;

        function onScroll() {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
                const y = window.scrollY || window.pageYOffset;
                if (progressBar) {
                    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                    const ratio = maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0;
                    progressBar.style.transform = `scaleX(${ratio})`;
                }
                if (indicator) {
                    indicator.classList.toggle("is-hidden", y > 80);
                }
                if (heroOverlay) {
                    if (window.innerWidth <= 768 || y <= 5) {
                        heroOverlay.style.opacity = "0";
                    } else {
                        const progress = Math.min(Math.max(y / window.innerHeight, 0), 1);
                        heroOverlay.style.opacity = progress.toString();
                    }
                }
                ticking = false;
            });
        }

        window.addEventListener("scroll", onScroll, { passive: true });

        // Close mobile floating menu when clicking a link
        const menuCheckbox = document.querySelector('.nav input[type="checkbox"]');
        document.querySelectorAll('.menu a[href^="#"]').forEach((link) => {
            link.addEventListener("click", (e) => {
                const href = link.getAttribute("href");
                if (menuCheckbox) menuCheckbox.checked = false;
                if (href === "#home") {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
                }
            });
        });
    }

    /* ----------------------------------------------------------------------
       5. DYNAMIC DURATION HELPER
       ---------------------------------------------------------------------- */
    function formatDuration(startIso, endIso) {
        const start = new Date(startIso);
        const end = endIso ? new Date(endIso) : new Date();
        let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
        if (months < 1) months = 1;
        const years = Math.floor(months / 12);
        const remMonths = months % 12;
        const parts = [];
        if (years > 0) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
        if (remMonths > 0) parts.push(`${remMonths} mo${remMonths > 1 ? "s" : ""}`);
        return parts.join(" ");
    }

    /* ----------------------------------------------------------------------
       6. DATA HYDRATION
       ---------------------------------------------------------------------- */
    function renderAvailability() {
        const banner = document.getElementById("availabilityBanner");
        const text = document.getElementById("availabilityText");
        if (!banner || !text || !DATA?.availability) return;
        if (DATA.availability.enabled) {
            text.textContent = DATA.availability.status;
            banner.hidden = false;
        }
    }

    function renderCapabilities() {
        const grid = document.getElementById("capabilitiesGrid");
        if (!grid || !DATA?.capabilities) return;

        grid.innerHTML = DATA.capabilities
            .map(
                (cap) => `
            <article class="capability-card ${cap.featured ? "is-featured" : ""} reveal-on-scroll">
                <div class="cap-head">
                    <span class="cap-icon" aria-hidden="true"><i class="${escapeHtml(cap.icon)}"></i></span>
                    <h3 class="cap-title">${escapeHtml(cap.title)}</h3>
                </div>
                <p class="cap-summary">${escapeHtml(cap.summary)}</p>
                <ul class="cap-list">
                    ${cap.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
                </ul>
            </article>
        `
            )
            .join("");

        const wfEl = document.getElementById("aiWorkflow");
        const prEl = document.getElementById("aiPrinciples");
        const toolsEl = document.getElementById("aiToolsBadges");
        if (wfEl && DATA.aiEngineering) {
            wfEl.innerHTML = DATA.aiEngineering.workflow
                .map(
                    (w, idx) => `
                <div class="workflow-step">
                    <span class="workflow-step-num">0${idx + 1}</span>
                    <strong class="workflow-step-name">${escapeHtml(w.step)}</strong>
                    <span class="workflow-step-note">${escapeHtml(w.note)}</span>
                </div>
            `
                )
                .join("");
        }
        if (prEl && DATA.aiEngineering) {
            prEl.innerHTML = DATA.aiEngineering.principles.map((p) => `<li>${escapeHtml(p)}</li>`).join("");
        }
        if (toolsEl && DATA.aiEngineering) {
            toolsEl.innerHTML = DATA.aiEngineering.tools
                .map((t) => `<span class="ai-tool-chip">${escapeHtml(t)}</span>`)
                .join("");
        }
    }

    function buildProjectVisual(proj) {
        if (proj.image) {
            const imgSrc = proj.demoImage || proj.image;
            return `
                <div class="device-phone-frame">
                    <img src="${escapeHtml(imgSrc)}" loading="lazy" alt="${escapeHtml(proj.name)} application preview" />
                </div>
            `;
        }
        if (proj.mockupType === "dashboard") {
            return `
                <div class="visual-placeholder-card" aria-label="${escapeHtml(proj.name)} admin and mobile workflow preview">
                    <div class="placeholder-topbar">
                        <div class="placeholder-dots"><span></span><span></span><span></span></div>
                        <span class="placeholder-label">Web Admin &amp; Mobile</span>
                    </div>
                    <div class="placeholder-blocks">
                        <div class="placeholder-block"><strong>Evaluation Workflows</strong><br />Conditional reader surveys</div>
                        <div class="placeholder-block"><strong>Access &amp; Gifting</strong><br />Entitlement &amp; order rules</div>
                        <div class="placeholder-block"><strong>Review Moderation</strong><br />Reader feedback queue</div>
                        <div class="placeholder-block"><strong>Admin Config</strong><br />Catalog &amp; customer ops</div>
                    </div>
                </div>
            `;
        }
        return `
            <div class="visual-placeholder-card" aria-label="${escapeHtml(proj.name)} mobile workflow preview">
                <div class="placeholder-topbar">
                    <div class="placeholder-dots"><span></span><span></span><span></span></div>
                    <span class="placeholder-label">Android &amp; iOS Build</span>
                </div>
                <div class="placeholder-blocks">
                    <div class="placeholder-block"><strong>Checkout Flow</strong><br />Multi-currency pricing</div>
                    <div class="placeholder-block"><strong>State Persistence</strong><br />Reliable trip sessions</div>
                    <div class="placeholder-block"><strong>Env Config</strong><br />Isolated staging/prod</div>
                    <div class="placeholder-block"><strong>iOS Release</strong><br />TestFlight distribution</div>
                </div>
            </div>
        `;
    }

    function renderProfessionalWork() {
        const container = document.getElementById("professionalWorkGrid");
        if (!container || !DATA?.professionalProjects) return;

        container.innerHTML = DATA.professionalProjects
            .map(
                (proj, idx) => `
            <article class="pro-project-card ${idx % 2 === 1 ? "is-reversed" : ""} reveal-on-scroll">
                <div class="pro-project-info">
                    <div class="pro-meta-row">
                        <span class="pro-category-tag">${escapeHtml(proj.category)}</span>
                        <span class="pro-platform-tag">${escapeHtml(proj.platforms.join(" · "))}</span>
                    </div>
                    <h3 class="pro-title">${escapeHtml(proj.name)}</h3>
                    <p class="pro-summary">${escapeHtml(proj.summary)}</p>
                    <p class="pro-role-label">My Contributions (${escapeHtml(proj.role)})</p>
                    <ul class="pro-contributions">
                        ${proj.contributions.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
                    </ul>
                    <p class="pro-focus-note"><strong>Focus areas:</strong> ${escapeHtml(proj.focusAreas)}</p>
                    <div class="tech-pill-row">
                        ${proj.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}
                    </div>
                    <div class="pro-actions">
                        <a href="project-detail.html?project=${encodeURIComponent(proj.id)}" class="btn-case-study">
                            <span>View Case Study</span>
                            <i class="ri-arrow-right-line" aria-hidden="true"></i>
                        </a>
                        ${proj.links
                            .map(
                                (lnk) => `
                            <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="btn-store-link">
                                <i class="${escapeHtml(lnk.icon)}" aria-hidden="true"></i>
                                <span>${escapeHtml(lnk.label)}</span>
                            </a>
                        `
                            )
                            .join("")}
                    </div>
                </div>
                <div class="pro-project-visual">
                    ${buildProjectVisual(proj)}
                </div>
            </article>
        `
            )
            .join("");
    }

    function renderExperience() {
        const list = document.getElementById("experienceList");
        if (!list || !DATA?.experience) return;

        list.innerHTML = DATA.experience
            .map((exp) => {
                const duration = formatDuration(exp.startDate, exp.endDate);
                return `
                <article class="experience-card reveal-on-scroll">
                    <div class="exp-header">
                        <div class="exp-role">
                            <h3>${escapeHtml(exp.role)}</h3>
                            <span class="exp-company">${escapeHtml(exp.company)}, ${escapeHtml(exp.location)}</span>
                        </div>
                        <div class="exp-date">
                            <span class="exp-badge">${escapeHtml(exp.displayRange)}</span>
                            <span class="exp-duration-pill">${escapeHtml(duration)}</span>
                        </div>
                    </div>
                    <div class="exp-body">
                        <ul class="exp-list">
                            ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                        </ul>
                    </div>
                </article>
            `;
            })
            .join("");
    }

    function renderToolkit() {
        const grid = document.getElementById("toolkitGrid");
        if (!grid || !DATA?.toolkit) return;

        grid.innerHTML = DATA.toolkit
            .map(
                (group) => `
            <article class="toolkit-card reveal-on-scroll">
                <div class="toolkit-card-head">
                    <i class="${escapeHtml(group.icon)}" aria-hidden="true"></i>
                    <h3>${escapeHtml(group.category)}</h3>
                </div>
                <div class="toolkit-chips">
                    ${group.items
                        .map(
                            (item) => `
                        <span class="toolkit-chip ${escapeHtml(item.level)}" title="${item.level === "core" ? "Core expertise" : "Hands-on exposure"}">
                            <span class="dot" aria-hidden="true"></span>
                            <span>${escapeHtml(item.name)}</span>
                        </span>
                    `
                        )
                        .join("")}
                </div>
            </article>
        `
            )
            .join("");
    }

    function renderIndependentProjects() {
        const grid = document.getElementById("curiosityGrid");
        if (!grid || !DATA?.independentProjects) return;

        grid.innerHTML = DATA.independentProjects
            .map(
                (proj) => `
            <article class="curiosity-card ${proj.featured ? "is-featured" : ""} reveal-on-scroll">
                <div class="curiosity-top">
                    <div>
                        <span class="curiosity-category">${escapeHtml(proj.category)}</span>
                        <h3 class="curiosity-title">${escapeHtml(proj.name)}</h3>
                    </div>
                    <span class="curiosity-status">${escapeHtml(proj.status)}</span>
                </div>
                <p class="curiosity-summary">${escapeHtml(proj.summary)}</p>
                <ul class="curiosity-highlights">
                    ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
                </ul>
                <div class="tech-pill-row">
                    ${proj.tech.map((t) => `<span class="tech-chip">${escapeHtml(t)}</span>`).join("")}
                </div>
                <div class="pro-actions">
                    <a href="project-detail.html?project=${encodeURIComponent(proj.id)}" class="btn-case-study">
                        <span>View Case Study</span>
                        <i class="ri-arrow-right-line" aria-hidden="true"></i>
                    </a>
                </div>
            </article>
        `
            )
            .join("");
    }

    function renderArchitecture() {
        const diagram = document.getElementById("architectureDiagram");
        const decisionsEl = document.getElementById("architectureDecisions");
        if (!diagram || !DATA?.architecture) return;

        const layersHtml = DATA.architecture.layers
            .map((layer, idx) => {
                const arrow =
                    idx < DATA.architecture.layers.length - 1
                        ? `<div class="arch-flow-arrow" aria-hidden="true"><i class="ri-arrow-down-s-line"></i></div>`
                        : "";
                return `
                <div class="arch-layer-box">
                    <div class="arch-layer-label">${escapeHtml(layer.label)}</div>
                    <div class="arch-nodes-row">
                        ${layer.nodes
                            .map(
                                (node) => `
                            <button type="button"
                                class="arch-node-btn ${escapeHtml(node.status)}"
                                data-layer="${escapeHtml(layer.label)}"
                                data-name="${escapeHtml(node.name)}"
                                data-status="${escapeHtml(node.status)}"
                                data-detail="${escapeHtml(node.detail)}">
                                <span class="node-dot" aria-hidden="true"></span>
                                <span>${escapeHtml(node.name)}</span>
                            </button>
                        `
                            )
                            .join("")}
                    </div>
                </div>
                ${arrow}
            `;
            })
            .join("");

        diagram.innerHTML = `<div class="arch-layers-stack">${layersHtml}</div>`;

        const inspectorLayer = document.getElementById("archInspectorLayer");
        const inspectorStatus = document.getElementById("archInspectorStatus");
        const inspectorTitle = document.getElementById("archInspectorTitle");
        const inspectorDesc = document.getElementById("archInspectorDesc");

        function selectNode(btn) {
            diagram.querySelectorAll(".arch-node-btn").forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            if (inspectorLayer) inspectorLayer.textContent = btn.dataset.layer;
            if (inspectorTitle) inspectorTitle.textContent = btn.dataset.name;
            if (inspectorDesc) inspectorDesc.textContent = btn.dataset.detail;
            if (inspectorStatus) {
                const st = btn.dataset.status;
                inspectorStatus.className = `status-chip ${st}`;
                inspectorStatus.innerHTML = `<span class="dot"></span> ${st === "implemented" ? "Implemented" : "Planned"}`;
            }
        }

        const buttons = diagram.querySelectorAll(".arch-node-btn");
        buttons.forEach((btn) => {
            btn.addEventListener("click", () => selectNode(btn));
            btn.addEventListener("mouseenter", () => selectNode(btn));
        });
        if (buttons.length > 0) selectNode(buttons[0]);

        if (decisionsEl && DATA.architecture.decisions) {
            decisionsEl.innerHTML = DATA.architecture.decisions
                .map(
                    (d) => `
                <article class="arch-decision-item">
                    <h4>${escapeHtml(d.title)}</h4>
                    <p>${escapeHtml(d.detail)}</p>
                </article>
            `
                )
                .join("");
        }
    }

    function renderExploringAndBeyond() {
        const expGrid = document.getElementById("exploringGrid");
        if (expGrid && DATA?.exploring) {
            expGrid.innerHTML = DATA.exploring
                .map(
                    (item) => `
                <article class="exploring-card reveal-on-scroll">
                    <span class="exploring-tag">Learning Focus</span>
                    <h3>${escapeHtml(item.name)}</h3>
                    <p>${escapeHtml(item.note)}</p>
                </article>
            `
                )
                .join("");
        }

        const beyondGrid = document.getElementById("beyondGrid");
        if (beyondGrid && DATA?.beyond) {
            beyondGrid.innerHTML = DATA.beyond
                .map(
                    (item) => `
                <article class="beyond-card reveal-on-scroll">
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.detail)}</p>
                </article>
            `
                )
                .join("");
        }
    }

    /* ----------------------------------------------------------------------
       7. INTERSECTION OBSERVER SCROLL REVEALS
       ---------------------------------------------------------------------- */
    function initScrollReveals() {
        const targets = document.querySelectorAll(".reveal-on-scroll");
        if (!targets.length) return;

        // Assign subtle stagger within parent containers
        const parentCounters = new WeakMap();
        targets.forEach((el) => {
            const parent = el.parentElement;
            const count = parent ? (parentCounters.get(parent) || 0) : 0;
            if (parent) parentCounters.set(parent, count + 1);
            el.style.setProperty("--reveal-delay", `${Math.min(count * 70, 280)}ms`);
        });

        if (prefersReducedMotion || !("IntersectionObserver" in window)) {
            targets.forEach((el) => el.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
        );

        targets.forEach((el) => observer.observe(el));

        // Interactive cursor spotlight on primary cards
        if (!prefersReducedMotion) {
            document.querySelectorAll(".capability-card, .pro-project-card, .curiosity-card").forEach((card) => {
                card.classList.add("spotlight-card");
                card.addEventListener("mousemove", (e) => {
                    const rect = card.getBoundingClientRect();
                    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
                });
            });
        }
    }

    /* ----------------------------------------------------------------------
       8. CONTACT FORM & FOOTER
       ---------------------------------------------------------------------- */
    function initContactForm() {
        const form = document.getElementById("contactForm");
        const status = document.getElementById("formStatus");
        const yearEl = document.getElementById("footerYear");
        if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
        if (!form || !status) return;

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const accessKeyInput = form.querySelector('input[name="access_key"]');
            if (!accessKeyInput || accessKeyInput.value === "YOUR_ACCESS_KEY_HERE") {
                status.textContent = "Contact form endpoint key is not configured yet. Please email pawarsagar27000@gmail.com directly.";
                return;
            }
            status.textContent = "Sending message...";
            try {
                const res = await fetch(form.action, {
                    method: "POST",
                    body: new FormData(form),
                    headers: { Accept: "application/json" }
                });
                if (res.ok) {
                    status.textContent = "Message sent! I'll get back to you soon.";
                    form.reset();
                } else {
                    status.textContent = "Could not send message. Please email pawarsagar27000@gmail.com directly.";
                }
            } catch {
                status.textContent = "Network error. Please email pawarsagar27000@gmail.com directly.";
            }
        });
    }

    /* ----------------------------------------------------------------------
       INIT
       ---------------------------------------------------------------------- */
    document.addEventListener("DOMContentLoaded", () => {
        initPreloader();
        initParticles();
        initHeroEffects();
        initScrollBehavior();

        renderAvailability();
        renderCapabilities();
        renderProfessionalWork();
        renderExperience();
        renderToolkit();
        renderIndependentProjects();
        renderArchitecture();
        renderExploringAndBeyond();

        initScrollReveals();
        initContactForm();
    });
})();
