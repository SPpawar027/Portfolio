/**
 * Portfolio V2 — Main Application Script
 * Vanilla ES6+, IntersectionObserver animations, interactive architecture flows,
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
                preloader.style.transition = "opacity 0.4s ease";
                preloader.style.opacity = "0";
                setTimeout(() => {
                    preloader.style.display = "none";
                    sessionStorage.setItem("portfolio_visited", "true");
                }, 420);
            }, 400);
        };

        if (document.readyState === "complete") {
            hideLoader();
        } else {
            window.addEventListener("load", hideLoader, { once: true });
        }
    }

    /* ----------------------------------------------------------------------
       2. HERO PARTICLES (Pauses when hero is scrolled out of view)
       ---------------------------------------------------------------------- */
    function initParticles() {
        const container = document.getElementById("particles-js");
        const heroEl = document.getElementById("home");
        if (!container || !heroEl) return;

        const canvas = document.createElement("canvas");
        canvas.id = "particles-canvas";
        canvas.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;";
        container.style.position = "relative";
        container.appendChild(canvas);

        const ctx = canvas.getContext("2d");
        let W = (canvas.width = container.offsetWidth || window.innerWidth);
        let H = (canvas.height = container.offsetHeight || window.innerHeight);

        const isMobile = window.innerWidth <= 768;
        const COUNT = isMobile ? 32 : 64;
        const MAX_DIST = 185;
        const MOUSE_RADIUS = 155;
        const SPEED = 0.5;
        const mouse = { x: -9999, y: -9999 };

        let heroVisible = true;
        let rafId = null;

        if (!prefersReducedMotion) {
            window.addEventListener("mousemove", (e) => {
                if (!heroVisible) return;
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
                if (speed > SPEED * 3.2) {
                    this.vx = (this.vx / speed) * SPEED * 3.2;
                    this.vy = (this.vy / speed) * SPEED * 3.2;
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

        let particles = Array.from({ length: COUNT }, () => new Particle());

        window.addEventListener("resize", () => {
            W = (canvas.width = container.offsetWidth || window.innerWidth);
            H = (canvas.height = container.offsetHeight || window.innerHeight);
            particles = Array.from({ length: COUNT }, () => new Particle());
        });

        function drawFrame() {
            if (!heroVisible && !prefersReducedMotion) {
                rafId = null;
                return;
            }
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
            if (!prefersReducedMotion && heroVisible) {
                rafId = requestAnimationFrame(drawFrame);
            }
        }

        // Pause canvas loop when user scrolls past the hero
        window.addEventListener(
            "scroll",
            () => {
                const isPastHero = (window.scrollY || window.pageYOffset) > window.innerHeight * 1.1;
                if (isPastHero && heroVisible) {
                    heroVisible = false;
                    if (rafId) {
                        cancelAnimationFrame(rafId);
                        rafId = null;
                    }
                } else if (!isPastHero && !heroVisible) {
                    heroVisible = true;
                    if (!prefersReducedMotion && !rafId) {
                        rafId = requestAnimationFrame(drawFrame);
                    }
                }
            },
            { passive: true }
        );

        drawFrame();
    }

    /* ----------------------------------------------------------------------
       3. HERO TYPED & MOUSE PARALLAX
       ---------------------------------------------------------------------- */
    function initHeroEffects() {
        const roleEl = document.querySelector(".role");
        if (roleEl && typeof window.Typed === "function") {
            if (prefersReducedMotion) {
                roleEl.textContent = "React Native · Next.js · Node.js · PostgreSQL · AWS";
            } else {
                new window.Typed(".role", {
                    strings: [
                        "React Native · Next.js · Node.js · PostgreSQL · AWS",
                        "Android · iOS · Web · Desktop Applications",
                        "Idea → Architecture → Production"
                    ],
                    loop: true,
                    typeSpeed: 55,
                    backSpeed: 35,
                    backDelay: 1500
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
                    layer.style.transform = `translate3d(${currentX * depth * 48}px, ${currentY * depth * 30}px, 0)`;
                });
            }
            requestAnimationFrame(loop);
        }
        loop();
    }

    /* ----------------------------------------------------------------------
       4. STICKY NAVIGATION & SCROLL PROGRESS
       ---------------------------------------------------------------------- */
    function initScrollAndNav() {
        const heroOverlay = document.getElementById("heroBlurOverlay");
        const indicator = document.getElementById("scrollIndicator");
        const progressBar = document.getElementById("scrollProgress");
        const stickyNav = document.getElementById("stickyNav");
        const menuToggle = document.getElementById("stickyMenuToggle");
        const navLinks = document.getElementById("stickyNavLinks");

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
                if (stickyNav) {
                    stickyNav.classList.toggle("is-scrolled", y > 40);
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

        if (menuToggle && navLinks) {
            menuToggle.addEventListener("click", () => {
                const isOpen = navLinks.classList.toggle("is-open");
                menuToggle.setAttribute("aria-expanded", String(isOpen));
            });

            navLinks.querySelectorAll("a").forEach((link) => {
                link.addEventListener("click", (e) => {
                    navLinks.classList.remove("is-open");
                    menuToggle.setAttribute("aria-expanded", "false");
                    if (link.getAttribute("href") === "#home") {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
                    }
                });
            });
        }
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
    }

    function buildProjectVisual(proj) {
        if (proj.image) {
            return `
                <img src="${escapeHtml(proj.image)}" loading="lazy" alt="${escapeHtml(proj.name)} screenshot" class="pro-visual-img" />
            `;
        }
        return `
            <div class="visual-pending-card">
                <i class="ri-image-line" aria-hidden="true"></i>
                <strong>${escapeHtml(proj.name)}</strong>
                <span>${escapeHtml(proj.mockupLabel || "Screenshot pending")}</span>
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
                    <ul class="pro-contributions">
                        ${proj.contributions.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
                    </ul>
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
                            <span class="exp-company">${escapeHtml(exp.company)} — ${escapeHtml(exp.location)}</span>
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
        const flowTabsEl = document.getElementById("archFlowTabs");
        const flowDescEl = document.getElementById("archFlowDescription");
        const decisionsEl = document.getElementById("architectureDecisions");
        if (!diagram || !DATA?.architecture) return;

        const arrowSvg = `
            <div class="arch-flow-arrow" aria-hidden="true">
                <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 1V13M10 13L5 8.5M10 13L15 8.5" stroke="#64748b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </div>
        `;

        const layersHtml = DATA.architecture.layers
            .map((layer, idx) => {
                const arrow = idx < DATA.architecture.layers.length - 1 ? arrowSvg : "";
                return `
                <div class="arch-layer-box">
                    <div class="arch-layer-label">${escapeHtml(layer.label)}</div>
                    <div class="arch-nodes-row">
                        ${layer.nodes
                            .map(
                                (node) => `
                            <button type="button"
                                class="arch-node-btn ${escapeHtml(node.status)}"
                                data-id="${escapeHtml(node.id)}"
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

        const nodeButtons = diagram.querySelectorAll(".arch-node-btn");
        nodeButtons.forEach((btn) => {
            btn.addEventListener("click", () => selectNode(btn));
        });
        if (nodeButtons.length > 0) selectNode(nodeButtons[0]);

        // Selectable Data Flows
        if (flowTabsEl && DATA.architecture.flows) {
            flowTabsEl.innerHTML = DATA.architecture.flows
                .map(
                    (flow, idx) => `
                <button type="button" role="tab" class="arch-flow-tab ${idx === 0 ? "is-active" : ""}" data-flow="${escapeHtml(flow.id)}">
                    ${escapeHtml(flow.label)}
                </button>
            `
                )
                .join("");

            function selectFlow(flowId) {
                const flow = DATA.architecture.flows.find((f) => f.id === flowId) || DATA.architecture.flows[0];
                flowTabsEl.querySelectorAll(".arch-flow-tab").forEach((t) => {
                    t.classList.toggle("is-active", t.dataset.flow === flow.id);
                });
                if (flowDescEl) flowDescEl.textContent = flow.description;
                const activeSet = new Set(flow.activeNodes);
                nodeButtons.forEach((btn) => {
                    btn.classList.toggle("is-dimmed", !activeSet.has(btn.dataset.id));
                });
                const firstActive = Array.from(nodeButtons).find((btn) => activeSet.has(btn.dataset.id));
                if (firstActive) selectNode(firstActive);
            }

            flowTabsEl.querySelectorAll(".arch-flow-tab").forEach((tab) => {
                tab.addEventListener("click", () => selectFlow(tab.dataset.flow));
            });

            selectFlow(DATA.architecture.flows[0].id);
        }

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

        const parentCounters = new WeakMap();
        targets.forEach((el) => {
            const parent = el.parentElement;
            const count = parent ? parentCounters.get(parent) || 0 : 0;
            if (parent) parentCounters.set(parent, count + 1);
            el.style.setProperty("--reveal-delay", `${Math.min(count * 60, 240)}ms`);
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
            { threshold: 0.08, rootMargin: "0px 0px -25px 0px" }
        );

        targets.forEach((el) => observer.observe(el));

        document.querySelectorAll(".capability-card, .pro-project-card, .curiosity-card").forEach((card) => {
            card.classList.add("spotlight-card");
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                card.style.setProperty("--my", `${e.clientY - rect.top}px`);
            });
        });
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

    document.addEventListener("DOMContentLoaded", () => {
        initPreloader();
        initParticles();
        initHeroEffects();
        initScrollAndNav();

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
