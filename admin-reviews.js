console.log('Starting reviews listener...');
import { db, auth } from './firebase-config.js';
import {
    collection,
    query,
    orderBy,
    onSnapshot,
    doc,
    updateDoc,
    deleteDoc
} from 'https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js';
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js';

var PRIMARY_ADMIN_EMAIL = 'roshanvishwakarma1166@gmail.com';
var currentTab = 'pending';
var allReviews = [];
var isAuthorizedAdmin = false;
var stopReviewsListener = null;

function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDate(item) {
    if (item.createdAt && typeof item.createdAt.toDate === 'function') {
        return item.createdAt.toDate().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    }
    return item.date || '-';
}

function updateStats(all) {
    document.getElementById('cnt-pending').textContent = all.filter(function (f) { return f.status === 'pending'; }).length;
    document.getElementById('cnt-approved').textContent = all.filter(function (f) { return f.status === 'approved'; }).length;
    document.getElementById('cnt-rejected').textContent = all.filter(function (f) { return f.status === 'rejected'; }).length;
}

function render() {
    var list = currentTab === 'all' ? allReviews : allReviews.filter(function (f) { return f.status === currentTab; });
    var el = document.getElementById('review-list');
    var empty = document.getElementById('empty-msg');
    updateStats(allReviews);

    if (!list.length) {
        el.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }
    empty.classList.add('hidden');

    el.innerHTML = list.map(function (f) {
        var rating = Number(f.rating || 0);
        var safeRating = Math.max(0, Math.min(5, rating));
        var stars = '★'.repeat(safeRating) + '☆'.repeat(5 - safeRating);
        var reviewText = f.review || f.text || '';
        var displayDate = formatDate(f);
        var safeId = String(f.id);
        var initial = (f.name || 'P').charAt(0).toUpperCase();
        var actions = '';

        if (f.status === 'pending') {
            actions = '<button class="action-btn btn-approve" onclick="setStatus(\'' + safeId + '\',\'approved\')"><i class="fas fa-check mr-1"></i>Approve</button>'
                + '<button class="action-btn btn-reject" onclick="setStatus(\'' + safeId + '\',\'rejected\')"><i class="fas fa-times mr-1"></i>Reject</button>';
        } else if (f.status === 'approved') {
            actions = '<button class="action-btn btn-reject" onclick="setStatus(\'' + safeId + '\',\'rejected\')"><i class="fas fa-eye-slash mr-1"></i>Unpublish</button>';
        } else {
            actions = '<button class="action-btn btn-approve" onclick="setStatus(\'' + safeId + '\',\'approved\')"><i class="fas fa-check mr-1"></i>Approve</button>';
        }
        actions += '<button class="action-btn btn-delete" onclick="deleteReview(\'' + safeId + '\')" title="Delete permanently"><i class="fas fa-trash"></i></button>';

        return '<div class="card">'
            + '<div class="flex items-start justify-between gap-4 flex-wrap">'
            + '<div class="flex items-center gap-3">'
            + '<div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#1e40af,#ec4899);display:flex;align-items:center;justify-content:center;color:white;font-weight:700;flex-shrink:0">' + esc(initial) + '</div>'
            + '<div><p class="font-bold text-gray-900">' + esc(f.name) + '</p>'
            + (f.email ? '<p class="text-xs text-blue-700">' + esc(f.email) + '</p>' : '')
            + '<p class="text-xs text-gray-400">' + esc(displayDate) + (f.service ? ' · ' + esc(f.service) : '') + '</p></div>'
            + '</div>'
            + '<span class="badge-' + esc(f.status || 'pending') + '">' + esc(f.status || 'pending') + '</span>'
            + '</div>'
            + '<div class="stars my-2 text-lg">' + stars + '</div>'
            + '<p class="text-gray-700 text-sm leading-relaxed italic mb-4">"' + esc(reviewText) + '"</p>'
            + '<div class="flex gap-2 flex-wrap">' + actions + '</div>'
            + '</div>';
    }).join('');
}

