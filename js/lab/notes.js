/**
 * Engineering Notes — Complete, Structured Articles
 */
(function () {
    "use strict";

    const { esc, initSegmentedControl } = window.LabUtils;

    const NOTES = [
        {
            slug: "problem-before-framework",
            title: "Why understanding the problem matters more than choosing a framework",
            problem: "Teams often spend weeks debating React vs Next.js or SQL vs NoSQL before verifying what workflow actually slows down the user.",
            analogy: "Buying power tools before measuring the room—the fastest saw doesn't help if you cut the wrong board.",
            simple: "Talk to the people doing the work manually today, find the real bottleneck, and pick boring, reliable tools that fit the job.",
            technical: "Map domain entities, concurrency risks, and operational constraints first. A well-structured PostgreSQL schema and simple REST API solve more real bugs than premature microservice abstractions.",
            tradeoffs: "Moving fast into code feels productive early, but wrong assumptions create expensive rewrites later.",
            mistakes: "Over-engineering for hypothetical scale before validating day-one workflows.",
            takeaway: "Clarity on the problem makes every technical choice simpler."
        },
        {
            slug: "concurrent-booking",
            title: "Why two users can accidentally book the same appointment",
            problem: "Under normal single-user testing, checking if a slot is open and saving a booking works fine—until two users tap 'Confirm' at the same moment.",
            analogy: "Two people checking an empty parking spot from opposite entrances and driving in at the same time.",
            simple: "If the database doesn't lock the spot while the first person is confirming, the second person sees it as open too.",
            technical: "Read-then-write without locking creates a race condition. Protect critical slots using a DB transaction with row-level locking (SELECT ... FOR UPDATE) or an atomic conditional update plus a UNIQUE(slot_id) constraint.",
            tradeoffs: "Row locks add tiny wait times on contended rows, which is negligible compared to fixing double-booked customers.",
            mistakes: "Assuming an ordinary transaction without locking or unique constraints prevents concurrent writes.",
            takeaway: "Enforce critical invariants at the database boundary, not just in UI state."
        },
        {
            slug: "rn-android-native",
            title: "How React Native communicates with Android native services",
            problem: "Cross-platform JavaScript UI cannot directly run OS-level background timers, accessibility monitors, or biometric prompts.",
            analogy: "A translator passing instructions between the front desk (TypeScript UI) and building security (Android OS).",
            simple: "In FocusLock, the React Native screen asks a small Kotlin helper to start the focus timer or block distracting apps, and listens for updates back.",
            technical: "A custom Kotlin Native Module exposes annotated methods to JS/TS and emits events back while managing Android's AccessibilityService, ForegroundService, and BiometricPrompt.",
            tradeoffs: "Native modules add platform-specific maintenance, so keep the bridge interface minimal and declarative.",
            mistakes: "Trying to poll OS state from JavaScript timers that get killed when the app backgrounds.",
            takeaway: "Knowing the native boundary removes the ceiling on what React Native apps can do."
        },
        {
            slug: "caching-tradeoffs",
            title: "How caching reduces repeated work",
            problem: "Fetching unchanged catalog or fixture data from the database on every request wastes I/O and slows down responses.",
            analogy: "Keeping today's most-used reference sheet on your desk instead of walking to the archive room every minute.",
            simple: "Caching stores a fast copy of recent answers so repeat visitors get instant responses.",
            technical: "Cache-aside patterns check fast memory first (TTL-bounded) and fall back to PostgreSQL on cache misses, invalidating keys on writes.",
            tradeoffs: "Faster reads vs the risk of serving stale data if invalidation or TTL is poorly tuned.",
            mistakes: "Caching user-specific or rapidly mutating state without clear invalidation rules.",
            takeaway: "Cache what is read often and changes predictably—and always design for cache misses."
        },
        {
            slug: "ai-code-needs-tests",
            title: "Why AI-generated code still needs testing",
            problem: "AI-generated code often looks clean and idiomatic at a glance while silently missing edge cases, auth checks, or concurrency guards.",
            analogy: "A fluent proofreader who fixes grammar without checking whether the math in the report is true.",
            simple: "AI can draft code fast, but only running real tests proves it handles bad inputs, dropped networks, and permissions.",
            technical: "LLMs optimize for plausible syntax, not system invariants. Engineers must verify auth middleware, input schemas, error paths, and execute real assertions.",
            tradeoffs: "Reviewing and testing takes deliberate time, which prevents silent production regressions.",
            mistakes: "Assuming AI-generated tests have passed without executing them or checking assertions.",
            takeaway: "AI accelerates drafting; verification and ownership remain human."
        },
        {
            slug: "systematic-debugging",
            title: "How to debug a production issue systematically",
            problem: "Guessing at fixes in production wastes hours and often introduces new bugs.",
            analogy: "Tracing a power outage breaker-by-breaker instead of replacing lightbulbs at random.",
            simple: "Reproduce the issue, check the logs around the exact time it failed, isolate whether it's the app, network, or database, and verify the fix.",
            technical: "Correlate client reproduction steps with server/CloudWatch logs, inspect status codes and payload shapes, isolate the failing boundary, write a regression test, and deploy cleanly.",
            tradeoffs: "Disciplined triage feels slower in the first 10 minutes but resolves root causes instead of symptoms.",
            mistakes: "Silencing errors with broad try/catch blocks instead of fixing the underlying failure.",
            takeaway: "Logs + reproduction + isolation turn production fires into solvable engineering tasks."
        }
    ];

    let mode = "simple";
    let activeSlug = NOTES[0].slug;

    function getInitialSlug() {
        const s = new URLSearchParams(window.location.search).get("note");
        return NOTES.some((n) => n.slug === s) ? s : NOTES[0].slug;
    }

    function renderNotes() {
        const nav = document.getElementById("notesNav");
        nav.innerHTML = NOTES.map(
            (n) => `
            <button type="button" class="note-item-btn ${n.slug === activeSlug ? "is-active" : ""}" data-slug="${esc(n.slug)}">
                ${esc(n.title)}
            </button>
        `
        ).join("");

        nav.querySelectorAll("[data-slug]").forEach((b) => {
            b.addEventListener("click", () => {
                activeSlug = b.dataset.slug;
                const url = new URL(window.location.href);
                url.searchParams.set("note", activeSlug);
                history.replaceState(null, "", url.toString());
                renderNotes();
            });
        });

        const note = NOTES.find((n) => n.slug === activeSlug) || NOTES[0];
        document.getElementById("noteArticle").innerHTML = `
            <span class="sim-badge accent">Published Engineering Note</span>
            <h2 style="font-size:1.55rem;font-weight:800;margin:0.55rem 0 0.25rem;">${esc(note.title)}</h2>
            <div class="note-section">
                <h3>The Problem</h3>
                <p>${esc(note.problem)}</p>
            </div>
            <div class="note-section">
                <h3>Simple Real-World Analogy</h3>
                <p>${esc(note.analogy)}</p>
            </div>
            <div class="note-section">
                <h3>${mode === "simple" ? "Simple Explanation" : "Technical Explanation"}</h3>
                <p>${esc(mode === "simple" ? note.simple : note.technical)}</p>
            </div>
            <div class="note-section">
                <h3>Important Trade-offs</h3>
                <p>${esc(note.tradeoffs)}</p>
            </div>
            <div class="note-section">
                <h3>Common Mistakes</h3>
                <p>${esc(note.mistakes)}</p>
            </div>
            <div class="note-section">
                <h3>Key Takeaway</h3>
                <p><strong>${esc(note.takeaway)}</strong></p>
            </div>
        `;
    }

    document.addEventListener("DOMContentLoaded", () => {
        activeSlug = getInitialSlug();
        initSegmentedControl(document.getElementById("notesModeControl"), (m) => {
            mode = m;
            renderNotes();
        });
        renderNotes();
    });
})();
