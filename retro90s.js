/* Retro90s.css — optional JS for tabs & modals.
   Works for any number of tab groups / modals on the page; no per-page wiring. */

function initRetro90s() {

    /* === TABS ===
       Markup:
         <div class="retro-tabs">
           <div class="retro-tab active" data-tab="panel-1">One</div>
           <div class="retro-tab" data-tab="panel-2">Two</div>
         </div>
         <div class="retro-tab-content" id="panel-1">...</div>
         <div class="retro-tab-content" id="panel-2">...</div>

       If no data-tab attributes are present, panels are matched by index
       against the .retro-tab-content elements that follow this tab bar inside
       the same parent (up to the next .retro-tabs), so several tab groups on
       one page don't mix their panels. */
    // Panels belonging to a tab bar without data-tab: the top-level .retro-tab-content
    // elements in its parent between this bar and the next .retro-tabs bar.
    function ownPanels(tabBar) {
        const scope = tabBar.parentElement || document;
        const panels = [];
        let current = null;
        scope.querySelectorAll('.retro-tabs, .retro-tab-content').forEach(function (el) {
            // Skip anything nested inside a panel (e.g. a tab group within a tab) —
            // those belong to their own, inner group.
            const outer = el.parentElement && el.parentElement.closest('.retro-tab-content');
            if (outer && outer !== scope && scope.contains(outer)) return;
            if (el.classList.contains('retro-tabs')) current = el;
            else if (current === tabBar) panels.push(el);
        });
        return panels;
    }

    document.querySelectorAll('.retro-tabs').forEach(function (tabBar) {
        const tabs = Array.from(tabBar.querySelectorAll('.retro-tab'));
        if (!tabs.length) return;

        const hasData = tabs.some(t => t.hasAttribute('data-tab'));
        const fallbackPanels = hasData ? [] : ownPanels(tabBar);

        function panelFor(tab) {
            const target = tab.getAttribute('data-tab');
            if (target) return document.getElementById(target);
            return fallbackPanels[tabs.indexOf(tab)] || null;
        }

        tabBar.setAttribute('role', 'tablist');
        tabs.forEach(function (tab) {
            const active = tab.classList.contains('active');
            tab.setAttribute('role', 'tab');
            tab.setAttribute('tabindex', active ? '0' : '-1');
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
            const panel = panelFor(tab);
            if (panel) {
                panel.setAttribute('role', 'tabpanel');
                panel.hidden = !active;
                if (panel.id) tab.setAttribute('aria-controls', panel.id);
                if (tab.id) panel.setAttribute('aria-labelledby', tab.id);
            }
        });

        function activate(tab, focus) {
            tabs.forEach(function (t) {
                const isActive = t === tab;
                t.classList.toggle('active', isActive);
                t.setAttribute('aria-selected', isActive ? 'true' : 'false');
                t.setAttribute('tabindex', isActive ? '0' : '-1');
                const panel = panelFor(t);
                if (panel) panel.hidden = !isActive;
            });
            if (focus) tab.focus();
        }

        tabBar.addEventListener('click', function (e) {
            const tab = e.target.closest('.retro-tab');
            if (tab && tabs.includes(tab)) activate(tab, false);
        });

        tabBar.addEventListener('keydown', function (e) {
            const idx = tabs.indexOf(document.activeElement);
            if (idx === -1) return;
            let next = null;
            switch (e.key) {
                case 'ArrowRight':
                case 'ArrowDown': next = tabs[(idx + 1) % tabs.length]; break;
                case 'ArrowLeft':
                case 'ArrowUp': next = tabs[(idx - 1 + tabs.length) % tabs.length]; break;
                case 'Home': next = tabs[0]; break;
                case 'End': next = tabs[tabs.length - 1]; break;
                case 'Enter':
                case ' ': e.preventDefault(); activate(tabs[idx], true); return;
                default: return;
            }
            if (next) { e.preventDefault(); activate(next, true); }
        });
    });

    /* === MODALS ===
       Trigger:  <button data-modal-open="my-modal">Open</button>
       Markup:   <div class="retro-modal-overlay" id="my-modal" hidden> ... </div>
       Close:    the title-bar [×], any [data-modal-close], Esc, or overlay click. */
    const FOCUSABLE = 'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])';
    let lastTrigger = null;
    let inerted = [];

    // Hidden or disabled fields match FOCUSABLE but can't take focus; trapping on
    // one of them lets Tab escape the dialog or leaves it stuck on the same field.
    function focusableIn(overlay) {
        return Array.from(overlay.querySelectorAll(FOCUSABLE)).filter(function (el) {
            return !el.matches(':disabled') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
        });
    }

    // Make everything outside the dialog inert (unclickable, unfocusable, hidden
    // from assistive tech) while it is open: siblings of the overlay and of each
    // of its ancestors up to <body>. Elements that were already inert are left alone.
    function setBackgroundInert(overlay) {
        for (let node = overlay; node && node !== document.body && node.parentElement; node = node.parentElement) {
            Array.from(node.parentElement.children).forEach(function (sib) {
                if (sib === node || sib.inert || sib.tagName === 'SCRIPT') return;
                sib.inert = true;
                inerted.push(sib);
            });
        }
    }
    function clearBackgroundInert() {
        inerted.forEach(function (el) { el.inert = false; });
        inerted = [];
    }

    function openModal(overlay) {
        if (!overlay.hidden) return;
        lastTrigger = document.activeElement;
        overlay.hidden = false;
        setBackgroundInert(overlay);
        const focusable = focusableIn(overlay)[0];
        if (focusable) focusable.focus();
    }
    function closeModal(overlay) {
        if (overlay.hidden) return;
        overlay.hidden = true;
        clearBackgroundInert();
        // Return focus to whatever opened the dialog
        if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
        lastTrigger = null;
    }

    document.querySelectorAll('[data-modal-open]').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
            const overlay = document.getElementById(trigger.getAttribute('data-modal-open'));
            if (overlay) openModal(overlay);
        });
    });

    document.querySelectorAll('.retro-modal-overlay').forEach(function (overlay) {
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay || e.target.closest('[data-modal-close], .retro-modal-close')) {
                closeModal(overlay);
            }
        });
    });

    document.addEventListener('keydown', function (e) {
        const open = document.querySelector('.retro-modal-overlay:not([hidden])');
        if (!open) return;
        if (e.key === 'Escape') {
            document.querySelectorAll('.retro-modal-overlay:not([hidden])').forEach(closeModal);
        } else if (e.key === 'Tab') {
            // Keep keyboard focus inside the open dialog (aria-modal)
            const items = focusableIn(open);
            if (!items.length) return;
            const first = items[0], last = items[items.length - 1];
            if (e.shiftKey && (document.activeElement === first || !open.contains(document.activeElement))) {
                e.preventDefault(); last.focus();
            } else if (!e.shiftKey && (document.activeElement === last || !open.contains(document.activeElement))) {
                e.preventDefault(); first.focus();
            }
        }
    });
}

// Run now if the DOM is already parsed (script loaded with async/defer or
// injected late), otherwise wait for it.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRetro90s);
} else {
    initRetro90s();
}
