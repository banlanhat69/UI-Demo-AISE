(function() {
    const MANIFEST_FILE = 'fragments/manifest.json';
    const AUTH_ENABLED = true;
    const ENABLED_SECTIONS = {
        navigation: true,
        'dashboard-hero': false,
        'learning-path': false,
        'mini-leaderboard': false,
        'bottom-cta': true,
        hero: true,
        subjects: true,
        'stats-strip': false,
        'daily-quest': false,
        leaderboard: true,
        'parents-portal': true,
        footer: true
    };

    const SECTION_ORDER = [
        'navigation',
        'dashboard-hero',
        'learning-path',
        'mini-leaderboard',
        'hero',
        'bottom-cta',
        'subjects',
        'stats-strip',
        'daily-quest',
        'leaderboard',
        'parents-portal',
        'footer'
    ];

    async function fetchText(path) {
        const response = await fetch(path);
        if (!response.ok) throw new Error('Cannot load ' + path);
        return response.text();
    }

    function sanitizeEditableArtifacts(root) {
        if (!root) return;
        root.querySelectorAll('[contenteditable]').forEach((el) => {
            el.removeAttribute('contenteditable');
            el.style.outline = '';
            el.style.outlineOffset = '';
        });
    }

    function htmlToNodes(html) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = html;
        sanitizeEditableArtifacts(wrapper);
        return Array.from(wrapper.childNodes);
    }

    function appendNodes(target, nodes) {
        nodes.forEach((node) => target.appendChild(node));
    }

    function ensureStylesheet(href, id) {
        if (id && document.getElementById(id)) return;
        if (!id && document.querySelector(`link[rel="stylesheet"][href="${href}"]`)) return;
        const link = document.createElement('link');
        if (id) link.id = id;
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
    }

    async function mountStyles(manifest) {
        const stylePaths = Array.isArray(manifest.styles) ? manifest.styles : [];
        stylePaths.forEach((href, idx) => ensureStylesheet(href, idx === 1 ? 'index-overrides-stylesheet' : undefined));
    }

    async function mountAuthOverlay(manifest) {
        if (!AUTH_ENABLED || !manifest.auth) return;
        const appRoot = document.getElementById('app-root');
        const authHtml = await fetchText(manifest.auth);
        appendNodes(appRoot, htmlToNodes(authHtml));
    }

    async function mountSections(manifest) {
        const appRoot = document.getElementById('app-root');
        const container = document.createElement('div');
        container.id = manifest.container_id || 'component-container';

        const sectionMap = new Map((manifest.sections || []).map((s) => [s.name, s.path]));
        for (const name of SECTION_ORDER) {
            if (!ENABLED_SECTIONS[name]) continue;
            const path = sectionMap.get(name);
            if (!path) continue;
            const sectionHtml = await fetchText(path);
            appendNodes(container, htmlToNodes(sectionHtml));
        }

        appRoot.appendChild(container);
    }

    async function mountBaseBehavior(manifest) {
        if (!manifest.script) return;
        const scriptContent = await fetchText(manifest.script);
        const scriptEl = document.createElement('script');
        scriptEl.textContent = scriptContent;
        document.body.appendChild(scriptEl);
    }

    function ensureLoginModalOpens() {
        const overlay = document.getElementById('auth-overlay-9345');
        if (!overlay) return;

        const forceOpen = (mode) => {
            overlay.classList.add('active-9345');
            document.body.style.overflow = 'hidden';
            if (typeof window.__authSetMode9345 === 'function') {
                window.__authSetMode9345(mode);
            }
        };

        const navSignupBtn = document.getElementById('nav-login-trigger-9345');
        if (navSignupBtn) navSignupBtn.addEventListener('click', () => forceOpen('signup'));

        const navLoginBtn = document.getElementById('user-profile-btn-9345');
        if (navLoginBtn) navLoginBtn.addEventListener('click', () => forceOpen('login'));

        const heroCtaBtn = document.getElementById('hero-cta-9345');
        if (heroCtaBtn) heroCtaBtn.addEventListener('click', () => forceOpen('login'));

        const parentDashBtn = document.getElementById('parent-dashboard-btn-9345');
        if (parentDashBtn) parentDashBtn.addEventListener('click', () => forceOpen('login'));

        const closeBtn = document.getElementById('auth-close-9345');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                overlay.classList.remove('active-9345');
                document.body.style.overflow = '';
            });
        }
    }

    function customizeNavAuthButtons() {
        const signupBtn = document.getElementById('nav-login-trigger-9345');
        if (signupBtn) {
            signupBtn.innerHTML = '<i class="fas fa-user-plus" style="margin-right: 0.4rem;"></i>Sign Up';
            signupBtn.setAttribute('aria-label', 'Open sign up screen');
        }

        const loginChip = document.getElementById('user-profile-btn-9345');
        if (loginChip) {
            const textNode = loginChip.querySelector('span');
            if (textNode) textNode.textContent = 'LOGIN';
            loginChip.setAttribute('aria-label', 'Open login screen');
        }
    }

    function customizeHeroCta() {
        const heroCtaBtn = document.getElementById('hero-cta-9345');
        if (!heroCtaBtn) return;
        heroCtaBtn.textContent = 'GETTING STARTED';
        heroCtaBtn.setAttribute('aria-label', 'Open login screen');
    }

    function ensureAuthModalControlsWork() {
        const loginTab = document.getElementById('login-tab-9345');
        const signupTab = document.getElementById('signup-tab-9345');
        const signupFields = document.getElementById('signup-fields-9345');
        const confirmPwWrap = document.getElementById('confirm-pw-wrap-9345');
        const forgotWrap = document.getElementById('forgot-wrap-9345');
        const switchText = document.getElementById('auth-switch-text-9345');
        const submitBtn = document.getElementById('auth-submit-9345');
        const studentCard = document.getElementById('role-student-9345');
        const parentCard = document.getElementById('role-parent-9345');
        const roleTitle = document.querySelector('.role-section-title-9345');
        const emailLabel = document.querySelector('label[for="auth-email-9345"]');
        const emailInput = document.getElementById('auth-email-9345');
        const emailIconWrap = emailInput ? emailInput.closest('.auth-input-wrap-9345').querySelector('.auth-input-icon-9345 i') : null;
        const passwordLabel = document.querySelector('label[for="auth-password-9345"]');
        const pwInput = document.getElementById('auth-password-9345');
        const pwToggle = document.getElementById('toggle-pw-9345');
        const pwEye = document.getElementById('pw-eye-icon-9345');
        const studentLabel = studentCard ? studentCard.querySelector('.role-label-9345') : null;
        const studentSub = studentCard ? studentCard.querySelector('.role-sub-9345') : null;
        const studentImg = document.getElementById('role-img-student-9345');
        const parentImg = document.getElementById('role-img-parent-9345');

        if (!loginTab || !signupTab) return;
        let currentMode = 'login';
        let currentRole = 'kid';

        if (studentLabel) studentLabel.textContent = 'Kid';
        if (studentSub) studentSub.textContent = 'Ready to learn and play!';
        if (studentImg) {
            studentImg.alt = 'Kid illustration';
            studentImg.src = 'https://placehold.co/100x100/FFDE59/0e0e0e?text=KID';
        }
        if (parentImg) parentImg.src = 'https://placehold.co/100x100/38B6FF/0e0e0e?text=PARENT';

        const applyRoleFields = (role) => {
            if (role === 'kid') {
                if (emailLabel) emailLabel.textContent = 'Username';
                if (emailInput) {
                    emailInput.type = 'text';
                    emailInput.placeholder = 'kiddo_hero';
                    emailInput.autocomplete = 'username';
                    emailInput.value = '';
                }
                if (emailIconWrap) emailIconWrap.className = 'fas fa-user';
                if (passwordLabel) passwordLabel.textContent = 'PIN';
                if (pwInput) {
                    pwInput.type = 'password';
                    pwInput.placeholder = '••••';
                    pwInput.inputMode = 'numeric';
                    pwInput.maxLength = 6;
                    pwInput.value = '';
                }
            } else {
                if (emailLabel) emailLabel.textContent = 'Email';
                if (emailInput) {
                    emailInput.type = 'email';
                    emailInput.placeholder = 'hello@kiddologic.com';
                    emailInput.autocomplete = 'email';
                    emailInput.value = '';
                }
                if (emailIconWrap) emailIconWrap.className = 'fas fa-envelope';
                if (passwordLabel) passwordLabel.textContent = 'Password';
                if (pwInput) {
                    pwInput.type = 'password';
                    pwInput.placeholder = '••••••••';
                    pwInput.inputMode = 'text';
                    pwInput.maxLength = 128;
                    pwInput.value = '';
                }
            }
        };

        const updateRoleSelection = () => {
            const isKid = currentMode === 'login' && currentRole === 'kid';
            const isParent = !isKid;
            if (studentCard) studentCard.classList.toggle('selected-9345', isKid);
            if (parentCard) parentCard.classList.toggle('selected-9345', isParent);
        };

        const setMode = (mode) => {
            currentMode = mode;
            const isSignup = currentMode === 'signup';
            loginTab.classList.toggle('active-9345', !isSignup);
            signupTab.classList.toggle('active-9345', isSignup);
            if (signupFields) signupFields.classList.toggle('visible-9345', isSignup);
            if (confirmPwWrap) confirmPwWrap.classList.toggle('visible-9345', isSignup);
            if (forgotWrap) forgotWrap.style.display = isSignup ? 'none' : 'block';
            if (studentCard) studentCard.style.display = isSignup ? 'none' : '';
            if (parentCard) {
                parentCard.style.gridColumn = isSignup ? '1 / -1' : '';
                parentCard.style.width = isSignup ? '280px' : '';
                parentCard.style.maxWidth = isSignup ? '100%' : '';
                parentCard.style.justifySelf = isSignup ? 'center' : '';
                parentCard.style.marginInline = isSignup ? 'auto' : '';
            }
            if (roleTitle) roleTitle.textContent = isSignup ? 'Create Parent Account' : 'I am a...';
            currentRole = isSignup ? 'parent' : currentRole;
            applyRoleFields(currentRole);

            if (submitBtn) {
                submitBtn.innerHTML = isSignup
                    ? '<i class="fas fa-user-plus" style="margin-right:0.5rem;"></i><span id="auth-submit-label-9345">Create Parent Account!</span>'
                    : '<i class="fas fa-sign-in-alt" style="margin-right:0.5rem;"></i><span id="auth-submit-label-9345">Log In to Learn!</span>';
            }

            if (switchText) {
                switchText.innerHTML = isSignup
                    ? 'Already have an account? <a id="auth-switch-link-9345">Log in here!</a>'
                    : 'Don\'t have an account? <a id="auth-switch-link-9345">Sign up free!</a>';
                const switchLink = document.getElementById('auth-switch-link-9345');
                if (switchLink) {
                    switchLink.addEventListener('click', (e) => {
                        e.preventDefault();
                        setMode(isSignup ? 'login' : 'signup');
                    });
                }
            }

            updateRoleSelection();
        };

        loginTab.addEventListener('click', (e) => { e.stopImmediatePropagation(); setMode('login'); }, true);
        signupTab.addEventListener('click', (e) => { e.stopImmediatePropagation(); setMode('signup'); }, true);
        if (studentCard) studentCard.addEventListener('click', () => { if (currentMode === 'login') { currentRole = 'kid'; applyRoleFields('kid'); updateRoleSelection(); } });
        if (parentCard) parentCard.addEventListener('click', () => { if (currentMode === 'login') { currentRole = 'parent'; applyRoleFields('parent'); updateRoleSelection(); } });
        if (submitBtn) {
            submitBtn.addEventListener('click', (e) => {
                if (currentMode === 'login' && currentRole === 'parent') {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    window.location.href = 'Parent-Dashboard.html';
                    return;
                }
                if (currentMode === 'login' && currentRole === 'kid') {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    window.location.href = 'Kid-Dashboard.html';
                }
            }, true);
        }

        if (pwToggle && pwInput) {
            pwToggle.addEventListener('click', () => {
                const isPassword = pwInput.type === 'password';
                pwInput.type = isPassword ? 'text' : 'password';
                if (pwEye) pwEye.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
            });
        }

        window.__authSetMode9345 = setMode;
        setMode('login');
        currentRole = 'kid';
        applyRoleFields('kid');
        updateRoleSelection();
    }

    function ensureLessonArrowsWork() {
        const container = document.getElementById('lessons-scroll-9345');
        const leftBtn = document.getElementById('scroll-left-btn-9345');
        const rightBtn = document.getElementById('scroll-right-btn-9345');
        if (!container || !leftBtn || !rightBtn) return;
        leftBtn.addEventListener('click', () => container.scrollBy({ left: -270, behavior: 'smooth' }));
        rightBtn.addEventListener('click', () => container.scrollBy({ left: 270, behavior: 'smooth' }));
    }

    async function boot() {
        try {
            const manifest = JSON.parse(await fetchText(MANIFEST_FILE));
            await mountStyles(manifest);
            await mountAuthOverlay(manifest);
            await mountSections(manifest);
            customizeNavAuthButtons();
            customizeHeroCta();
            await mountBaseBehavior(manifest);
            ensureLoginModalOpens();
            ensureAuthModalControlsWork();
            ensureLessonArrowsWork();
        } catch (error) {
            document.body.innerHTML = '<p style="padding:16px;color:#dc2626;font-weight:700;">' + error.message + '</p>';
            console.error(error);
        }
    }

    document.addEventListener('DOMContentLoaded', boot);
})();
