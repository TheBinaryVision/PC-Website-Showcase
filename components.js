// ============================================================
//  components.js — Prashi Care  |  COMPLETE FIXED VERSION
// ============================================================

function renderSOS() {
    var emergencyLink = getPageHref('emergency.html');
    return `
    <div class="sos-banner" role="alert" aria-live="assertive">
        🚨 <strong>EMERGENCY?</strong> Call:
        <a href="tel:+917387124518">+91 73871 24518</a>
        &nbsp;|&nbsp;
        <a href="https://wa.me/917387124518" target="_blank" rel="noopener">WhatsApp</a>
        &nbsp;|&nbsp; <strong>24/7</strong>
        &nbsp;|&nbsp;
        <a href="` + emergencyLink + `">Emergency Guide →</a>
    </div>`;
}

function isPagesContext() {
    return window.location.pathname.indexOf('/pages/') !== -1;
}

function getPageHref(page) {
    return isPagesContext() ? page : 'pages/' + page;
}

function getHomeHref() {
    return isPagesContext() ? '../index.html' : 'index.html';
}

function getAssetHref(asset) {
    return isPagesContext() ? '../asset/' + asset : 'asset/' + asset;
}

function renderNav(activePage) {
    activePage = activePage || '';
    var homeHref = getHomeHref();
    var contactHref = homeHref + '#contact';
    var desktopLinks = [
        { href:homeHref, label:'Home', id:'home' },
        { href:getPageHref('services.html'), label:'Services', id:'services' },
        { href:getPageHref('pricing.html'), label:'Pricing', id:'pricing' },
        { href:getPageHref('team.html'), label:'Our Team', id:'team' },
        { href:getPageHref('blog.html'), label:'Blog', id:'blog' },
        { href:getPageHref('gallery.html'), label:'Gallery', id:'gallery' },
    ];
    var allLinks = desktopLinks.concat([
        { href:getPageHref('admin-reviews.html'), label:'Admin Panel', id:'admin-reviews' },
        { href:getPageHref('telehealth.html'), label:'Telehealth', id:'telehealth' },
        { href:getPageHref('careers.html'), label:'Careers', id:'careers' },
        { href:getPageHref('insurance.html'), label:'Insurance', id:'insurance' },
        { href:getPageHref('patient-form.html'), label:'Patient Form', id:'patient-form' },
        { href:getPageHref('emergency.html'), label:'Emergency Protocols', id:'emergency' },
    ]);
    var dHTML = desktopLinks.map(function(l){
        return '<a href="'+l.href+'" class="nav-link'+(activePage===l.id?' active':'')+'" aria-current="'+(activePage===l.id?'page':'false')+'">'+l.label+'</a>';
    }).join('');
    var mHTML = allLinks.map(function(l){
        return '<a href="'+l.href+'" class="mobile-nav-link'+(activePage===l.id?' font-bold':'')+'">'+(l.id==='emergency'?'🚨 ':'')+l.label+'</a>';
    }).join('');

    return '<nav id="navbar" class="fixed w-full z-50 glass-effect border-b border-gray-100 transition-all duration-300">'
        + '<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">'
        + '<div class="flex justify-between items-center py-3 min-h-[64px]">'
        + '<a href="'+homeHref+'" class="flex items-center space-x-2 flex-shrink-0">'
        + '<img src="'+getAssetHref('logo.png')+'" alt="Prashi Care" class="h-10 w-auto object-contain" onerror="this.style.display=\'none\'">'
        + '<span class="text-xl font-serif font-bold text-gradient">Prashi Care</span>'
        + '</a>'
        + '<div class="hidden lg:flex items-center space-x-5">'
        + dHTML
        + '<div class="relative" id="more-wrap">'
        + '<button id="more-btn" type="button" class="nav-link flex items-center gap-1 focus:outline-none" aria-haspopup="true" aria-expanded="false">More <i class="fas fa-chevron-down text-xs ml-1" id="more-chev"></i></button>'
        + '<div id="more-menu" class="hidden absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">'
        + '<a href="'+getPageHref('admin-reviews.html')+'" class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"><i class="fas fa-user-shield w-4 text-blue-700"></i> Admin Panel</a>'
        + '<a href="'+getPageHref('telehealth.html')+'" class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"><i class="fas fa-video w-4 text-blue-700"></i> Telehealth</a>'
        + '<a href="'+getPageHref('careers.html')+'" class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"><i class="fas fa-user-plus w-4 text-pink-500"></i> Careers</a>'
        + '<a href="'+getPageHref('insurance.html')+'" class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"><i class="fas fa-shield-halved w-4 text-green-600"></i> Insurance & Billing</a>'
        + '<a href="'+getPageHref('patient-form.html')+'" class="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700"><i class="fas fa-file-medical w-4 text-purple-600"></i> Patient Form</a>'
        + '<hr class="my-1 border-gray-100">'
        + '<a href="'+getPageHref('emergency.html')+'" class="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-red-600 hover:bg-red-50"><i class="fas fa-triangle-exclamation w-4"></i> Emergency Protocols</a>'
        + '</div></div>'
        + '<a href="'+contactHref+'" class="btn-primary text-sm ml-2">Free Consultation</a>'
        + '<div id="a11y-nav-mount" class="relative ml-2 flex items-center"></div>'
        + '</div>'
        + '<div class="lg:hidden flex items-center gap-2">'
        + '<div id="a11y-mobile-mount" class="flex items-center"></div>'
        + '<button id="mobile-menu-btn" aria-label="Open menu" aria-expanded="false" class="text-gray-600 hover:text-blue-700 focus:outline-none p-2 rounded-md border border-transparent"><i class="fas fa-bars text-xl" id="hamburger-icon"></i></button>'
        + '</div></div></div>'
        + '<div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-xl" style="max-height:80vh;overflow-y:auto">'
        + '<div class="px-4 pt-3 pb-5 space-y-1">' + mHTML
        + '<hr class="border-gray-100 my-2">'
        + '<a href="'+contactHref+'" class="block px-4 py-3 rounded-xl text-center font-bold text-white bg-gradient-to-r from-blue-700 to-pink-500 mt-1"><i class="fas fa-calendar-check mr-2"></i>Book Free Consultation</a>'
        + '<a href="tel:+917387124518" class="block px-4 py-2.5 rounded-xl text-center font-bold text-green-700 border border-green-200 bg-green-50 text-sm"><i class="fas fa-phone mr-2"></i>+91 73871 24518</a>'
        + '</div></div></nav>';
}

