/**
 * From Zero to Production — 7-Stage Interactive Guide
 */
(function () {
    "use strict";

    const { esc, initSegmentedControl, initCopyButtons, prefersReducedMotion } = window.LabUtils;

    const STAGES = [
        {
            num: 1,
            short: "Discover",
            title: "Stage 1: Discover the Problem",
            simple: "Before writing a single line of code, we sit down with the workshop owner, mechanics, and customers to see why bookings get missed or double-booked on paper.",
            technical: "Conduct stakeholder interviews, map existing manual state transitions (phone call → register → bay assignment), identify concurrency bottlenecks, and define measurable success criteria.",
            engineerDoes: [
                "Shadow the manual booking workflow and identify pain points (missed calls, double-booked bays, unclear wait times).",
                "Identify stakeholders: vehicle owners, service advisors, mechanics, and workshop admins.",
                "Define clear business objectives and success criteria before proposing technology."
            ],
            aiHelps: "Summarizing raw discovery notes, drafting structured stakeholder interview questions, and highlighting unasked edge-case questions.",
            humanVerifies: "Actual customer validation still requires human conversation—AI cannot observe real workshop floor bottlenecks or confirm what staff will actually adopt.",
            mistakes: "Jumping straight into picking a framework or building screens before confirming whether the real bottleneck is booking, mechanic scheduling, or parts inventory.",
            deliverable: "Validated Problem Statement"
        },
        {
            num: 2,
            short: "Define MVP",
            title: "Stage 2: Define the MVP",
            simple: "Decide the smallest useful version we can launch first—online slot booking and mechanic assignment—while saying 'no' to extras like loyalty points or live GPS tow-trucks for now.",
            technical: "Separate functional requirements (slot booking, staff assignment) from non-functional requirements (latency, auth, data integrity), write acceptance criteria, and cut scope.",
            engineerDoes: [
                "Map core user journeys for customer booking and admin staff assignment.",
                "Define functional requirements, non-functional constraints, and testable acceptance criteria.",
                "Explicitly cut unnecessary features so the first release ships reliably."
            ],
            aiHelps: "Brainstorming user stories, formatting acceptance criteria checklists, and surfacing edge cases like public holidays or cancelled slots.",
            humanVerifies: "Prioritization and business constraints—only humans can decide which features are essential for day-one operations versus nice-to-have.",
            mistakes: "Trying to build an all-in-one ERP for the first release, delaying feedback and inflating maintenance cost.",
            deliverable: "Product Scope & Implementation Roadmap"
        },
        {
            num: 3,
            short: "Design System",
            title: "Stage 3: Design the System",
            simple: "Sketch how the customer app, workshop admin dashboard, server, and database talk to each other—and make sure two customers can't accidentally claim the same slot.",
            technical: "Select a practical stack (React Native + Next.js + Node.js/Express + PostgreSQL), design REST endpoints, normalized tables, JWT/RBAC auth, and trade-offs.",
            engineerDoes: [
                "Define frontend vs backend responsibilities and REST API contracts.",
                "Design relational database tables (users, slots, bookings, staff) with unique constraints.",
                "Plan authentication (JWT), role-based authorization (customer vs admin), and deployment."
            ],
            aiHelps: "Drafting initial schema SQL, comparing architecture options, and generating starter API route outlines.",
            humanVerifies: "Validating data integrity constraints, authorization boundaries, and architectural trade-offs for the team's actual scale.",
            mistakes: "Storing booking slots only in client state or omitting database-level uniqueness/foreign-key rules.",
            deliverable: "System Architecture & Technical Design",
            interactive: "architecture"
        },
        {
            num: 4,
            short: "Build Product",
            title: "Stage 4: Build the Product",
            simple: "Build the product piece by piece—customer booking screens, admin calendar, and backend logic—while reviewing every piece of code for correctness.",
            technical: "Organize modular folders, build reusable UI components, implement backend transactions and validation, manage client state, and commit incrementally with Git.",
            engineerDoes: [
                "Implement incremental vertical slices (booking flow, slot availability, admin assignment).",
                "Write explicit error handling, input validation, and clean state transitions.",
                "Review and refactor generated code before committing to version control."
            ],
            aiHelps: "Generating repetitive boilerplate, drafting form components, suggesting refactors, and explaining unfamiliar library APIs.",
            humanVerifies: "AI-generated code is NOT automatically correct. Engineers must verify business rules, race conditions, input validation, and error paths.",
            mistakes: "Blindly accepting AI-generated handlers that skip input validation or allow race conditions.",
            deliverable: "Functional Application",
            interactive: "codeReview"
        },
        {
            num: 5,
            short: "Test & Validate",
            title: "Stage 5: Test and Validate",
            simple: "Try to break the app before real customers do—test bad inputs, dropped internet, expired logins, and two people booking the exact same time slot.",
            technical: "Run unit, integration, API, E2E, security, and regression tests. Verify edge cases including concurrency, idempotency, auth expiry, and DB failures.",
            engineerDoes: [
                "Test happy paths plus failure modes: network drops, duplicate clicks, expired JWTs, and DB errors.",
                "Verify role boundaries so customers cannot access admin endpoints.",
                "Execute real assertions rather than assuming code works."
            ],
            aiHelps: "Generating test case matrices from requirements, drafting unit/integration tests, creating synthetic test data, and explaining failing stack traces.",
            humanVerifies: "AI generating a test file does NOT mean the test passed. Humans must run the suite, verify meaningful assertions, and test real edge cases.",
            mistakes: "Testing only the happy path with valid inputs and a fast local network.",
            deliverable: "Validated Release Candidate",
            interactive: "testing"
        },
        {
            num: 6,
            short: "Deploy",
            title: "Stage 6: Deploy to Production",
            simple: "Move the tested app from development to staging and finally to live users using automated checks—stopping the release immediately if any test fails.",
            technical: "Separate dev/staging/prod environments, containerize with Docker, run GitHub Actions CI/CD, run DB migrations, manage secrets securely, and prepare rollback plans.",
            engineerDoes: [
                "Configure isolated environments, secrets management, and database migrations.",
                "Automate build and test gates in CI/CD before staging or production approval.",
                "Set up logging, monitoring, and a tested rollback strategy."
            ],
            aiHelps: "Drafting Dockerfiles, GitHub Actions YAML workflows, and summarizing sanitized deployment logs.",
            humanVerifies: "Validating secret isolation, migration safety, IAM permissions, and production approval gates.",
            mistakes: "Deploying directly from a local machine without staging verification or committing secrets to the repository.",
            deliverable: "Production Deployment",
            interactive: "pipeline"
        },
        {
            num: 7,
            short: "Measure & Improve",
            title: "Stage 7: Measure and Improve",
            simple: "Watch how real customers and staff use the live app, fix friction points, and measure whether bookings actually became faster and mistake-free.",
            technical: "Track application errors, API latency, and product funnel metrics; correlate sanitized logs with user feedback to prioritize the next iteration.",
            engineerDoes: [
                "Monitor production error rates, slow queries, and booking completion funnels.",
                "Gather feedback from workshop staff and customers after launch.",
                "Iterate on real usage bottlenecks rather than guessing."
            ],
            aiHelps: "Summarizing grouped user feedback and helping triage sanitized error log patterns.",
            humanVerifies: "Separating signal from noise in metrics and deciding which product improvements actually move business outcomes.",
            mistakes: "Treating launch day as the finish line and ignoring production logs or staff feedback.",
            deliverable: "Feedback-Driven Product Improvements",
            interactive: "metrics"
        }
    ];

    const TEST_SCENARIOS = [
        { id: "concurrent", label: "Two customers book same slot", type: "Concurrency", expected: "409 Conflict for second user; DB unique constraint + transaction prevents double booking.", status: "PASS" },
        { id: "invalid", label: "Invalid input (empty date / bad phone)", type: "Validation", expected: "400 Bad Request with clear field-level validation error before touching DB.", status: "PASS" },
        { id: "network", label: "Network failure during booking", type: "Resilience", expected: "Client shows retryable error state without creating phantom duplicate bookings.", status: "PASS" },
        { id: "unauth", label: "Unauthorized access to admin dashboard", type: "Security (AuthZ)", expected: "403 Forbidden from RBAC middleware when a customer token hits /admin/* routes.", status: "PASS" },
        { id: "expired", label: "Expired authentication token", type: "Security (AuthN)", expected: "401 Unauthorized triggers token refresh or clean re-login prompt.", status: "PASS" },
        { id: "duplicate", label: "Duplicate API requests (double-tap)", type: "Idempotency", expected: "Idempotency key / disabled submit button returns original booking instead of creating two.", status: "PASS" },
        { id: "payment", label: "Incorrect payment state", type: "Business Logic", expected: "Booking stays 'pending_payment' until verified server-side; never marked paid from client flag.", status: "PASS" },
        { id: "dbfail", label: "Database failure", type: "Fault Tolerance", expected: "Transaction rolls back cleanly, returns 503 Service Unavailable, logs sanitized error.", status: "PASS" }
    ];

    const PIPELINE_STEPS = [
        "Git Commit",
        "Pull Request",
        "Build",
        "Automated Tests",
        "Staging",
        "Approval",
        "Production",
        "Monitoring"
    ];

    let currentStage = 1;
    let currentMode = "simple";
    let pipelineTimer = null;

    function getInitialStage() {
        const p = new URLSearchParams(window.location.search);
        const s = parseInt(p.get("stage") || "1", 10);
        return s >= 1 && s <= 7 ? s : 1;
    }

    function renderStepper() {
        const el = document.getElementById("stageStepper");
        el.innerHTML = STAGES.map(
            (st) => `
            <button type="button" role="tab" class="stage-tab ${st.num === currentStage ? "is-active" : ""}" data-stage="${st.num}" aria-selected="${st.num === currentStage}">
                <span class="stage-tab-num">0${st.num}</span>
                <span class="stage-tab-name">${esc(st.short)}</span>
            </button>
        `
        ).join("");

        el.querySelectorAll(".stage-tab").forEach((btn) => {
            btn.addEventListener("click", () => goToStage(parseInt(btn.dataset.stage, 10)));
        });

        document.getElementById("stageCounterBadge").textContent = `Stage ${currentStage} of 7`;
        document.getElementById("stageProgressFill").style.width = `${(currentStage / 7) * 100}%`;
    }

    function buildInteractiveModule(stage) {
        if (stage.interactive === "architecture") {
            const nodes = [
                { id: "cust", label: "Customer Mobile/Web", desc: "Sends booking requests, views open service slots, and receives status updates." },
                { id: "admin", label: "Workshop Admin Dashboard", desc: "Manages daily bay capacity, assigns mechanics, and updates service status." },
                { id: "api", label: "Node.js / Express REST API", desc: "Validates inputs, enforces JWT + RBAC auth, and coordinates booking transactions." },
                { id: "db", label: "PostgreSQL Database", desc: "Stores users, slots, bookings, and staff assignments with unique slot constraints." }
            ];
            return `
                <div class="interactive-box">
                    <h3>Interactive System Architecture (Click any component)</h3>
                    <div class="flow-stage">
                        <div class="flow-nodes">
                            ${nodes
                                .map(
                                    (n, i) => `
                                <button type="button" class="flow-node ${i === 0 ? "is-active" : ""}" data-arch-desc="${esc(n.desc)}">${esc(n.label)}</button>
                                ${i < nodes.length - 1 ? '<span class="flow-connector is-lit"></span>' : ""}
                            `
                                )
                                .join("")}
                        </div>
                    </div>
                    <div class="sim-output" id="stage3ArchOut">${esc(nodes[0].desc)}</div>
                </div>
            `;
        }

        if (stage.interactive === "codeReview") {
            const blindCode = `// ❌ Blindly accepted AI draft (unsafe)
app.post('/bookings', async (req, res) => {
  const booking = await Booking.create(req.body);
  res.json(booking);
});`;
            const reviewedCode = `// ✅ Engineer-reviewed & corrected
app.post('/bookings', requireAuth, async (req, res) => {
  const { slotId, vehicleId } = validateBookingInput(req.body);
  const booking = await db.transaction(async (tx) => {
    const slot = await Slot.findOne({ where: { id: slotId, status: 'open' }, lock: tx.LOCK.UPDATE, transaction: tx });
    if (!slot) throw new ConflictError('Slot already reserved');
    await slot.update({ status: 'reserved' }, { transaction: tx });
    return Booking.create({ slotId, vehicleId, userId: req.user.id }, { transaction: tx });
  });
  return res.status(201).json(booking);
});`;
            return `
                <div class="interactive-box">
                    <h3>Code Review: Blind AI Output vs Engineer-Reviewed Implementation</h3>
                    <details class="lab-details" open>
                        <summary>Compare booking handler implementations</summary>
                        <div class="code-block-wrap">
                            <div class="code-block-head"><span>1. Blindly Accepted Draft (Missing auth, validation &amp; concurrency lock)</span><button type="button" class="copy-btn">Copy</button></div>
                            <pre>${esc(blindCode)}</pre>
                        </div>
                        <div class="code-block-wrap">
                            <div class="code-block-head"><span>2. Reviewed &amp; Corrected (Auth, validation &amp; transactional lock)</span><button type="button" class="copy-btn">Copy</button></div>
                            <pre>${esc(reviewedCode)}</pre>
                        </div>
                    </details>
                </div>
            `;
        }

        if (stage.interactive === "testing") {
            return `
                <div class="interactive-box">
                    <h3>Interactive Testing Playground</h3>
                    <p style="font-size:0.88rem;color:var(--lab-body);">Select a realistic failure or edge-case scenario to inspect the expected system behavior:</p>
                    <div class="scenario-grid">
                        ${TEST_SCENARIOS.map(
                            (sc, idx) => `
                            <button type="button" class="lab-btn-ghost ${idx === 0 ? "is-active" : ""}" data-test="${esc(sc.id)}">${esc(sc.label)}</button>
                        `
                        ).join("")}
                    </div>
                    <div class="sim-output" id="testScenarioOut"></div>
                </div>
            `;
        }

        if (stage.interactive === "pipeline") {
            return `
                <div class="interactive-box">
                    <h3>Animated Deployment Pipeline</h3>
                    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin:0.75rem 0;">
                        <button type="button" class="lab-btn" id="simDeploySuccess">Simulate Successful Deploy</button>
                        <button type="button" class="lab-btn-ghost" id="simDeployFail">Simulate Failed Test</button>
                        <button type="button" class="lab-btn-ghost" id="simDeployReset">Reset</button>
                    </div>
                    <div class="flow-stage">
                        <div class="flow-nodes" id="pipelineNodes">
                            ${PIPELINE_STEPS.map(
                                (step, idx) => `
                                <span class="flow-node" data-pstep="${idx}">${esc(step)}</span>
                                ${idx < PIPELINE_STEPS.length - 1 ? `<span class="flow-connector" data-pconn="${idx}"></span>` : ""}
                            `
                            ).join("")}
                        </div>
                    </div>
                    <div class="sim-output" id="pipelineStatusOut">Click a simulation button above to run the CI/CD pipeline.</div>
                </div>
            `;
        }

        if (stage.interactive === "metrics") {
            return `
                <div class="interactive-box">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                        <h3>Example Business Metrics to Track</h3>
                        <span class="sim-badge">Educational Example · Not Production Results</span>
                    </div>
                    <div class="metrics-grid">
                        <div class="metric-card"><strong>Time to Book</strong><span>Target: under 60 seconds end-to-end</span></div>
                        <div class="metric-card"><strong>Successful Bookings</strong><span>Completed reservations per day</span></div>
                        <div class="metric-card"><strong>Duplicate Incidents</strong><span>Target: 0 double-booked slots</span></div>
                        <div class="metric-card"><strong>Completion Rate</strong><span>Started vs confirmed bookings</span></div>
                        <div class="metric-card"><strong>Application Errors</strong><span>5xx responses &amp; unhandled crashes</span></div>
                    </div>
                </div>
            `;
        }
        return "";
    }

    function wireStageInteractions(stage) {
        initCopyButtons(document.getElementById("stageContainer"));

        if (stage.interactive === "architecture") {
            const btns = document.querySelectorAll("[data-arch-desc]");
            const out = document.getElementById("stage3ArchOut");
            btns.forEach((b) => {
                b.addEventListener("click", () => {
                    btns.forEach((x) => x.classList.remove("is-active"));
                    b.classList.add("is-active");
                    if (out) out.textContent = b.dataset.archDesc;
                });
            });
        }

        if (stage.interactive === "testing") {
            const out = document.getElementById("testScenarioOut");
            const btns = document.querySelectorAll("[data-test]");
            function showTest(id) {
                const sc = TEST_SCENARIOS.find((x) => x.id === id) || TEST_SCENARIOS[0];
                btns.forEach((b) => b.classList.toggle("is-active", b.dataset.test === sc.id));
                out.innerHTML = `<span class="sim-badge success">${esc(sc.type)} · ${esc(sc.status)}</span><p style="margin-top:0.45rem;"><strong>Expected Verified Behavior:</strong> ${esc(sc.expected)}</p>`;
            }
            btns.forEach((b) => b.addEventListener("click", () => showTest(b.dataset.test)));
            showTest(TEST_SCENARIOS[0].id);
        }

        if (stage.interactive === "pipeline") {
            const nodes = document.querySelectorAll("[data-pstep]");
            const conns = document.querySelectorAll("[data-pconn]");
            const out = document.getElementById("pipelineStatusOut");

            function resetPipe() {
                if (pipelineTimer) clearInterval(pipelineTimer);
                nodes.forEach((n) => n.classList.remove("is-active", "is-success", "is-error"));
                conns.forEach((c) => c.classList.remove("is-lit"));
                out.textContent = "Pipeline reset. Choose a simulation mode.";
            }

            function runPipe(shouldFail) {
                resetPipe();
                const failIndex = 3; // Automated Tests
                let step = 0;
                const delay = prefersReducedMotion ? 50 : 380;
                out.textContent = "Running CI/CD pipeline...";

                pipelineTimer = setInterval(() => {
                    if (step > 0) {
                        nodes[step - 1].classList.remove("is-active");
                        nodes[step - 1].classList.add("is-success");
                        if (conns[step - 1]) conns[step - 1].classList.add("is-lit");
                    }
                    if (shouldFail && step === failIndex) {
                        nodes[step].classList.add("is-error");
                        clearInterval(pipelineTimer);
                        out.innerHTML = `<span class="sim-badge error">Pipeline Stopped at Automated Tests</span><p style="margin-top:0.4rem;">Automated test suite failed (e.g., concurrent booking test failed). Staging and Production deployment blocked until fixed.</p>`;
                        return;
                    }
                    nodes[step].classList.add("is-active");
                    if (step === PIPELINE_STEPS.length - 1) {
                        nodes[step].classList.remove("is-active");
                        nodes[step].classList.add("is-success");
                        clearInterval(pipelineTimer);
                        out.innerHTML = `<span class="sim-badge success">Production Deployment Complete</span><p style="margin-top:0.4rem;">All automated tests passed, staging was approved, and production monitoring is active.</p>`;
                        return;
                    }
                    step++;
                }, delay);
            }

            document.getElementById("simDeploySuccess").addEventListener("click", () => runPipe(false));
            document.getElementById("simDeployFail").addEventListener("click", () => runPipe(true));
            document.getElementById("simDeployReset").addEventListener("click", resetPipe);
        }
    }

    function renderStage() {
        if (pipelineTimer) clearInterval(pipelineTimer);
        renderStepper();
        const st = STAGES[currentStage - 1];
        const container = document.getElementById("stageContainer");

        const primarySummary = currentMode === "simple" ? st.simple : st.technical;

        container.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.6rem;">
                <span class="sim-badge accent">Deliverable: ${esc(st.deliverable)}</span>
            </div>
            <h2 style="font-size:1.6rem;font-weight:800;margin-bottom:0.5rem;">${esc(st.title)}</h2>
            <p style="font-size:1rem;color:var(--lab-body);">${esc(primarySummary)}</p>

            <div class="stage-grid-6">
                <div class="stage-block">
                    <h3>1. In Simple Terms</h3>
                    <p>${esc(st.simple)}</p>
                </div>
                <div class="stage-block">
                    <h3>2. What the Engineer Does</h3>
                    <ul>${st.engineerDoes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
                </div>
                <div class="stage-block">
                    <h3>3. Where AI Helps</h3>
                    <p>${esc(st.aiHelps)}</p>
                </div>
                <div class="stage-block">
                    <h3>4. What Humans Must Verify</h3>
                    <p>${esc(st.humanVerifies)}</p>
                </div>
                <div class="stage-block">
                    <h3>5. Common Mistakes</h3>
                    <p>${esc(st.mistakes)}</p>
                </div>
                <div class="stage-block">
                    <h3>6. Deliverable</h3>
                    <p><strong>${esc(st.deliverable)}</strong></p>
                </div>
            </div>

            <details class="lab-details">
                <summary>Expand Technical Deep Dive Notes</summary>
                <p style="margin-top:0.5rem;font-size:0.9rem;color:var(--lab-body);">${esc(st.technical)}</p>
            </details>

            ${buildInteractiveModule(st)}

            <div class="stage-nav-footer">
                <button type="button" class="lab-btn-ghost" id="prevStageBtn" ${currentStage === 1 ? "disabled" : ""}>
                    <i class="ri-arrow-left-line" aria-hidden="true"></i> Previous Stage
                </button>
                <button type="button" class="lab-btn" id="nextStageBtn" ${currentStage === 7 ? "disabled" : ""}>
                    Next Stage <i class="ri-arrow-right-line" aria-hidden="true"></i>
                </button>
            </div>
        `;

        document.getElementById("prevStageBtn").addEventListener("click", () => goToStage(currentStage - 1));
        document.getElementById("nextStageBtn").addEventListener("click", () => goToStage(currentStage + 1));

        wireStageInteractions(st);
    }

    function goToStage(num) {
        if (num < 1 || num > 7) return;
        currentStage = num;
        const url = new URL(window.location.href);
        url.searchParams.set("stage", String(num));
        history.replaceState(null, "", url.toString());
        renderStage();
    }

    document.addEventListener("DOMContentLoaded", () => {
        currentStage = getInitialStage();
        initSegmentedControl(document.getElementById("guideModeControl"), (mode) => {
            currentMode = mode;
            renderStage();
        });
        renderStage();
    });
})();
