/**
 * Building Faster with AI — Comparisons & Educational Shopkeeper Workflow
 */
(function () {
    "use strict";

    const { esc, initSegmentedControl } = window.LabUtils;

    const COMPARISONS = [
        {
            id: "req",
            label: "Requirements",
            aiDraftSimple: "AI turns messy voice notes from a workshop owner into a neat list of user stories.",
            aiDraftTech: "Prompt summarizes stakeholder notes into user stories and draft acceptance criteria.",
            verifiedSimple: "The engineer confirms with the owner which features are actually needed on day one and removes fluff.",
            verifiedTech: "Engineer validates functional vs non-functional constraints, cuts scope creep, and confirms edge cases with stakeholders."
        },
        {
            id: "dev",
            label: "Development",
            aiDraftSimple: "AI quickly writes the repetitive form and API boilerplate.",
            aiDraftTech: "Generates React Native form component + Express POST route draft.",
            verifiedSimple: "The engineer checks the logic so two customers can't book the same slot or submit broken data.",
            verifiedTech: "Engineer adds schema validation, auth middleware, transactional row locking, and clean error handling."
        },
        {
            id: "debug",
            label: "Debugging",
            aiDraftSimple: "AI suggests three possible reasons a notification didn't open the right screen.",
            aiDraftTech: "Given sanitized error logs and reproduction steps, AI ranks likely lifecycle or routing hypotheses.",
            verifiedSimple: "The engineer reproduces the bug on a real device, finds the true cause, and verifies the fix.",
            verifiedTech: "Engineer reproduces cold-start deep-link failure, confirms root cause in navigation listener, and verifies across Android/iOS."
        },
        {
            id: "test",
            label: "Testing",
            aiDraftSimple: "AI suggests a checklist of edge cases like expired logins and dropped internet.",
            aiDraftTech: "Drafts unit/integration test cases and synthetic payload fixtures from feature requirements.",
            verifiedSimple: "Writing a test checklist isn't enough—the engineer actually runs the tests and checks the results.",
            verifiedTech: "Engineer writes real assertions, executes the test suite, and verifies passing/failing outputs before merge."
        },
        {
            id: "deploy",
            label: "Deployment",
            aiDraftSimple: "AI drafts the server setup steps and checklist.",
            aiDraftTech: "Generates initial Dockerfile and GitHub Actions CI/CD workflow YAML.",
            verifiedSimple: "The engineer makes sure passwords stay secret and that failed tests stop the deployment.",
            verifiedTech: "Engineer audits IAM least-privilege, secret injection, migration safety, and staging approval gates."
        }
    ];

    let mode = "simple";
    let activeId = "req";

    function renderComparison() {
        const c = COMPARISONS.find((x) => x.id === activeId) || COMPARISONS[0];
        const aiText = mode === "simple" ? c.aiDraftSimple : c.aiDraftTech;
        const verText = mode === "simple" ? c.verifiedSimple : c.verifiedTech;

        document.getElementById("aiComparisonOut").innerHTML = `
            <div class="compare-grid">
                <div class="compare-box">
                    <h3>AI-Generated Suggestion / Draft</h3>
                    <p>${esc(aiText)}</p>
                </div>
                <div class="compare-box verified">
                    <h3>Engineer-Validated Outcome</h3>
                    <p>${esc(verText)}</p>
                </div>
            </div>
        `;
    }

    function initShopSimulation() {
        const nodes = document.querySelectorAll("[data-sstep]");
        const out = document.getElementById("shopSimOut");
        const approveBtn = document.getElementById("simShopApprove");
        let flawedPending = false;

        function setNodes(upTo, errorAt = -1) {
            nodes.forEach((n, i) => {
                n.classList.remove("is-active", "is-success", "is-error");
                if (errorAt === i) n.classList.add("is-error");
                else if (i <= upTo) n.classList.add("is-success");
            });
        }

        document.getElementById("simShopClean").addEventListener("click", () => {
            flawedPending = false;
            approveBtn.disabled = true;
            setNodes(6);
            out.innerHTML = `<span class="sim-badge success">Valid Extraction → Approved → Published</span>
                <p style="margin-top:0.45rem;"><strong>Mocked Output:</strong> <code>{ title: "Brake Pad Set", category: "Two-Wheeler Parts", price: 450, confidence: "high" }</code>. Validation passed; after shopkeeper confirmation, listing is searchable.</p>`;
        });

        document.getElementById("simShopFlawed").addEventListener("click", () => {
            flawedPending = true;
            approveBtn.disabled = false;
            setNodes(3, 3);
            out.innerHTML = `<span class="sim-badge error">Blocked at Validation Gate</span>
                <p style="margin-top:0.45rem;"><strong>Mocked Flawed AI Output:</strong> <code>{ title: "Brake item?", category: "Groceries" (wrong), price: null (missing), description: "uncertain" }</code>.<br/>Validation caught missing price, category mismatch, and low confidence—auto-publication blocked until human review.</p>`;
        });

        approveBtn.addEventListener("click", () => {
            if (!flawedPending) return;
            flawedPending = false;
            approveBtn.disabled = true;
            setNodes(6);
            out.innerHTML = `<span class="sim-badge success">Human Corrected &amp; Approved</span>
                <p style="margin-top:0.45rem;">Shopkeeper entered <code>price: 450</code> and corrected <code>category: "Two-Wheeler Parts"</code>. Validation passed and listing saved to database.</p>`;
        });

        out.textContent = "Choose a simulation above to trace how AI extraction is gated by validation and human approval.";
    }

    document.addEventListener("DOMContentLoaded", () => {
        initSegmentedControl(document.getElementById("aiModeControl"), (m) => {
            mode = m;
            renderComparison();
        });

        const tabsEl = document.getElementById("aiStageTabs");
        tabsEl.innerHTML = COMPARISONS.map(
            (c, i) => `<button type="button" role="tab" class="lab-btn-ghost ${i === 0 ? "is-active" : ""}" data-cid="${esc(c.id)}">${esc(c.label)}</button>`
        ).join("");

        tabsEl.querySelectorAll("[data-cid]").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeId = btn.dataset.cid;
                tabsEl.querySelectorAll("[data-cid]").forEach((b) => b.classList.toggle("is-active", b === btn));
                renderComparison();
            });
        });

        renderComparison();
        initShopSimulation();
    });
})();