function renderFooter() {
    var servicesHref = getPageHref('services.html');
    var teamHref = getPageHref('team.html');
    var careersHref = getPageHref('careers.html');
    var pricingHref = getPageHref('pricing.html');
    var insuranceHref = getPageHref('insurance.html');
    var blogHref = getPageHref('blog.html');
    var galleryHref = getPageHref('gallery.html');
    var emergencyHref = getPageHref('emergency.html');
    var patientFormHref = getPageHref('patient-form.html');
    var privacyHref = getPageHref('privacy.html');
    return `
    <footer class="bg-gray-950 text-gray-400 pt-16 pb-8">
        <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-10 text-sm mb-12">
            <div class="md:col-span-1">
                <span class="font-serif text-2xl font-bold text-white block mb-3">Prashi Care</span>
                <p class="text-gray-500 leading-relaxed mb-5">Critical Care at Home, delivered with love and clinical precision across Mumbai & Palghar, Thane.</p>
                <div class="flex space-x-3">
                    <a href="#" aria-label="Facebook" class="social-icon"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" aria-label="Instagram" class="social-icon"><i class="fab fa-instagram"></i></a>
                    <a href="https://wa.me/917387124518" aria-label="WhatsApp" class="social-icon"><i class="fab fa-whatsapp"></i></a>
                </div>
            </div>
            <div>
                <h4 class="text-white font-bold mb-4 tracking-wide uppercase text-xs">Services</h4>
                <ul class="space-y-2">
                    <li><a href="${servicesHref}" class="footer-link">ICU at Home</a></li>
                    <li><a href="${servicesHref}" class="footer-link">Critical Care Nursing</a></li>
                    <li><a href="${servicesHref}" class="footer-link">Elderly Care</a></li>
                    <li><a href="${servicesHref}" class="footer-link">Equipment Rental</a></li>
                    <li><a href="${servicesHref}" class="footer-link">Post-Op Care</a></li>
                    <li><a href="${getPageHref('telehealth.html')}" class="footer-link">Telehealth</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-white font-bold mb-4 tracking-wide uppercase text-xs">Company</h4>
                <ul class="space-y-2">
                    <li><a href="${teamHref}" class="footer-link">Our Team</a></li>
                    <li><a href="${careersHref}" class="footer-link">Careers</a></li>
                    <li><a href="${pricingHref}" class="footer-link">Pricing</a></li>
                    <li><a href="${insuranceHref}" class="footer-link">Insurance & Billing</a></li>
                    <li><a href="${blogHref}" class="footer-link">Health Blog</a></li>
                    <li><a href="${galleryHref}" class="footer-link">Gallery</a></li>
                    <li><a href="${getPageHref('feedback.html')}" class="footer-link">Feedback Form</a></li>
                    <li><a href="${emergencyHref}" class="footer-link" style="color:#f87171">🚨 Emergency Guide</a></li>
                    <li><a href="${patientFormHref}" class="footer-link">Patient Intake Form</a></li>
                    <li><a href="${privacyHref}" class="footer-link">Privacy Policy</a></li>
                </ul>
            </div>
            <div>
                <h4 class="text-white font-bold mb-4 tracking-wide uppercase text-xs">Contact</h4>
                <ul class="space-y-3">
                    <li class="flex items-start gap-2"><i class="fas fa-phone mt-0.5 text-pink-500 w-4 flex-shrink-0"></i><a href="tel:+917387124518" class="hover:text-white transition">+91 73871 24518</a></li>
                    <li class="flex items-start gap-2"><i class="fas fa-envelope mt-0.5 text-pink-500 w-4 flex-shrink-0"></i><a href="mailto:prashicare@gmail.com" class="hover:text-white transition break-all">prashicare@gmail.com</a></li>
                    <li class="flex items-start gap-2"><i class="fab fa-whatsapp mt-0.5 text-green-400 w-4 flex-shrink-0"></i><a href="https://wa.me/917387124518" class="hover:text-white transition">WhatsApp Us</a></li>
                    <li class="flex items-start gap-2"><i class="fas fa-location-dot mt-0.5 text-pink-500 w-4 flex-shrink-0"></i><span>Mumbai, Navi-Mumbai, Thane, Palghar<br>Maharashtra, India</span></li>
                </ul>
            </div>
        </div>
        <div class="max-w-7xl mx-auto px-4 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
            <p>&copy; 2026 Prashi Care. All rights reserved. Proprietor: Pratibha Dubey.</p>
            <div class="flex gap-4 flex-wrap justify-center">
                <a href="${privacyHref}" class="hover:text-white transition">Privacy Policy</a>
                <a href="${patientFormHref}" class="hover:text-white transition">Patient Form</a>
                <a href="${getPageHref('feedback.html')}" class="hover:text-white transition">Feedback Form</a>
                <button id="open-feedback-btn" style="background:transparent;border:none;cursor:pointer;color:inherit;font-family:inherit;font-size:inherit;" class="hover:text-white transition">⭐ Leave Feedback</button>
            </div>
        </div>
    </footer>`;
}

