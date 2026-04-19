// Avoid double-injecting shared components.
// `components.js` already handles nav/footer/sos/chat/whatsapp via `initSharedComponents()`.
document.addEventListener("DOMContentLoaded", function () {
    if (typeof initSharedComponents === "function") return;

    if (typeof renderNav === "function") {
        const nav = document.getElementById("nav-root");
        if (nav) nav.innerHTML = renderNav();
    }

    if (typeof renderFooter === "function") {
        const footer = document.getElementById("footer-root");
        if (footer) footer.innerHTML = renderFooter();
    }

    if (typeof renderSOS === "function") {
        const sos = document.getElementById("sos-root");
        if (sos) sos.innerHTML = renderSOS();
    }
});

    // 1. AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 900, once: true, offset: 70, easing: 'ease-out-cubic' });
    }

    // 2. Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.length > 1) {
                const target = document.querySelector(href);
                if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
            }
        });
    });

    // 3. Stat counters
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (counters.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const suffix = el.dataset.suffix || '+';
                let current = 0;
                const increment = Math.max(1, Math.ceil(target / 80));
                const timer = setInterval(() => {
                    current = Math.min(current + increment, target);
                    el.textContent = current + suffix;
                    if (current >= target) clearInterval(timer);
                }, 18);
                observer.unobserve(el);
            });
        }, { threshold: 0.5 });
        counters.forEach(c => observer.observe(c));
    }

    // 4. FAQ Accordion (for dynamically generated or static FAQ)
    function initFAQ() {
        document.querySelectorAll('.faq-question').forEach(btn => {
            btn.addEventListener('click', () => {
                const answer = btn.nextElementSibling;
                const isOpen = btn.getAttribute('aria-expanded') === 'true';
                document.querySelectorAll('.faq-question').forEach(b => {
                    b.setAttribute('aria-expanded', 'false');
                    const a = b.nextElementSibling;
                    if (a) { a.style.maxHeight = '0'; a.style.padding = '0 1.4rem'; }
                });
                if (!isOpen && answer) {
                    btn.setAttribute('aria-expanded', 'true');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    answer.style.padding = '0 1.4rem 1.2rem';
                }
            });
        });
    }

    // Style for FAQ answers
    document.querySelectorAll('.faq-answer').forEach(a => {
        a.style.maxHeight = '0';
        a.style.overflow = 'hidden';
        a.style.transition = 'max-height 0.4s ease, padding 0.3s';
        a.style.padding = '0 1.4rem';
        a.style.background = 'white';
        if (!a.querySelector('p')) {
            const p = document.createElement('p');
            p.className = 'text-gray-600 text-sm leading-relaxed';
            p.textContent = a.textContent.trim();
            a.innerHTML = '';
            a.appendChild(p);
        }
    });

    // Wait for dynamic FAQ to render (components.js or inline script)
    setTimeout(initFAQ, 200);

    // 5. Contact form validation
    const contactForm = document.querySelector('form[name="contact"]');
    if (contactForm) {
        const nameInput = contactForm.querySelector('input[name="name"]');
        const phoneInput = contactForm.querySelector('input[name="phone"]');
        const areaInput = contactForm.querySelector('input[name="area"]');
        const submitBtn = contactForm.querySelector('.submit-btn');

        const showError = (input, show) => {
            const err = input?.parentElement?.querySelector('.form-error');
            if (show) { input?.classList.add('error'); err?.classList.remove('hidden'); }
            else { input?.classList.remove('error'); err?.classList.add('hidden'); }
        };

        [nameInput, phoneInput, areaInput].forEach(inp => {
            inp?.addEventListener('input', () => showError(inp, false));
        });

        const validPhone = (v) => /^[6-9]\d{9}$/.test((v || '').replace(/[\s\-]/g, ''));

        contactForm.addEventListener('submit', (e) => {
            let valid = true;
            if (!nameInput?.value.trim()) { showError(nameInput, true); valid = false; }
            if (!areaInput?.value.trim()) { showError(areaInput, true); valid = false; }
            if (!validPhone(phoneInput?.value)) { showError(phoneInput, true); valid = false; }
            if (!valid) { e.preventDefault(); return; }

            // Loading state
            if (submitBtn) {
                submitBtn.querySelector('.btn-text')?.classList.add('hidden');
                submitBtn.querySelector('.btn-loading')?.classList.remove('hidden');
                submitBtn.disabled = true;
            }

            // Handle redirect to success page
            e.preventDefault();

            // Determine correct success page path
            const currentPath = window.location.pathname;
            let successUrl;
            if (currentPath.includes('/pages/')) {
                successUrl = 'success.html';
            } else {
                successUrl = 'pages/success.html';
            }

            // Submit form data to Netlify
            const formData = new FormData(contactForm);

            fetch('/', {
                method: 'POST',
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(formData).toString()
            })
            .then(function(response) {
                console.log('Form submitted successfully:', response.status);
                window.location.href = successUrl;
            })
            .catch(function(error) {
                console.error('Form submission error:', error);
                // Even if fetch fails, redirect to success page
                window.location.href = successUrl;
            });
        });
    }

