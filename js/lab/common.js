/**
 * Shared utilities for The Engineering Lab
 */
window.LabUtils = (function () {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function esc(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function initLabNav() {
        const toggle = document.getElementById("labNavToggle");
        const links = document.getElementById("labNavLinks");
        if (!toggle || !links) return;
        toggle.addEventListener("click", () => {
            const open = links.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(open));
        });
        links.querySelectorAll("a").forEach((a) => {
            a.addEventListener("click", () => {
                links.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    function initSegmentedControl(groupEl, onChange) {
        if (!groupEl) return;
        const tabs = Array.from(groupEl.querySelectorAll('[role="tab"]'));
        function select(tab) {
            tabs.forEach((t) => {
                const active = t === tab;
                t.setAttribute("aria-selected", String(active));
                const panelId = t.getAttribute("aria-controls");
                if (panelId) {
                    const panel = document.getElementById(panelId);
                    if (panel) panel.hidden = !active;
                }
            });
            if (typeof onChange === "function") onChange(tab.dataset.mode || tab.id);
        }

        tabs.forEach((tab) => {
            tab.addEventListener("click", () => select(tab));
            tab.addEventListener("keydown", (e) => {
                const idx = tabs.indexOf(tab);
                if (e.key === "ArrowRight") {
                    const next = tabs[(idx + 1) % tabs.length];
                    select(next);
                    next.focus();
                } else if (e.key === "ArrowLeft") {
                    const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
                    select(prev);
                    prev.focus();
                }
            });
        });
    }

    function initCopyButtons(root = document) {
        root.querySelectorAll(".copy-btn").forEach((btn) => {
            btn.addEventListener("click", async () => {
                const wrap = btn.closest(".code-block-wrap");
                const pre = wrap ? wrap.querySelector("pre") : null;
                if (!pre) return;
                try {
                    await navigator.clipboard.writeText(pre.textContent);
                    const prev = btn.textContent;
                    btn.textContent = "Copied";
                    setTimeout(() => {
                        btn.textContent = prev;
                    }, 1400);
                } catch {
                    btn.textContent = "Copy failed";
                }
            });
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initLabNav();
        initCopyButtons();
    });

    return { esc, initSegmentedControl, initCopyButtons, prefersReducedMotion };
})();