function renderWhatsApp() {
    return `<a href="https://wa.me/917387124518" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" class="whatsapp-fab"><i class="fab fa-whatsapp text-2xl"></i></a>`;
}

function renderChatbot() {
    return `
    <div id="chatbot-window" role="dialog" aria-modal="true" aria-label="Prashi Care Chat">
        <div class="chat-header">
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0"><i class="fas fa-robot text-white"></i></div>
                <div><p class="font-bold text-sm">Prashi Care Assistant</p><p class="text-xs text-white/70 flex items-center gap-1"><span class="live-dot"></span> Online</p></div>
                <button id="chatbot-close" class="ml-auto text-white/70 hover:text-white text-xl leading-none" aria-label="Close">&times;</button>
            </div>
        </div>
        <div class="chat-messages" id="chat-messages" aria-live="polite"></div>
        <div class="chat-options" id="chat-options"></div>
        <div class="chat-input-row">
            <input type="text" id="chat-input" placeholder="Type a message..." autocomplete="off" aria-label="Chat input">
            <button id="chat-send" aria-label="Send"><i class="fas fa-paper-plane"></i></button>
        </div>
    </div>
    <button id="chatbot-btn" aria-label="Open chat" aria-expanded="false">
        <i class="fas fa-comment-medical text-xl" id="chatbot-icon"></i>
    </button>`;
}

