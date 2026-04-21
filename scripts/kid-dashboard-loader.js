(function() {
    const MANIFEST_FILE = 'fragments/manifest.json';
    const ENABLED_SECTIONS = {
        navigation: true,
        'dashboard-hero': true,
        'learning-path': true,
        quiz: true,
        'mini-leaderboard': true,
        'bottom-cta': false,
        hero: false,
        subjects: true,
        'stats-strip': true,
        'daily-quest': true,
        leaderboard: false,
        'parents-portal': false,
        footer: true
    };

    const SECTION_ORDER = [
        'navigation',
        'dashboard-hero',
        'learning-path',
        'quiz',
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

    function mountStyles(manifest) {
        const stylePaths = Array.isArray(manifest.styles) ? manifest.styles : [];
        stylePaths.forEach((href, idx) => ensureStylesheet(href, idx === 1 ? 'kid-dashboard-overrides-stylesheet' : undefined));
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

    function customizeLoggedInNav() {
        const logoutBtn = document.getElementById('nav-login-trigger-9345');
        if (logoutBtn) {
            logoutBtn.innerHTML = '<i class="fas fa-right-from-bracket" style="margin-right: 0.4rem;"></i>Logout';
            logoutBtn.setAttribute('aria-label', 'Log out and return to home');
            logoutBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }

        const profileChip = document.getElementById('user-profile-btn-9345');
        if (profileChip) {
            const textNode = profileChip.querySelector('span');
            if (textNode) textNode.textContent = 'KID MODE';
            profileChip.setAttribute('aria-label', 'Kid profile');
            profileChip.style.cursor = 'default';
        }

        const avatar = document.getElementById('user-avatar-9345');
        if (avatar) {
            avatar.src = 'https://placehold.co/40x40/38B6FF/000000?text=K';
            avatar.alt = 'Kid avatar';
        }
    }

    function ensureLessonArrowsWork() {
        const container = document.getElementById('lessons-scroll-9345');
        const leftBtn = document.getElementById('scroll-left-btn-9345');
        const rightBtn = document.getElementById('scroll-right-btn-9345');
        if (!container || !leftBtn || !rightBtn) return;
        leftBtn.addEventListener('click', () => container.scrollBy({ left: -270, behavior: 'smooth' }));
        rightBtn.addEventListener('click', () => container.scrollBy({ left: 270, behavior: 'smooth' }));
    }

    function initQuizHintExperience() {
        const aiHintBtn = document.getElementById('ai-hint-btn-9345');
        const aiChatBubble = document.getElementById('ai-chat-bubble-9345');
        const aiBubbleTitle = document.getElementById('ai-bubble-title-9345');
        const aiStatusDot = document.getElementById('ai-status-dot-9345');
        const aiMessageText = document.getElementById('ai-message-text-9345');
        if (!aiHintBtn || !aiChatBubble || !aiBubbleTitle || !aiStatusDot || !aiMessageText) return;

        aiHintBtn.addEventListener('click', () => {
            aiChatBubble.classList.add('hint-state-9345');
            aiBubbleTitle.textContent = '💡 Cosmo\'s Hint...';
            aiStatusDot.style.background = 'var(--nb-yellow-9345)';
            aiMessageText.textContent = '💡 Think about which ocean covers the biggest area on Earth. It starts with the letter P!';
            aiHintBtn.textContent = '✅ Hint Given!';
            aiHintBtn.classList.add('hint-given-9345');
            aiHintBtn.disabled = true;
        });
    }

    async function boot() {
        try {
            const manifest = JSON.parse(await fetchText(MANIFEST_FILE));
            mountStyles(manifest);
            await mountSections(manifest);
            customizeLoggedInNav();
            ensureLessonArrowsWork();
            initQuizHintExperience();
        } catch (error) {
            document.body.innerHTML = '<p style="padding:16px;color:#dc2626;font-weight:700;">' + error.message + '</p>';
            console.error(error);
        }
    }

    document.addEventListener('DOMContentLoaded', boot);
})();
