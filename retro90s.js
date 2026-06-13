/* Retro90s.css — optional JS for tabs & modals.
   Works for any number of tab groups / modals on the page; no per-page wiring. */

document.addEventListener('DOMContentLoaded', function () {

    /* === TABS ===
       Markup:
         <div class="retro-tabs">
           <div class="retro-tab active" data-tab="panel-1">One</div>
           <div class="retro-tab" data-tab="panel-2">Two</div>
         </div>
         <div class="retro-tab-content" id="panel-1">...</div>
         <div class="retro-tab-content" id="panel-2">...</div>

       If no data-tab attributes are present, panels are matched by index
       against the .retro-tab-content elements in document order. */
    document.querySelectorAll('.retro-tabs').forEach(function (tabBar) {
        const tabs = Array.from(tabBar.querySelectorAll('.retro-tab'));
        if (!tabs.length) return;

        const hasData = tabs.some(t => t.hasAttribute('data-tab'));
        const fallbackPanels = hasData ? [] : Array.from(document.querySelectorAll('.retro-tab-content'));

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
    function openModal(overlay) {
        overlay.hidden = false;
        const focusable = overlay.querySelector('button, [href], input, textarea, select');
        if (focusable) focusable.focus();
    }
    function closeModal(overlay) {
        overlay.hidden = true;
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
        if (e.key === 'Escape') {
            document.querySelectorAll('.retro-modal-overlay:not([hidden])').forEach(closeModal);
        }
    });
});