function renderFeedbackWidget() {
    return `
    <style>
        @keyframes fbIn{from{opacity:0;transform:scale(.93) translateY(16px)}to{opacity:1;transform:scale(1) translateY(0)}}
        #feedback-modal{display:none;position:fixed;inset:0;z-index:10001;background:rgba(0,0,0,.6);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:1rem}
        #feedback-modal.fb-open{display:flex}
        .fb-inner{background:white;border-radius:1.5rem;width:100%;max-width:480px;box-shadow:0 25px 60px rgba(0,0,0,.25);overflow:hidden;animation:fbIn .35s ease}
        .fb-star{cursor:pointer;color:#d1d5db;transition:color .15s,transform .15s;user-select:none;font-size:2rem}
        .fb-star.lit{color:#f59e0b}
        .fb-field{width:100%;padding:.65rem .9rem;border:1.5px solid #e5e7eb;border-radius:.625rem;font-size:.88rem;font-family:inherit;outline:none;box-sizing:border-box;transition:border-color .2s}
        .fb-field, .fb-field option{color:#111827;background:#ffffff}
        .fb-field:focus{border-color:#1e40af;box-shadow:0 0 0 3px rgba(30,64,175,.1)}
        .fb-label{font-size:.72rem;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:.06em;display:block;margin-bottom:.4rem}
        .fb-err{font-size:.72rem;color:#ef4444;margin-top:.25rem;display:none}
        .fb-submit{width:100%;padding:.85rem;border-radius:.75rem;background:linear-gradient(to right,#1e40af,#ec4899);color:white;font-weight:700;font-size:.95rem;border:none;cursor:pointer;font-family:inherit;transition:opacity .2s}
        .fb-submit:hover{opacity:.9}
        .fb-submit:disabled{opacity:.6;cursor:not-allowed}
    </style>
    <div id="feedback-modal" role="dialog" aria-modal="true" aria-label="Leave Feedback">
        <div class="fb-inner">
            <div style="background:linear-gradient(to right,#1e40af,#ec4899);padding:1.25rem 1.5rem;color:white;display:flex;align-items:center;justify-content:space-between">
                <div><p style="font-family:'DM Serif Display',serif;font-size:1.2rem;font-weight:700">Share Your Experience</p><p style="font-size:.75rem;opacity:.8;margin-top:2px">Helps families make better decisions</p></div>
                <button id="feedback-close" style="background:rgba(255,255,255,.15);border:none;color:white;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:1.1rem;display:flex;align-items:center;justify-content:center" aria-label="Close">&times;</button>
            </div>
            <div id="fb-form-wrap" style="padding:1.5rem">
                <form id="feedback-form" novalidate>
                    <div style="margin-bottom:1.1rem">
                        <label class="fb-label">Rating *</label>
                        <div id="star-row" style="display:flex;gap:.4rem" role="group" aria-label="Star rating">
                            <span class="fb-star" data-val="1" role="radio" aria-label="1 star" tabindex="0">★</span>
                            <span class="fb-star" data-val="2" role="radio" aria-label="2 stars" tabindex="0">★</span>
                            <span class="fb-star" data-val="3" role="radio" aria-label="3 stars" tabindex="0">★</span>
                            <span class="fb-star" data-val="4" role="radio" aria-label="4 stars" tabindex="0">★</span>
                            <span class="fb-star" data-val="5" role="radio" aria-label="5 stars" tabindex="0">★</span>
                        </div>
                        <input type="hidden" id="fb-rating" value="0">
                        <p class="fb-err" id="fb-rating-err">Please select a rating.</p>
                    </div>
                    <div style="margin-bottom:1rem"><label class="fb-label">Your Name *</label><input id="fb-name" type="text" class="fb-field" placeholder="e.g. Anjali Rajput" required><p class="fb-err" id="fb-name-err">Please enter your name.</p></div>
                    <div style="margin-bottom:1rem"><label class="fb-label">Email *</label><input id="fb-email" type="email" class="fb-field" placeholder="e.g. anjali@email.com" required><p class="fb-err" id="fb-email-err">Please enter a valid email.</p></div>
                    <div style="margin-bottom:1rem">
                        <label class="fb-label">Service Used</label>
                        <select id="fb-service" class="fb-field">
                            <option value="">Select (optional)</option>
                            <option>ICU at Home</option><option>Critical Care Nursing</option><option>Elderly Care</option>
                            <option>Equipment Rental</option><option>Post-Op Care</option><option>IV Therapy</option>
                            <option>Telehealth</option><option>Other</option>
                        </select>
                    </div>
                    <div style="margin-bottom:1.1rem"><label class="fb-label">Your Review *</label><textarea id="fb-text" rows="3" class="fb-field" style="resize:vertical" placeholder="Tell us about your experience..." required></textarea><p class="fb-err" id="fb-text-err">Please write at least 10 characters.</p></div>
                    <div style="display:flex;align-items:flex-start;gap:.6rem;margin-bottom:1rem">
                        <input type="checkbox" id="fb-consent" style="margin-top:3px;width:16px;height:16px;flex-shrink:0;cursor:pointer">
                        <label for="fb-consent" style="font-size:.75rem;color:#6b7280;line-height:1.5;cursor:pointer">I consent to Prashi Care publishing my name and review after admin verification.</label>
                    </div>
                    <p class="fb-err" id="fb-consent-err">Please check the consent box.</p>
                    <button type="submit" id="fb-submit" class="fb-submit" style="margin-top:.75rem">Submit Feedback</button>
                </form>
            </div>
            <div id="fb-success" style="display:none;padding:2.5rem 1.5rem;text-align:center">
                <div style="width:60px;height:60px;background:linear-gradient(135deg,#1e40af,#ec4899);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem"><i class="fas fa-check" style="color:white;font-size:1.4rem"></i></div>
                <p style="font-family:'DM Serif Display',serif;font-size:1.3rem;font-weight:700;color:#1f2937;margin-bottom:.5rem">Thank You!</p>
                <p style="font-size:.85rem;color:#6b7280;line-height:1.6">Your feedback is under review. It will appear on the website once approved by our admin — usually within 24 hours.</p>
                <button id="fb-done" style="margin-top:1.25rem;padding:.55rem 1.75rem;border-radius:9999px;background:#f3f4f6;border:none;font-weight:600;color:#374151;cursor:pointer;font-family:inherit">Close</button>
            </div>
        </div>
    </div>`;
}

