// ===== accessibility.js — Prashi Care WCAG Accessibility Toolbar =====

(function () {
    const STORAGE_KEY = 'prashi_a11y';

    // Default state
    let state = {
        fontSize: 'normal',   // normal | large | xlarge
        dark: false,
        dyslexia: false,
        lineHeight: false,
    };

    // Load saved preferences
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) state = { ...state, ...JSON.parse(saved) };
    } catch (e) {}

    function save() {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function applyAll() {
        const root = document.documentElement;

        // Font size
        root.classList.remove('a11y-text-normal', 'a11y-text-large', 'a11y-text-xlarge');
        root.classList.add(`a11y-text-${state.fontSize}`);

        // Dark mode
        root.classList.toggle('a11y-dark', !!state.dark);

        // Dyslexia font
        root.classList.toggle('a11y-dyslexia', state.dyslexia);

        // Line height
        root.classList.toggle('a11y-line-height', state.lineHeight);

        // Update toolbar button states
        const buttons = document.querySelectorAll('[data-a11y]');
        buttons.forEach(btn => {
            const action = btn.dataset.a11y;
            btn.classList.remove('a11y-btn-active');
            if (action === 'text-normal' && state.fontSize === 'normal') btn.classList.add('a11y-btn-active');
            if (action === 'text-large' && state.fontSize === 'large') btn.classList.add('a11y-btn-active');
            if (action === 'text-xlarge' && state.fontSize === 'xlarge') btn.classList.add('a11y-btn-active');
            if (action === 'dark' && state.dark) btn.classList.add('a11y-btn-active');
            if (action === 'dyslexia' && state.dyslexia) btn.classList.add('a11y-btn-active');
            if (action === 'line-height' && state.lineHeight) btn.classList.add('a11y-btn-active');
        });
    }

    function buildCSS() {
        if (document.getElementById('a11y-styles')) return;
        const style = document.createElement('style');
        style.id = 'a11y-styles';
        style.textContent = `
            /* ===== ACCESSIBILITY CSS ===== */
            :root { --a11y-scale: 1; }
            html.a11y-text-large { font-size: 112% !important; }
            html.a11y-text-xlarge { font-size: 128% !important; }
            html.a11y-dark body { background: #060b14 !important; color: #e5e7eb !important; }
            html.a11y-dark a { color: #93c5fd !important; }
            html.a11y-dark .glass-effect,
            html.a11y-dark nav {
                background: rgba(17, 24, 39, 0.92) !important;
                border-color: rgba(148, 163, 184, 0.22) !important;
            }
            html.a11y-dark .hero-gradient { background: linear-gradient(135deg, #0b1220 0%, #111827 100%) !important; }
            html.a11y-dark .bg-white,
            html.a11y-dark section.bg-white { background-color: #0b1220 !important; }
            html.a11y-dark .bg-gray-50,
            html.a11y-dark .bg-gray-100 { background-color: #0a1324 !important; }
            html.a11y-dark .text-gray-900 { color: #f9fafb !important; }
            html.a11y-dark .text-gray-800 { color: #f3f4f6 !important; }
            html.a11y-dark .text-gray-700 { color: #e5e7eb !important; }
            html.a11y-dark .text-gray-600,
            html.a11y-dark .text-gray-500,
            html.a11y-dark .text-gray-400 { color: #cbd5e1 !important; }
            html.a11y-dark .border-gray-100,
            html.a11y-dark .border-gray-200 { border-color: rgba(148, 163, 184, 0.22) !important; }
            html.a11y-dark .card,
            html.a11y-dark .service-card,
            html.a11y-dark .pricing-card,
            html.a11y-dark .review-card,
            html.a11y-dark .team-card,
            html.a11y-dark .testimonial-card {
                background: rgba(17, 24, 39, 0.92) !important;
                color: #e5e7eb !important;
                border-color: rgba(148, 163, 184, 0.22) !important;
            }
            html.a11y-dark #chatbot-window {
                background: rgba(17, 24, 39, 0.98) !important;
                border-color: rgba(148, 163, 184, 0.22) !important;
            }
            html.a11y-dark .chat-msg.bot .bubble { background: rgba(2, 6, 23, 0.55) !important; color: #e5e7eb !important; }
            html.a11y-dark .chat-input-row { border-top-color: rgba(148, 163, 184, 0.22) !important; }
            html.a11y-dark .chat-input-row input { background: transparent !important; color: #e5e7eb !important; }
            html.a11y-dark .faq-question,
            html.a11y-dark .faq-answer { background: rgba(17, 24, 39, 0.92) !important; color: #e5e7eb !important; }
            html.a11y-dark .faq-item { border-color: rgba(148, 163, 184, 0.22) !important; }
            html.a11y-dyslexia, html.a11y-dyslexia * {
                font-family: 'Comic Sans MS', 'Trebuchet MS', sans-serif !important;
                letter-spacing: 0.05em !important; word-spacing: 0.1em !important;
            }
            html.a11y-line-height p, html.a11y-line-height li, html.a11y-line-height span {
                line-height: 2 !important;
            }

            /* ===== TOOLBAR ===== */
            #a11y-toolbar {
                position: fixed; right: 1.5rem; bottom: 5.5rem;
                z-index: 10000;
                display: flex; flex-direction: column; align-items: flex-end;
                gap: 0.75rem;
                max-width: calc(100vw - 32px);
            }
            #a11y-toolbar.expanded #a11y-panel {
                opacity: 1; transform: translateY(0) scale(1); pointer-events: auto;
            }
            #a11y-toolbar.a11y-nav {
                position: relative;
                right: auto; bottom: auto;
                z-index: 60;
                gap: 0.5rem;
            }
            #a11y-toolbar.a11y-nav #a11y-panel {
                position: absolute;
                top: calc(100% + 10px);
                right: 0;
                transform-origin: top right;
            }
            #a11y-toggle-btn {
                min-width: 52px; min-height: 52px;
                background: linear-gradient(180deg, #1e40af, #ec4899);
                color: white; border: none; cursor: pointer;
                display: flex; align-items: center; justify-content: center;
                border-radius: 9999px; font-size: 1.1rem;
                writing-mode: horizontal-tb; letter-spacing: 0.04em;
                font-family: 'DM Sans', sans-serif; font-weight: 700;
                font-size: 0.72rem; gap: 0.4rem; padding: 0.8rem 1rem;
                flex-shrink: 0;
                box-shadow: 0 10px 30px rgba(30,64,175,0.28);
                white-space: nowrap;
            }
            /* Small recognizable circle for navbar */
            #a11y-toolbar.a11y-nav #a11y-toggle-btn {
                width: 38px; height: 38px; min-width: 38px; min-height: 38px;
                padding: 0;
                border-radius: 9999px;
                display: grid;
                place-items: center;
                box-shadow: 0 6px 18px rgba(30,64,175,0.25);
            }
            #a11y-toolbar.a11y-nav #a11y-toggle-btn span {
                display: none;
            }
            #a11y-toolbar.a11y-nav-mobile {
                position: relative;
                right: auto;
                bottom: auto;
                z-index: 60;
                gap: 0.4rem;
            }
            #a11y-toolbar.a11y-nav-mobile #a11y-panel {
                position: absolute;
                top: calc(100% + 10px);
                right: 0;
                transform-origin: top right;
                width: min(280px, calc(100vw - 24px));
                min-width: 0;
            }
            #a11y-toolbar.a11y-nav-mobile #a11y-toggle-btn {
                width: 40px;
                height: 40px;
                min-width: 40px;
                min-height: 40px;
                padding: 0;
                border-radius: 9999px;
                display: grid;
                place-items: center;
                box-shadow: 0 6px 18px rgba(30,64,175,0.25);
            }
            #a11y-toolbar.a11y-nav-mobile #a11y-toggle-btn span {
                display: none;
            }
            #a11y-mini-label { display: none !important; }
            #a11y-panel {
                background: white; border: 1px solid #e5e7eb;
                border-radius: 1rem;
                box-shadow: 0 16px 40px rgba(0,0,0,0.16);
                padding: 1rem 0.75rem; display: flex; flex-direction: column;
                gap: 0.5rem; min-width: 220px;
                opacity: 0; transform: translateY(10px) scale(0.98);
                pointer-events: none; transition: opacity 0.25s ease, transform 0.25s ease;
            }
            .a11y-section-title {
                font-size: 0.65rem; font-weight: 700; letter-spacing: 0.1em;
                text-transform: uppercase; color: #9ca3af; margin: 0.5rem 0 0.25rem;
            }
            .a11y-section-title:first-child { margin-top: 0; }
            .a11y-btn-row { display: flex; gap: 0.4rem; }
            .a11y-btn {
                flex: 1; padding: 0.45rem 0.5rem; border-radius: 0.5rem;
                border: 1.5px solid #e5e7eb; background: white;
                font-size: 0.78rem; font-weight: 600; color: #374151;
                cursor: pointer; transition: all 0.2s; text-align: center;
                font-family: 'DM Sans', sans-serif;
            }
            .a11y-btn:hover { border-color: #1e40af; color: #1e40af; background: #eff6ff; }
            .a11y-btn.a11y-btn-active { background: #1e40af; color: white; border-color: #1e40af; }
            .a11y-reset {
                margin-top: 0.5rem; padding: 0.5rem; border-radius: 0.5rem;
                border: 1.5px dashed #e5e7eb; background: transparent;
                font-size: 0.75rem; color: #9ca3af; cursor: pointer;
                transition: all 0.2s; font-family: 'DM Sans', sans-serif;
            }
            .a11y-reset:hover { border-color: #ec4899; color: #ec4899; }
            @media (max-width: 640px) {
                #a11y-toolbar {
                    right: 12px; bottom: 5.5rem; left: auto; max-width: calc(100vw - 24px);
                }
                #a11y-panel {
                    width: min(280px, calc(100vw - 24px)); min-width: 0;
                }
                #a11y-toggle-btn {
                    align-self: flex-end;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function buildToolbar() {
        if (document.getElementById('a11y-toolbar')) return;
        const toolbar = document.createElement('div');
        toolbar.id = 'a11y-toolbar';
        toolbar.setAttribute('role', 'region');
        toolbar.setAttribute('aria-label', 'Accessibility Options');
        toolbar.innerHTML = `
            <div id="a11y-panel">
                <p class="a11y-section-title">Text Size</p>
                <div class="a11y-btn-row">
                    <button class="a11y-btn" data-a11y="text-normal" aria-label="Normal text size" title="Normal">A</button>
                    <button class="a11y-btn" data-a11y="text-large" aria-label="Large text" title="Large">A+</button>
                    <button class="a11y-btn" data-a11y="text-xlarge" aria-label="Extra large text" title="X-Large">A++</button>
                </div>
                <p class="a11y-section-title">Display</p>
                <div class="a11y-btn-row">
                    <button class="a11y-btn" data-a11y="dark" aria-label="Toggle dark mode" title="Dark Mode">
                        <i class="fas fa-moon"></i> Dark
                    </button>
                </div>
                <div class="a11y-btn-row">
                    <button class="a11y-btn" data-a11y="line-height" aria-label="Toggle line spacing" title="Line Spacing">
                        <i class="fas fa-text-height"></i> Spacing
                    </button>
                </div>
                <div class="a11y-btn-row">
                    <button class="a11y-btn" data-a11y="dyslexia" aria-label="Toggle dyslexia-friendly font" title="Dyslexia Font">
                        <i class="fas fa-font"></i> Dyslexia
                    </button>
                </div>
                <button class="a11y-reset" id="a11y-reset-btn">↺ Reset All</button>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;line-height:0">
                <button id="a11y-toggle-btn" aria-label="Accessibility options" title="Accessibility" aria-expanded="false">
                    <i class="fas fa-universal-access" style="font-size:1.1rem;writing-mode:horizontal-tb"></i>
                    <span>ACCESSIBILITY</span>
                </button>
                <div id="a11y-mini-label"></div>
            </div>
        `;
        // Mount based on viewport: desktop navbar / mobile navbar / fallback body.
        const desktopMount = document.getElementById('a11y-nav-mount');
        const mobileMount = document.getElementById('a11y-mobile-mount');
        if (window.matchMedia('(max-width: 1023px)').matches && mobileMount) {
            mobileMount.appendChild(toolbar);
            toolbar.classList.add('a11y-nav-mobile');
        } else if (desktopMount) {
            desktopMount.appendChild(toolbar);
            toolbar.classList.add('a11y-nav');
        } else {
            document.body.appendChild(toolbar);
        }

        // Toggle panel
        const toggleBtn = document.getElementById('a11y-toggle-btn');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                const expanded = toolbar.classList.toggle('expanded');
                toggleBtn.setAttribute('aria-expanded', expanded);
            });
        }
        // Close panel when clicking outside (navbar mode only).
        document.addEventListener('click', (e) => {
            if (!toolbar.classList.contains('a11y-nav') && !toolbar.classList.contains('a11y-nav-mobile')) return;
            if (toolbar.contains(e.target)) return;
            toolbar.classList.remove('expanded');
            toggleBtn?.setAttribute('aria-expanded', 'false');
        });
        // Button actions
        toolbar.querySelectorAll('[data-a11y]').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.a11y;
                if (action === 'text-normal') state.fontSize = 'normal';
                else if (action === 'text-large') state.fontSize = 'large';
                else if (action === 'text-xlarge') state.fontSize = 'xlarge';
                else if (action === 'dark') state.dark = !state.dark;
                else if (action === 'dyslexia') state.dyslexia = !state.dyslexia;
                else if (action === 'line-height') state.lineHeight = !state.lineHeight;
                save(); applyAll();
            });
        });

        // Reset
        document.getElementById('a11y-reset-btn').addEventListener('click', () => {
            state = { fontSize: 'normal', dark: false, dyslexia: false, lineHeight: false };
            save(); applyAll();
        });
    }

    // Init on DOM ready
    function init() {
        buildCSS();
        buildToolbar();
        applyAll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
