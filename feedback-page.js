function initFeedbackPage() {
    var key = 'prashi_feedback_v2';
    var stars = document.querySelectorAll('#page-stars [data-star]');
    var ratingInput = document.getElementById('page-rating');
    var form = document.getElementById('feedback-page-form');
    var success = document.getElementById('page-success');
    var submitBtn = document.getElementById('page-submit');
    var btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    var btnLoading = submitBtn ? submitBtn.querySelector('.btn-loading') : null;

    if (!form) return;

    function getList() {
        try {
            return JSON.parse(localStorage.getItem(key) || '[]');
        } catch (e) {
            return [];
        }
    }

    function saveList(list) {
        localStorage.setItem(key, JSON.stringify(list));
    }

    function sendFeedbackToNetlify(payload) {
        return fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(payload).toString()
        }).catch(function () {
            return null;
        });
    }
    var fireReady = null;
    function getFirestoreDeps() {
        if (!fireReady) {
            fireReady = Promise.all([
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
        return fireReady;
    }

    function showErr(id, show) {
        var el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('hidden', !show);
    }

    function paintStars(val) {
        stars.forEach(function (star) {
            var starVal = Number(star.getAttribute('data-star'));
            star.classList.toggle('text-yellow-500', starVal <= val);
            star.classList.toggle('text-gray-300', starVal > val);
        });
    }

    stars.forEach(function (star) {
        star.addEventListener('click', function () {
            var val = Number(star.getAttribute('data-star'));
            ratingInput.value = String(val);
            paintStars(val);
            showErr('page-rating-err', false);
        });
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        var rating = Number(ratingInput.value || '0');
        var name = (document.getElementById('page-name').value || '').trim();
        var email = (document.getElementById('page-email').value || '').trim();
        var service = (document.getElementById('page-service').value || '').trim();
        var text = (document.getElementById('page-text').value || '').trim();
        var consent = !!document.getElementById('page-consent').checked;
        var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        var valid = true;
        if (!rating) {
            showErr('page-rating-err', true);
            valid = false;
        }
        if (!name) {
            showErr('page-name-err', true);
            valid = false;
        } else {
            showErr('page-name-err', false);
        }
        if (!emailOk) {
            showErr('page-email-err', true);
            valid = false;
        } else {
            showErr('page-email-err', false);
        }
        if (!text || text.length < 10) {
            showErr('page-text-err', true);
            valid = false;
        } else {
            showErr('page-text-err', false);
        }
        if (!consent) {
            showErr('page-consent-err', true);
            valid = false;
        } else {
            showErr('page-consent-err', false);
        }

        if (!valid) return;

        if (submitBtn) submitBtn.disabled = true;
        if (btnText) btnText.classList.add('hidden');
        if (btnLoading) btnLoading.classList.remove('hidden');

        var createdOn = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

        // Update hidden date field
        var dateInput = document.getElementById('page-date');
        if (dateInput) dateInput.value = createdOn;

        try {
            // Save to Firestore first
            var deps = await getFirestoreDeps();
            console.log('Saving feedback to Firestore...');
            await deps.addDoc(deps.collection(deps.db, 'feedbacks'), {
                name: name,
                email: email,
                rating: rating,
                service: service || '',
                review: text,
                status: 'pending',
                createdAt: deps.serverTimestamp()
            });
            console.log('Saved to Firestore successfully');

            // Save to localStorage
            var list = getList();
            list.push({
                id: Date.now(),
                name: name,
                email: email,
                rating: rating,
                service: service,
                text: text,
                date: createdOn,
                status: 'pending'
            });
            saveList(list);

            // Submit to Netlify Forms using form submit
            console.log('Submitting to Netlify...');
            var formData = new FormData(form);

            // Use standard form submission for Netlify
            var netlifyResponse = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams(formData).toString()
            });

            console.log('Netlify submission response:', netlifyResponse.status);

            // Show success message
            form.classList.add('hidden');
            success.classList.remove('hidden');
            form.reset();
            ratingInput.value = '0';
            paintStars(0);
            showErr('page-rating-err', false);
            showErr('page-name-err', false);
            showErr('page-email-err', false);
            showErr('page-text-err', false);
            showErr('page-consent-err', false);
            if (submitBtn) submitBtn.disabled = false;
            if (btnText) btnText.classList.remove('hidden');
            if (btnLoading) btnLoading.classList.add('hidden');

        } catch (err) {
            console.error('Feedback submit failed:', err);
            alert('Error: ' + err.message);
            if (submitBtn) submitBtn.disabled = false;
            if (btnText) btnText.classList.remove('hidden');
            if (btnLoading) btnLoading.classList.add('hidden');
        }
    });
}

// Global function to reset feedback form for Submit Again button
window.resetFeedbackForm = function() {
    var form = document.getElementById('feedback-page-form');
    var success = document.getElementById('page-success');
    var ratingInput = document.getElementById('page-rating');
    if (form && success) {
        success.classList.add('hidden');
        form.classList.remove('hidden');
        form.reset();
        if (ratingInput) ratingInput.value = '0';
        var stars = document.querySelectorAll('#page-stars [data-star]');
        stars.forEach(function (star) {
            star.classList.remove('text-yellow-500');
            star.classList.add('text-gray-300');
        });
        ['page-rating-err', 'page-name-err', 'page-email-err', 'page-text-err', 'page-consent-err'].forEach(function(id) {
            var el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        });
    }
};