// ── FEEDBACK DATA (localStorage) ──────────────────────────────
var FB_KEY = 'prashi_feedback_v2';
function getFeedbacks(){ try{ return JSON.parse(localStorage.getItem(FB_KEY)||'[]'); }catch(e){ return []; } }
function saveFeedbacks(arr){ try{ localStorage.setItem(FB_KEY, JSON.stringify(arr)); }catch(e){} }
function getApproved(){ return getFeedbacks().filter(function(f){ return f.status==='approved'; }); }
function escHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function sendFeedbackToNetlify(payload) {
    return fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(payload).toString()
    }).catch(function () {
        return null;
    });
}
var fbFireReady = null;
function getFeedbackFirestoreDeps() {
    if (!fbFireReady) {
        fbFireReady = Promise.all([
            import('./firebase-config.js'),
            import('https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js')
        ]).then(function (mods) {
            return {
                db: mods[0].db,
                collection: mods[1].collection,
                addDoc: mods[1].addDoc,
                serverTimestamp: mods[1].serverTimestamp
            };
        });
    }
    return fbFireReady;
}

function openFeedback(){
    var m=document.getElementById('feedback-modal');
    if(m){ m.classList.add('fb-open'); document.body.style.overflow='hidden'; }
}
function closeFeedback(){
    var m=document.getElementById('feedback-modal');
    if(m){ m.classList.remove('fb-open'); document.body.style.overflow=''; }
    // reset form
    var wrap=document.getElementById('fb-form-wrap');
    var suc=document.getElementById('fb-success');
    var form=document.getElementById('feedback-form');
    if(wrap) wrap.style.display='block';
    if(suc) suc.style.display='none';
    if(form) form.reset();
    document.querySelectorAll('.fb-star').forEach(function(s){ s.classList.remove('lit'); });
    var ri=document.getElementById('fb-rating'); if(ri) ri.value='0';
    document.querySelectorAll('.fb-err').forEach(function(e){ e.style.display='none'; });
}

function initFeedbackWidget(){
    document.getElementById('feedback-close')?.addEventListener('click', closeFeedback);
    document.getElementById('fb-done')?.addEventListener('click', closeFeedback);
    document.getElementById('feedback-modal')?.addEventListener('click', function(e){ if(e.target===this) closeFeedback(); });

    // Stars
    var stars=document.querySelectorAll('.fb-star');
    var ri=document.getElementById('fb-rating');
    var sel=0;
    stars.forEach(function(star){
        star.addEventListener('mouseenter', function(){
            var v=parseInt(this.dataset.val);
            stars.forEach(function(s,i){ s.style.color=i<v?'#f59e0b':'#d1d5db'; s.style.transform=i<v?'scale(1.2)':'scale(1)'; });
        });
        star.addEventListener('mouseleave', function(){
            stars.forEach(function(s,i){ s.style.color=i<sel?'#f59e0b':'#d1d5db'; s.style.transform='scale(1)'; });
        });
        star.addEventListener('click', function(){
            sel=parseInt(this.dataset.val);
            if(ri) ri.value=sel;
            stars.forEach(function(s,i){ s.style.color=i<sel?'#f59e0b':'#d1d5db'; });
            document.getElementById('fb-rating-err').style.display='none';
        });
        star.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); this.click(); } });
    });

    // Form submit
    document.getElementById('feedback-form')?.addEventListener('submit', async function(e){
        e.preventDefault();
        var name=document.getElementById('fb-name')?.value.trim();
        var email=document.getElementById('fb-email')?.value.trim();
        var text=document.getElementById('fb-text')?.value.trim();
        var rating=parseInt(document.getElementById('fb-rating')?.value||'0');
        var service=document.getElementById('fb-service')?.value||'';
        var consent=document.getElementById('fb-consent')?.checked;
        var emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email||'');
        var ok=true;
        var show=function(id,v){ var el=document.getElementById(id); if(el) el.style.display=v?'block':'none'; };
        if(!rating){ show('fb-rating-err',true); ok=false; } else show('fb-rating-err',false);
        if(!name){ show('fb-name-err',true); ok=false; } else show('fb-name-err',false);
        if(!emailOk){ show('fb-email-err',true); ok=false; } else show('fb-email-err',false);
        if(!text||text.length<10){ show('fb-text-err',true); ok=false; } else show('fb-text-err',false);
        if(!consent){ show('fb-consent-err',true); ok=false; } else show('fb-consent-err',false);
        if(!ok) return;
        var btn=document.getElementById('fb-submit');
        if(btn){ btn.disabled=true; btn.textContent='Submitting...'; }
        var createdOn = new Date().toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
        try {
            var deps = await getFeedbackFirestoreDeps();
            await deps.addDoc(deps.collection(deps.db, 'feedbacks'), {
                name: name,
                email: email,
                rating: rating,
                service: service || '',
                review: text,
                status: 'pending',
                createdAt: deps.serverTimestamp()
            });

            var list=getFeedbacks();
            list.push({ id:Date.now(), name:name, email:email, rating:rating, service:service, text:text, date:createdOn, status:'pending' });
            saveFeedbacks(list);

            await sendFeedbackToNetlify({
                'form-name': 'feedback-approval',
                name: name,
                email: email,
                rating: String(rating),
                service: service || '',
                review: text,
                date: createdOn,
                status: 'pending',
                source: 'feedback-popup'
            });

            setTimeout(function(){
                document.getElementById('fb-form-wrap').style.display='none';
                document.getElementById('fb-success').style.display='block';
            }, 600);
        } catch (err) {
            console.error('Popup feedback submit failed:', err);
            alert('Submission failed. Please try again.');
            if(btn){ btn.disabled=false; btn.textContent='Submit Feedback'; }
            return;
        }
    });
}

