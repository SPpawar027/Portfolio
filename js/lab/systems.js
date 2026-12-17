/**
 * Systems, Explained Simply — 4 Interactive Experiments
 */
(function () {
    "use strict";

    const { esc, initSegmentedControl, initCopyButtons, prefersReducedMotion } = window.LabUtils;

    let currentExp = "api";
    let currentMode = "simple";
    let activeTimer = null;

    function stopTimers() {
        if (activeTimer) {
            clearInterval(activeTimer);
            activeTimer = null;
        }
    }

    /* ----------------------------------------------------------------------
       EXPERIMENT 1: API REQUEST LIFECYCLE
       ---------------------------------------------------------------------- */
    const API_NODES = [
        { name: "User Action", simple: "You tap 'Book Appointment' in the app.", tech: "Button onClick handler dispatches booking action." },
        { name: "Frontend", simple: "The app packages your form data and shows a loading spinner.", tech: "Validates client form state and calls fetch('/api/bookings')." },
        { name: "HTTP Request", simple: "Your request travels over the internet to the server.", tech: "POST /api/bookings with JSON body and Authorization: Bearer <JWT>." },
        { name: "Middleware", simple: "A security guard checks your login pass and input format.", tech: "Express JWT auth middleware + request schema validator." },
        { name: "Controller", simple: "The receptionist routes your request to the right desk.", tech: "BookingController extracts validated payload & user ID." },
        { name: "Service", simple: "Business rules check if the slot is open and assign a mechanic.", tech: "BookingService runs slot availability & transaction logic." },
        { name: "Database", simple: "The appointment is saved permanently in the filing cabinet.", tech: "PostgreSQL INSERT / COMMIT inside transaction." },
        { name: "Response", simple: "The server sends back a confirmation receipt.", tech: "HTTP 201 Created with JSON booking record." },
        { name: "UI Update", simple: "Your screen shows 'Booking Confirmed!'", tech: "TanStack Query / state updates and renders confirmation." }
    ];

    function renderApiExp(root) {
        let scenario = "success";
        let step = 0;
        let playing = false;

        root.innerHTML = `
            <h2>Experiment 1: API Request Lifecycle</h2>
            <p style="color:var(--lab-body);margin-top:0.35rem;">Watch how a single tap travels through frontend, HTTP, middleware, business logic, database, and back.</p>
            <div class="controls-bar">
                <button type="button" class="lab-btn" id="apiPlay">Play</button>
                <button type="button" class="lab-btn-ghost" id="apiPause">Pause</button>
                <button type="button" class="lab-btn-ghost" id="apiStep">Step</button>
                <button type="button" class="lab-btn-ghost" id="apiReset">Reset</button>
                <select id="apiScenario" class="lab-btn-ghost" aria-label="API scenario">
                    <option value="success">Scenario: 200/201 Success</option>
                    <option value="unauthorized">Scenario: 401 Unauthorized (Stops at Middleware)</option>
                    <option value="error">Scenario: 500 Server/DB Error (Fails at Database)</option>
                </select>
            </div>
            <div class="flow-stage">
                <div class="flow-nodes">
                    ${API_NODES.map(
                        (n, i) => `
                        <span class="flow-node" data-apinode="${i}">${esc(n.name)}</span>
                        ${i < API_NODES.length - 1 ? `<span class="flow-connector" data-apiconn="${i}"></span>` : ""}
                    `
                    ).join("")}
                </div>
            </div>
            <div class="explain-card" id="apiExplain"></div>
        `;

        const nodes = root.querySelectorAll("[data-apinode]");
        const conns = root.querySelectorAll("[data-apiconn]");
        const out = document.getElementById("apiExplain");

        function updateUi() {
            const failAt = scenario === "unauthorized" ? 3 : scenario === "error" ? 6 : -1;
            nodes.forEach((n, i) => {
                n.classList.remove("is-active", "is-success", "is-error");
                if (i < step) n.classList.add("is-success");
                if (i === step) {
                    n.classList.add(failAt === i ? "is-error" : "is-active");
                }
            });
            conns.forEach((c, i) => c.classList.toggle("is-lit", i < step));

            const curr = API_NODES[step];
            let note = currentMode === "simple" ? curr.simple : curr.tech;
            if (failAt === step) {
                note = scenario === "unauthorized"
                    ? "401 Unauthorized: Middleware rejected the missing/expired token before reaching Controller or Database."
                    : "500 Internal Server Error: Database operation failed; transaction rolled back and safe error returned.";
            }
            out.innerHTML = `<strong>Step ${step + 1}: ${esc(curr.name)}</strong><p style="margin-top:0.3rem;">${esc(note)}</p>`;
        }

        function advance() {
            const failAt = scenario === "unauthorized" ? 3 : scenario === "error" ? 6 : -1;
            if (failAt === step || step >= API_NODES.length - 1) {
                playing = false;
                stopTimers();
                return;
            }
            step++;
            updateUi();
        }

        document.getElementById("apiPlay").addEventListener("click", () => {
            if (playing) return;
            playing = true;
            activeTimer = setInterval(advance, prefersReducedMotion ? 120 : 520);
        });
        document.getElementById("apiPause").addEventListener("click", () => {
            playing = false;
            stopTimers();
        });
        document.getElementById("apiStep").addEventListener("click", advance);
        document.getElementById("apiReset").addEventListener("click", () => {
            playing = false;
            stopTimers();
            step = 0;
            updateUi();
        });
        document.getElementById("apiScenario").addEventListener("change", (e) => {
            playing = false;
            stopTimers();
            scenario = e.target.value;
            step = 0;
            updateUi();
        });

        updateUi();
    }

    /* ----------------------------------------------------------------------
       EXPERIMENT 2: DATABASE CACHING
       ---------------------------------------------------------------------- */
    function renderCacheExp(root) {
        let enabled = true;
        let requests = 100;
        let hitRate = 80;

        root.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
                <h2>Experiment 2: Database Caching</h2>
                <span class="sim-badge">Simulated Numbers</span>
            </div>
            <p style="color:var(--lab-body);margin-top:0.35rem;">
                ${currentMode === "simple"
                    ? "Analogy: Keeping your most-used tools on your desk (cache) instead of walking to the storage room (database) every single time."
                    : "Adjust cache state, request volume, and hit rate to observe simulated read load reduction—alongside TTL, cache misses, and invalidation trade-offs."}
            </p>
            <div class="controls-bar">
                <button type="button" class="lab-btn" id="cacheToggle">Caching: ON</button>
            </div>
            <div class="slider-row">
                <div class="slider-box">
                    <label for="reqSlider">Total Requests <span id="reqVal">100</span></label>
                    <input id="reqSlider" type="range" min="10" max="500" step="10" value="100" />
                </div>
                <div class="slider-box">
                    <label for="hitSlider">Assumed Cache Hit Rate <span id="hitVal">80%</span></label>
                    <input id="hitSlider" type="range" min="0" max="95" step="5" value="80" />
                </div>
            </div>
            <div class="flow-stage">
                <div class="flow-nodes">
                    <span class="flow-node is-active">App Server</span>
                    <span class="flow-connector is-lit"></span>
                    <span class="flow-node" id="cacheNode">In-Memory Cache (TTL)</span>
                    <span class="flow-connector" id="dbConn"></span>
                    <span class="flow-node" id="dbNode">PostgreSQL Database</span>
                </div>
            </div>
            <div class="stats-3">
                <div class="stat-pill"><strong id="simHits">80</strong><span>Simulated Cache Hits</span></div>
                <div class="stat-pill"><strong id="simMisses">20</strong><span>Simulated Cache Misses</span></div>
                <div class="stat-pill"><strong id="simDb">20</strong><span>Simulated DB Queries</span></div>
            </div>
            <div class="explain-card">
                <strong>Key Trade-offs: TTL, Stale Data &amp; Invalidation</strong>
                <p style="margin-top:0.3rem;font-size:0.88rem;color:var(--lab-body);">
                    Caching speeds up reads, but cached data can become <strong>stale</strong> if the database changes before the <strong>TTL (Time-To-Live)</strong> expires. Updates must invalidate or refresh affected cache keys.
                </p>
            </div>
        `;

        function recalc() {
            const hits = enabled ? Math.round((requests * hitRate) / 100) : 0;
            const misses = requests - hits;
            document.getElementById("reqVal").textContent = String(requests);
            document.getElementById("hitVal").textContent = `${hitRate}%`;
            document.getElementById("simHits").textContent = String(hits);
            document.getElementById("simMisses").textContent = String(misses);
            document.getElementById("simDb").textContent = String(misses);
            document.getElementById("cacheNode").className = `flow-node ${enabled ? "is-success" : "is-error"}`;
            document.getElementById("dbConn").className = `flow-connector ${misses > 0 ? "is-lit" : ""}`;
            document.getElementById("dbNode").className = `flow-node ${misses === requests ? "is-active" : ""}`;
        }

        document.getElementById("cacheToggle").addEventListener("click", (e) => {
            enabled = !enabled;
            e.target.textContent = `Caching: ${enabled ? "ON" : "OFF"}`;
            recalc();
        });
        document.getElementById("reqSlider").addEventListener("input", (e) => {
            requests = parseInt(e.target.value, 10);
            recalc();
        });
        document.getElementById("hitSlider").addEventListener("input", (e) => {
            hitRate = parseInt(e.target.value, 10);
            recalc();
        });
        recalc();
    }

    /* ----------------------------------------------------------------------
       EXPERIMENT 3: CONCURRENT APPOINTMENT BOOKING
       ---------------------------------------------------------------------- */
    function renderConcurrencyExp(root) {
        let safeMode = false;

        root.innerHTML = `
            <h2>Experiment 3: Concurrent Appointment Booking</h2>
            <p style="color:var(--lab-body);margin-top:0.35rem;">
                ${currentMode === "simple"
                    ? "Two customers tap 'Book 10:00 AM' at the exact same millisecond. Watch what happens without protection vs with proper database locking."
                    : "Simulates a read-then-write race condition vs row-level locking (SELECT ... FOR UPDATE) + UNIQUE constraint."}
            </p>
            <div class="controls-bar">
                <button type="button" class="lab-btn-ghost is-active" id="modeUnsafe">Without Concurrency Protection</button>
                <button type="button" class="lab-btn-ghost" id="modeSafe">With Transaction + Lock / Unique Constraint</button>
                <button type="button" class="lab-btn" id="runRace">Simulate Simultaneous Booking</button>
            </div>
            <div class="race-lanes">
                <div class="race-lane" id="laneA"><strong>Customer A (10:00 AM)</strong><p style="margin-top:0.35rem;font-size:0.88rem;">Waiting to book...</p></div>
                <div class="race-lane" id="laneB"><strong>Customer B (10:00 AM)</strong><p style="margin-top:0.35rem;font-size:0.88rem;">Waiting to book...</p></div>
            </div>
            <div class="explain-card" id="raceSummary">
                <strong>Important Nuance:</strong> An ordinary database transaction alone does <em>not</em> automatically prevent every race condition—you need appropriate locking (e.g., <code>FOR UPDATE</code>), atomic conditional updates, or a database <code>UNIQUE</code> constraint.
            </div>
            <div class="code-block-wrap">
                <div class="code-block-head"><span>PostgreSQL Transaction + Row Lock</span><button type="button" class="copy-btn">Copy</button></div>
                <pre>BEGIN;
SELECT id FROM slots WHERE id = $1 AND status = 'open' FOR UPDATE;
UPDATE slots SET status = 'reserved' WHERE id = $1;
INSERT INTO bookings (slot_id, user_id) VALUES ($1, $2); -- UNIQUE(slot_id)
COMMIT;</pre>
            </div>
        `;

        initCopyButtons(root);
        const unsafeBtn = document.getElementById("modeUnsafe");
        const safeBtn = document.getElementById("modeSafe");

        unsafeBtn.addEventListener("click", () => {
            safeMode = false;
            unsafeBtn.classList.add("is-active");
            safeBtn.classList.remove("is-active");
        });
        safeBtn.addEventListener("click", () => {
            safeMode = true;
            safeBtn.classList.add("is-active");
            unsafeBtn.classList.remove("is-active");
        });

        document.getElementById("runRace").addEventListener("click", () => {
            const laneA = document.getElementById("laneA");
            const laneB = document.getElementById("laneB");
            if (!safeMode) {
                laneA.innerHTML = `<strong>Customer A</strong><p style="margin-top:0.35rem;"><span class="sim-badge error">201 Created</span> Read status='open', inserted booking #101.</p>`;
                laneB.innerHTML = `<strong>Customer B</strong><p style="margin-top:0.35rem;"><span class="sim-badge error">201 Created</span> Also read status='open' before A finished—Double Booking!</p>`;
            } else {
                laneA.innerHTML = `<strong>Customer A</strong><p style="margin-top:0.35rem;"><span class="sim-badge success">201 Created</span> Acquired row lock, marked slot reserved, committed.</p>`;
                laneB.innerHTML = `<strong>Customer B</strong><p style="margin-top:0.35rem;"><span class="sim-badge accent">409 Conflict</span> Waited for lock, saw slot='reserved', cleanly rejected.</p>`;
            }
        });
    }

    /* ----------------------------------------------------------------------
       EXPERIMENT 4: AUTHENTICATION LIFECYCLE
       ---------------------------------------------------------------------- */
    const AUTH_NODES = [
        "Login",
        "Credential Validation",
        "Token / Session Creation",
        "Protected API Request",
        "Authorization (RBAC)",
        "Response"
    ];

    const AUTH_SCENARIOS = {
        success: { step: 5, status: "success", msg: "Authenticated (who you are) and Authorized (admin/user permission verified). Protected data returned." },
        invalid: { step: 1, status: "error", msg: "401 Unauthorized: Password hash did not match. No token issued." },
        expired: { step: 3, status: "error", msg: "401 Unauthorized: Access token expired. Client must use refresh token or re-authenticate." },
        refresh: { step: 2, status: "success", msg: "Valid refresh token verified; short-lived access token rotated securely." },
        role: { step: 4, status: "error", msg: "403 Forbidden: Valid user token (Authentication passed), but lacks 'admin' role (Authorization failed)." },
        logout: { step: 2, status: "accent", msg: "Session/refresh token invalidated server-side and cleared from client storage." }
    };

    function renderAuthExp(root) {
        root.innerHTML = `
            <h2>Experiment 4: Authentication Lifecycle</h2>
            <p style="color:var(--lab-body);margin-top:0.35rem;">
                ${currentMode === "simple"
                    ? "Authentication proves who you are (checking your ID at the door). Authorization checks what you're allowed to do inside (staff-only room vs customer lobby)."
                    : "Visualizes credential hashing, short-lived JWT/session creation, protected route verification, and RBAC checks."}
            </p>
            <div class="controls-bar">
                <select id="authScenario" class="lab-btn-ghost" aria-label="Authentication scenario">
                    <option value="success">Successful Login &amp; Request</option>
                    <option value="invalid">Invalid Credentials</option>
                    <option value="expired">Expired Access Token</option>
                    <option value="refresh">Token Refresh</option>
                    <option value="role">Unauthorized Role (403)</option>
                    <option value="logout">Logout</option>
                </select>
            </div>
            <div class="flow-stage">
                <div class="flow-nodes">
                    ${AUTH_NODES.map(
                        (n, i) => `
                        <span class="flow-node" data-authnode="${i}">${esc(n)}</span>
                        ${i < AUTH_NODES.length - 1 ? `<span class="flow-connector" data-authconn="${i}"></span>` : ""}
                    `
                    ).join("")}
                </div>
            </div>
            <div class="explain-card" id="authOut"></div>
        `;

        const nodes = root.querySelectorAll("[data-authnode]");
        const conns = root.querySelectorAll("[data-authconn]");
        const out = document.getElementById("authOut");

        function update(key) {
            const sc = AUTH_SCENARIOS[key] || AUTH_SCENARIOS.success;
            nodes.forEach((n, i) => {
                n.classList.remove("is-active", "is-success", "is-error");
                if (i < sc.step) n.classList.add("is-success");
                if (i === sc.step) n.classList.add(sc.status === "error" ? "is-error" : sc.status === "success" ? "is-success" : "is-active");
            });
            conns.forEach((c, i) => c.classList.toggle("is-lit", i < sc.step));
            out.innerHTML = `<span class="sim-badge ${esc(sc.status)}">${esc(AUTH_NODES[sc.step])}</span><p style="margin-top:0.4rem;">${esc(sc.msg)}</p>`;
        }

        document.getElementById("authScenario").addEventListener("change", (e) => update(e.target.value));
        update("success");
    }

    function renderActiveExperiment() {
        stopTimers();
        const root = document.getElementById("expContainer");
        if (currentExp === "api") renderApiExp(root);
        else if (currentExp === "cache") renderCacheExp(root);
        else if (currentExp === "concurrency") renderConcurrencyExp(root);
        else if (currentExp === "auth") renderAuthExp(root);
    }

    document.addEventListener("DOMContentLoaded", () => {
        initSegmentedControl(document.getElementById("sysModeControl"), (mode) => {
            currentMode = mode;
            renderActiveExperiment();
        });

        const tabs = document.querySelectorAll("[data-exp]");
        tabs.forEach((t) => {
            t.addEventListener("click", () => {
                currentExp = t.dataset.exp;
                tabs.forEach((x) => {
                    const on = x === t;
                    x.classList.toggle("is-active", on);
                    x.setAttribute("aria-selected", String(on));
                });
                renderActiveExperiment();
            });
        });

        renderActiveExperiment();
    });
})();