function setPanelVisibility(showAdmin) {
    document.getElementById('login-screen').style.display = showAdmin ? 'none' : 'flex';
    document.getElementById('admin-screen').style.display = showAdmin ? 'block' : 'none';
}

function startReviewsListener() {
    if (stopReviewsListener) return;
    var reviewsQuery = query(collection(db, 'feedbacks'), orderBy('createdAt', 'desc'));
    console.log('Listener started');
    stopReviewsListener = onSnapshot(reviewsQuery, function (snapshot) {
        console.log('Received snapshot with', snapshot.docs.length, 'reviews');
        allReviews = snapshot.docs.map(function (d) {
            var data = d.data();
            console.log('Review loaded:', d.id, data.name, data.status);
            return Object.assign({ id: d.id }, data);
        });
        render();
    }, function (err) {
        console.error('Realtime listener failed:', err);
    });
}

function stopListener() {
    if (typeof stopReviewsListener === 'function') stopReviewsListener();
    stopReviewsListener = null;
    allReviews = [];
}

window.setTab = function (btn, tab) {
    document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
    if (btn) btn.classList.add('active');
    currentTab = tab;
    render();
};

window.setStatus = async function (id, status) {
    if (!isAuthorizedAdmin) return alert('Unauthorized action.');
    try {
        await updateDoc(doc(db, 'feedbacks', id), { status: status });
    } catch (err) {
        console.error('Status update failed:', err);
        alert('Could not update status.');
    }
};

window.deleteReview = async function (id) {
    if (!isAuthorizedAdmin) return alert('Unauthorized action.');
    if (!confirm('Delete this review permanently?')) return;
    try {
        await deleteDoc(doc(db, 'feedbacks', id));
    } catch (err) {
        console.error('Delete failed:', err);
        alert('Could not delete review.');
    }
};

window.clearAll = async function () {
    if (!isAuthorizedAdmin) return alert('Unauthorized action.');
    if (!confirm('Delete ALL feedback permanently? This cannot be undone.')) return;
    try {
        await Promise.all(allReviews.map(function (f) {
            return deleteDoc(doc(db, 'feedbacks', String(f.id)));
        }));
    } catch (err) {
        console.error('Clear all failed:', err);
        alert('Could not clear all reviews.');
    }
};

window.doLogin = function () {
    var email = (document.getElementById('admin-email-input').value || '').trim().toLowerCase();
    var password = document.getElementById('admin-password-input').value || '';
    var errEl = document.getElementById('login-err');

    if (!email || !password || email !== PRIMARY_ADMIN_EMAIL.toLowerCase()) {
        errEl.classList.remove('hidden');
        return;
    }

    signInWithEmailAndPassword(auth, email, password).then(function () {
        errEl.classList.add('hidden');
    }).catch(function (err) {
        console.error('Login failed:', err);
        errEl.classList.remove('hidden');
    });
};

window.doLogout = function () {
    signOut(auth).catch(function (err) {
        console.error('Logout failed:', err);
    });
};

onAuthStateChanged(auth, function (user) {
    var errEl = document.getElementById('login-err');
    if (!user || !user.email) {
        isAuthorizedAdmin = false;
        stopListener();
        setPanelVisibility(false);
        document.getElementById('admin-password-input').value = '';
        return;
    }

    if (user.email.toLowerCase() !== PRIMARY_ADMIN_EMAIL.toLowerCase()) {
        signOut(auth).finally(function () {
            isAuthorizedAdmin = false;
            stopListener();
            setPanelVisibility(false);
            errEl.classList.remove('hidden');
        });
        return;
    }

    isAuthorizedAdmin = true;
    console.log('Admin authorized, starting listener...');
    errEl.classList.add('hidden');
    setPanelVisibility(true);
    startReviewsListener();
});

window.addEventListener('beforeunload', function () {
    stopListener();
});