function injectFeedbackCTA() {
    if (window.location.pathname.indexOf('feedback.html') !== -1) return;

    var existing = document.getElementById('feedback-page-cta');
    if (existing) return;

    var footerRoot = document.getElementById('footer-root');
    if (!footerRoot || !footerRoot.parentNode) return;

    var cta = document.createElement('section');
    cta.id = 'feedback-page-cta';
    cta.className = 'py-14 bg-white border-t border-gray-100';
    cta.innerHTML =
        '<div class="max-w-5xl mx-auto px-4 text-center">'
        + '<p class="section-label text-pink-500">Share Your Experience</p>'
        + '<h3 class="font-serif text-2xl md:text-3xl font-bold text-gray-900 mt-2">Your Feedback Helps Other Families</h3>'
        + '<p class="text-gray-500 mt-3 max-w-2xl mx-auto">Submit your review in under a minute. It goes to admin review first and is published only after approval.</p>'
        + '<div class="mt-6 flex flex-wrap items-center justify-center gap-3">'
        + '<a href="' + getPageHref('feedback.html') + '" class="btn-primary text-base px-7 py-3"><i class="fas fa-star mr-2"></i>Leave Feedback</a>'
        + '<button type="button" id="open-feedback-cta-btn" class="btn-outline text-base px-7 py-3"><i class="fas fa-pen mr-2"></i>Quick Feedback Popup</button>'
        + '</div>'
        + '</div>';

    footerRoot.parentNode.insertBefore(cta, footerRoot);
}

