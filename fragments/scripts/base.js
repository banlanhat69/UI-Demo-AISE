(function() {

    /* ─── Auth Modal State ─── */
    let currentMode = 'login';
    let selectedRole = null;

    const overlay        = document.getElementById('auth-overlay-9345');
    const closeBtn       = document.getElementById('auth-close-9345');
    const loginTab       = document.getElementById('login-tab-9345');
    const signupTab      = document.getElementById('signup-tab-9345');
    const submitBtn      = document.getElementById('auth-submit-9345');
    const signupFields   = document.getElementById('signup-fields-9345');
    const confirmPwWrap  = document.getElementById('confirm-pw-wrap-9345');
    const forgotWrap     = document.getElementById('forgot-wrap-9345');
    const switchText     = document.getElementById('auth-switch-text-9345');
    const switchLink     = document.getElementById('auth-switch-link-9345');
    const studentCard    = document.getElementById('role-student-9345');
    const parentCard     = document.getElementById('role-parent-9345');
    const pwInput        = document.getElementById('auth-password-9345');
    const pwToggle       = document.getElementById('toggle-pw-9345');
    const pwEyeIcon      = document.getElementById('pw-eye-icon-9345');
    const navLoginBtn    = document.getElementById('nav-login-trigger-9345');
    const heroCta        = document.getElementById('hero-cta-9345');
    const parentDashBtn  = document.getElementById('parent-dashboard-btn-9345');
    const userProfileBtn = document.getElementById('user-profile-btn-9345');

    function openModal(mode) {
        setMode(mode || currentMode);
        overlay.classList.add('active-9345');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        overlay.classList.remove('active-9345');
        document.body.style.overflow = '';
    }

    function setMode(mode) {
        currentMode = mode;
        const isSignup = mode === 'signup';
        loginTab.classList.toggle('active-9345', !isSignup);
        signupTab.classList.toggle('active-9345', isSignup);
        signupFields.classList.toggle('visible-9345', isSignup);
        confirmPwWrap.classList.toggle('visible-9345', isSignup);
        forgotWrap.style.display = isSignup ? 'none' : 'block';
        if (isSignup) {
            submitBtn.innerHTML = '<i class="fas fa-user-plus" style="margin-right:0.5rem;"></i><span id="auth-submit-label-9345">Create My Account!</span>';
            switchText.innerHTML = 'Already have an account? <a id="auth-switch-link-9345">Log in here!</a>';
        } else {
            submitBtn.innerHTML = '<i class="fas fa-sign-in-alt" style="margin-right:0.5rem;"></i><span id="auth-submit-label-9345">Log In to Learn!</span>';
            switchText.innerHTML = "Don't have an account? <a id=\"auth-switch-link-9345\">Sign up free!</a>";
        }
        const newSwitchLink = document.getElementById('auth-switch-link-9345');
        if (newSwitchLink) {
            newSwitchLink.addEventListener('click', function() {
                setMode(currentMode === 'login' ? 'signup' : 'login');
            });
        }
    }

    function selectRole(role) {
        selectedRole = role;
        studentCard.classList.toggle('selected-9345', role === 'student');
        parentCard.classList.toggle('selected-9345', role === 'parent');
        studentCard.setAttribute('aria-pressed', role === 'student');
        parentCard.setAttribute('aria-pressed', role === 'parent');
    }

    pwToggle.addEventListener('click', function() {
        const isPassword = pwInput.type === 'password';
        pwInput.type = isPassword ? 'text' : 'password';
        pwEyeIcon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
    });

    navLoginBtn.addEventListener('click', function() { openModal('login'); });
    heroCta.addEventListener('click', function() { openModal('signup'); });
    parentDashBtn.addEventListener('click', function() { openModal('login'); selectRole('parent'); });
    userProfileBtn.addEventListener('click', function() { openModal('login'); });
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function(e) { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeModal(); });
    loginTab.addEventListener('click', function() { setMode('login'); });
    signupTab.addEventListener('click', function() { setMode('signup'); });
    studentCard.addEventListener('click', function() { selectRole('student'); });
    parentCard.addEventListener('click', function() { selectRole('parent'); });
    studentCard.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectRole('student'); } });
    parentCard.addEventListener('keydown', function(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectRole('parent'); } });
    switchLink.addEventListener('click', function() { setMode(currentMode === 'login' ? 'signup' : 'login'); });

    const authSubmitBtn = document.getElementById('auth-submit-9345');
    authSubmitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const email = document.getElementById('auth-email-9345').value.trim();
        const password = document.getElementById('auth-password-9345').value;
        if (!selectedRole) { alert('Please select a role — Student or Parent!'); return; }
        if (!email || !password) { alert('Please fill in all required fields!'); return; }
        if (currentMode === 'signup') {
            const confirm = document.getElementById('auth-confirm-9345').value;
            if (password !== confirm) { alert('Passwords do not match. Try again!'); return; }
            alert('Account created! Welcome to KiddoLogic, ' + (selectedRole === 'student' ? 'Scholar' : 'Parent') + '! 🎉');
        } else {
            alert('Logging in as ' + selectedRole + '... Welcome back! 🚀');
        }
        closeModal();
    });

    /* ─── XP Bar Animate ─── */
    setTimeout(function() {
        const xpFill = document.getElementById('xp-bar-fill-9345');
        if (xpFill) xpFill.style.width = '72%';
    }, 600);

    /* ─── Lesson Progress Bars Animate ─── */
    const lessonProgressData = [
        { id: 'lesson-prog-1-9345', width: '65%' },
        { id: 'lesson-prog-2-9345', width: '0%' },
        { id: 'lesson-prog-3-9345', width: '30%' },
        { id: 'lesson-prog-4-9345', width: '0%' },
        { id: 'lesson-prog-5-9345', width: '88%' },
        { id: 'lesson-prog-6-9345', width: '0%' },
    ];

    setTimeout(function() {
        lessonProgressData.forEach(function(item) {
            const el = document.getElementById(item.id);
            if (el) el.style.width = item.width;
        });
    }, 800);

    /* ─── Horizontal Scroll Arrows ─── */
    const scrollContainer = document.getElementById('lessons-scroll-9345');
    const scrollLeftBtn = document.getElementById('scroll-left-btn-9345');
    const scrollRightBtn = document.getElementById('scroll-right-btn-9345');

    if (scrollContainer && scrollLeftBtn && scrollRightBtn) {
        scrollLeftBtn.addEventListener('click', function() {
            scrollContainer.scrollBy({ left: -270, behavior: 'smooth' });
        });
        scrollRightBtn.addEventListener('click', function() {
            scrollContainer.scrollBy({ left: 270, behavior: 'smooth' });
        });
    }

    /* ─── View All Lessons Button ─── */
    const viewAllBtn = document.getElementById('view-all-lessons-btn-9345');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function() {
            openModal('login');
        });
    }

    /* ─── View Full Leaderboard ─── */
    const viewAllLbBtn = document.getElementById('view-all-lb-btn-9345');
    if (viewAllLbBtn) {
        viewAllLbBtn.addEventListener('click', function() {
            const lbSection = document.querySelector('.leaderboard-9345');
            if (lbSection) lbSection.scrollIntoView({ behavior: 'smooth' });
        });
    }

    /* ─── Quest Progress ─── */
    const progressFill = document.getElementById('quest-progress-9345');
    if (progressFill) {
        setTimeout(function() { progressFill.style.width = '60%'; }, 500);
    }

    /* ─── Subject Cards Color Hover ─── */
    const cards = document.querySelectorAll('.subject-card-9345');
    cards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            var colors = ['#ff85c0', '#38b6ff', '#22c55e', '#b497ff', '#ffde59'];
            card.style.borderColor = colors[Math.floor(Math.random() * colors.length)];
        });
        card.addEventListener('mouseleave', function() {
            card.style.borderColor = 'var(--nb-black-9345)';
        });
    });

    /* ─── Badge hover tooltip ─── */
    const badgeItems = document.querySelectorAll('.badge-item-9345');
    badgeItems.forEach(function(badge) {
        badge.addEventListener('click', function() {
            const title = badge.getAttribute('title') || '';
            if (title && !title.includes('Locked')) {
                const icon = badge.querySelector('.badge-icon-9345');
                if (icon) {
                    icon.style.transform = 'scale(1.3) rotate(15deg)';
                    setTimeout(function() { icon.style.transform = ''; }, 400);
                }
            }
        });
    });

})();