function renderApprovedReviews(){
    var grid = document.getElementById('reviews-grid');
    if(!grid) return;

    var fallbackMarkup = grid.innerHTML;
    var approved = getApproved();
    var latest = approved.slice(-6).reverse();

    if (!latest.length) {
        grid.innerHTML = fallbackMarkup;
        return;
    }

    grid.innerHTML = '';

    latest.forEach(function(f){
        var stars = '★'.repeat(f.rating) + '☆'.repeat(5 - f.rating);
        var card = document.createElement('div');
        var initial = f && f.name ? f.name.charAt(0).toUpperCase() : 'P';

        card.className = 'review-card';
        card.setAttribute('data-aos', 'fade-up');
        card.innerHTML =
            '<div class="flex items-center gap-3 mb-3">'
            + '<div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#1e40af,#ec4899);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;font-size:1rem;flex-shrink:0">'
            + escHtml(initial) + '</div>'
            + '<div><p class="font-bold text-gray-900 text-sm">'
            + escHtml(f.name) + '</p>'
            + '<p class="text-xs text-gray-400">'
            + escHtml(f.date) + (f.service ? ' · ' + escHtml(f.service) : '') + '</p></div>'
            + '<span style="margin-left:auto;background:#dcfce7;color:#166534;font-size:.65rem;font-weight:700;padding:.15rem .6rem;border-radius:9999px;text-transform:uppercase;letter-spacing:.06em">Verified</span>'
            + '</div>'
            + '<div style="color:#f59e0b;font-size:1rem;letter-spacing:2px;margin-bottom:.5rem">'
            + stars + '</div>'
            + '<p class="text-gray-600 text-sm italic leading-relaxed">"'
            + escHtml(f.text) + '"</p>';

        grid.appendChild(card);
    });
}
// ── CHATBOT ────────────────────────────────────────────────────
var chatFlows = {
    start:{ msg:"👋 Hi! I'm the Prashi Care assistant. How can I help you today?", options:["ICU at Home","Book a Nurse","Equipment Rental","Pricing","Telehealth","Emergency Help","Leave Feedback"] },
    "ICU at Home":{ msg:"We set up full ICU at home — ventilators, monitors, infusion pumps & a dedicated nurse.", options:["Book Now","Know the Cost","Talk to a Human"] },
    "Book a Nurse":{ msg:"ICU nurses for 8hr, 12hr, or 24hr shifts. Same-day in most Mumbai areas.", options:["Book 24hr Nurse","Book 12hr Nurse","Know the Cost","Talk to a Human"] },
    "Equipment Rental":{ msg:"Oxygen concentrators, hospital beds, suction machines — sanitized & delivered.", options:["Know the Cost","Go to Booking Form","Talk to a Human"] },
    "Pricing":{ msg:"Nursing from ₹800/visit. ICU from ₹3,500/day. No hidden charges.", options:["See Pricing Page","Talk to a Human"] },
    "Telehealth":{ msg:"Book a virtual nursing consultation via video or phone — from anywhere!", options:["Book Telehealth","Know Telehealth Cost","Talk to a Human"] },
    "Emergency Help":{ msg:"🚨 Call +91 73871 24518 immediately or see our Emergency Protocols page.", options:["Call Now","Emergency Page","WhatsApp Now"] },
    "Leave Feedback":{ msg:"Opening the feedback form for you...", redirect:"feedback" },
    "Book Now":{ msg:"Fill the form or call us. We're ready within hours.", options:["Go to Booking Form","Call Now"] },
    "Know the Cost":{ msg:"Costs vary by service. See our transparent pricing page for full details.", options:["See Pricing Page","Talk to a Human"] },
    "See Pricing Page":{ msg:"Opening pricing...", redirect:"../pages/pricing.html" },
    "Book Telehealth":{ msg:"Opening telehealth booking...", redirect:"../pages/telehealth.html#book-telehealth" },
    "Know Telehealth Cost":{ msg:"Starts from ₹200 for a medication review. ₹500 for a 30-min care plan consult.", options:["Book Telehealth","Talk to a Human"] },
    "Talk to a Human":{ msg:"Our coordinators are available 24/7. Call or WhatsApp us now.", options:["Call Now","WhatsApp Now"] },
    "Emergency Page":{ msg:"Opening emergency protocols...", redirect:"../pages/emergency.html" },
    "Go to Booking Form":{ msg:"Taking you to the form...", redirect:"../index.html#contact" },
    "Call Now":{ msg:"Connecting...", redirect:"tel:+917387124518" },
    "WhatsApp Now":{ msg:"Opening WhatsApp...", redirect:"https://wa.me/917387124518" },
    "Book 24hr Nurse":{ msg:"Fill our form or call to confirm a 24hr nurse.", options:["Go to Booking Form","Call Now"] },
    "Book 12hr Nurse":{ msg:"Fill our form or call to confirm a 12hr nurse.", options:["Go to Booking Form","Call Now"] },
};

function initChatbot(){
    var chatBtn=document.getElementById('chatbot-btn');
    var chatWin=document.getElementById('chatbot-window');
    if (!chatWin) return;
    var closeBtn=document.getElementById('chatbot-close');
    var msgEl=document.getElementById('chat-messages');
    var optEl=document.getElementById('chat-options');
    var inputEl=document.getElementById('chat-input');
    var sendBtn=document.getElementById('chat-send');
    if(!chatBtn) return;
    var opened=false;

    chatBtn.addEventListener('click',function(){
        var isOpen=chatWin.classList.toggle('open');
        var icon=document.getElementById('chatbot-icon');
        chatBtn.setAttribute('aria-expanded',String(isOpen));
        if(icon) icon.className=isOpen?'fas fa-times text-xl':'fas fa-comment-medical text-xl';
        if(isOpen&&!opened){ opened=true; showFlow('start'); }
    });
    closeBtn?.addEventListener('click',function(){
        chatWin.classList.remove('open');
        chatBtn.setAttribute('aria-expanded','false');
        var icon=document.getElementById('chatbot-icon');
        if(icon) icon.className='fas fa-comment-medical text-xl';
    });

    function addMsg(text,type){
        var div=document.createElement('div');
        div.className='chat-msg '+(type||'bot');
        div.innerHTML='<div class="bubble">'+text+'</div>';
        msgEl.appendChild(div);
        msgEl.scrollTop=msgEl.scrollHeight;
    }
    function showFlow(key){
        var flow=chatFlows[key];
        if(!flow){ showFlow('start'); return; }
        if(flow.redirect){
            addMsg(flow.msg,'bot');
            if(flow.redirect==='feedback'){
                setTimeout(function(){ chatWin.classList.remove('open'); openFeedback(); },600);
            } else {
                setTimeout(function(){ window.location.href=flow.redirect; },900);
            }
            return;
        }
        setTimeout(function(){
            addMsg(flow.msg,'bot');
            optEl.innerHTML='';
            (flow.options||[]).forEach(function(opt){
                var b=document.createElement('button');
                b.className='chat-option-btn';
                b.textContent=opt;
                b.addEventListener('click',function(){ addMsg(opt,'user'); optEl.innerHTML=''; showFlow(opt); });
                optEl.appendChild(b);
            });
        },350);
    }
    function handleSend(){
        var val=inputEl?.value.trim();
        if(!val) return;
        addMsg(val,'user');
        if(inputEl) inputEl.value='';
        optEl.innerHTML='';
        var lower=val.toLowerCase();
        var matched=Object.keys(chatFlows).find(function(k){ return lower.includes(k.toLowerCase()); });
        showFlow(matched||'start');
    }
    sendBtn?.addEventListener('click',handleSend);
    inputEl?.addEventListener('keydown',function(e){ if(e.key==='Enter') handleSend(); });
}

// ── NAV INIT ─────────────────────────────────────────────────
function initNav() {
    var btn  = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var icon = document.getElementById('hamburger-icon');
    
    if (btn && menu) {
        btn.addEventListener('click', function() {
            var isHidden = menu.classList.toggle('hidden'); // true = now hidden, false = now visible
            var isOpen = !isHidden; // Flip the logic
            
            // Update icon
            if (icon) {
                icon.className = isOpen ? 'fas fa-times text-xl' : 'fas fa-bars text-xl';
            }
            
            // Update aria
            btn.setAttribute('aria-expanded', String(isOpen));
        });
        
        // Close menu when clicking a link
        menu.querySelectorAll('a').forEach(function(a) {
            a.addEventListener('click', function() {
                menu.classList.add('hidden');
                if (icon) icon.className = 'fas fa-bars text-xl';
                btn.setAttribute('aria-expanded', 'false');
            });
        });
    }
    
    // Scroll shadow
    var navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            navbar.classList.toggle('shadow-md', window.scrollY > 60);
        }, { passive: true });
    }
    
    // More dropdown
    var moreBtn  = document.getElementById('more-btn');
    var moreMenu = document.getElementById('more-menu');
    var moreChev = document.getElementById('more-chev');
    var moreWrap = document.getElementById('more-wrap');
    
    if (moreBtn && moreMenu) {
        moreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var isHidden = moreMenu.classList.toggle('hidden');
            var isOpen = !isHidden;
            
            moreBtn.setAttribute('aria-expanded', String(isOpen));
            if (moreChev) {
                moreChev.style.transform = isOpen ? 'rotate(180deg)' : '';
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (moreWrap && moreWrap.contains(e.target)) return;
            moreMenu.classList.add('hidden');
            moreBtn.setAttribute('aria-expanded', 'false');
            if (moreChev) moreChev.style.transform = '';
        });
    }
}
// ── MAIN INIT ──────────────────────────────────────────────────
function initSharedComponents(activePage){
    if (!document.getElementById('nav-root')) return;
    activePage=activePage||'';
    var inject=function(id,html){ var el=document.getElementById(id); if(el) el.innerHTML=html; };
    inject('sos-root',    renderSOS());
    inject('nav-root',    renderNav(activePage));
    inject('footer-root', renderFooter());
    inject('whatsapp-root', renderWhatsApp());
    inject('chatbot-root',  renderChatbot());

    // Feedback widget — append to body
    var fbRoot=document.getElementById('feedback-root');
    if(!fbRoot){ fbRoot=document.createElement('div'); fbRoot.id='feedback-root'; document.body.appendChild(fbRoot); }
    fbRoot.innerHTML=renderFeedbackWidget();

    renderApprovedReviews();
    injectFeedbackCTA();

    // Init after DOM settle
    setTimeout(function(){
        initNav();
        initChatbot();
        initFeedbackWidget();

        // Bind footer "Leave Feedback" button
        var obtn=document.getElementById('open-feedback-btn');
        if(obtn) obtn.addEventListener('click', openFeedback);
        var ctaBtn=document.getElementById('open-feedback-cta-btn');
        if(ctaBtn) ctaBtn.addEventListener('click', openFeedback);

        // Re-bind smooth scroll (nav injects new anchor links)
        document.querySelectorAll('a[href^="#"]').forEach(function(a){
            a.addEventListener('click',function(e){
                var href=this.getAttribute('href');
                if(href&&href.length>1){
                    var t=document.querySelector(href);
                    if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
                }
            });
        });
    }, 80);
}