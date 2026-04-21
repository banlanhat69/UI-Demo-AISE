(() => {
    const SCORE_BARS = [
        { id: 'score-math-9345', pct: '91%' },
        { id: 'score-sci-9345', pct: '87%' },
        { id: 'score-read-9345', pct: '74%' },
        { id: 'score-geo-9345', pct: '82%' },
        { id: 'score-art-9345', pct: '78%' }
    ];

    const CHILDREN = [
        { name: 'Emma K.', emoji: '😎' },
        { name: 'Jake K.', emoji: '🚀' }
    ];

    const q = (id) => document.getElementById(id);

    function createTimeDataset(data) {
        return {
            label: 'Minutes',
            data,
            backgroundColor(ctx) {
                const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 220);
                gradient.addColorStop(0, 'rgba(56, 182, 255, 0.35)');
                gradient.addColorStop(1, 'rgba(56, 182, 255, 0.02)');
                return gradient;
            },
            borderColor: '#38b6ff',
            borderWidth: 2.5,
            borderRadius: 0,
            pointBackgroundColor: '#38b6ff',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
            fill: true,
            tension: 0.4
        };
    }

    function createTimeChartOptions() {
        return {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#94a3b8',
                    bodyColor: '#ffffff',
                    bodyFont: { family: 'Space Grotesk', weight: '700', size: 13 },
                    titleFont: { family: 'Space Grotesk', weight: '600', size: 11 },
                    padding: 12,
                    cornerRadius: 10,
                    callbacks: {
                        label(ctx) { return ` ${ctx.raw} min`; }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    border: { display: false },
                    ticks: { font: { family: 'Space Grotesk', size: 11, weight: '700' }, color: '#94a3b8' }
                },
                y: {
                    grid: { color: '#f1f3f9', drawBorder: false },
                    border: { display: false, dash: [4, 4] },
                    ticks: {
                        font: { family: 'Space Grotesk', size: 11 },
                        color: '#94a3b8',
                        callback(val) { return `${val}m`; }
                    }
                }
            }
        };
    }

    function initCharts() {
        const timeCtx = q('pd-time-chart-9345');
        const scoreCtx = q('pd-score-chart-9345');
        if (!timeCtx || !scoreCtx || typeof Chart === 'undefined') return { timeChart: null, timeData: null };

        const timeData = {
            week: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [createTimeDataset([42, 58, 35, 67, 50, 80, 30])]
            },
            month: {
                labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
                datasets: [createTimeDataset([210, 280, 195, 362])]
            }
        };

        const timeChart = new Chart(timeCtx, {
            type: 'line',
            data: timeData.week,
            options: createTimeChartOptions()
        });

        const scoreScores = [95, 80, 70, 90, 83, 78, 65];
        const scoreLabels = ['Fractions', 'Solar Sys.', 'Sight Words', 'Times Tbl', 'Capitals', 'Shapes', 'Plants'];
        const scoreColors = scoreScores.map((s) => (s >= 70 ? 'rgba(34, 197, 94, 0.85)' : 'rgba(255, 145, 77, 0.85)'));
        const scoreBorderColors = scoreScores.map((s) => (s >= 70 ? '#16a34a' : '#ea580c'));

        new Chart(scoreCtx, {
            type: 'bar',
            data: {
                labels: scoreLabels,
                datasets: [{
                    label: 'Score %',
                    data: scoreScores,
                    backgroundColor: scoreColors,
                    borderColor: scoreBorderColors,
                    borderWidth: 0,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#1e293b',
                        titleColor: '#94a3b8',
                        bodyColor: '#ffffff',
                        bodyFont: { family: 'Space Grotesk', weight: '700', size: 13 },
                        titleFont: { family: 'Space Grotesk', weight: '600', size: 11 },
                        padding: 12,
                        cornerRadius: 10,
                        callbacks: {
                            label(ctx) { return ` ${ctx.raw}%`; }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        border: { display: false },
                        ticks: { font: { family: 'Space Grotesk', size: 10, weight: '700' }, color: '#94a3b8', maxRotation: 30 }
                    },
                    y: {
                        min: 0,
                        max: 100,
                        grid: { color: '#f1f3f9' },
                        border: { display: false },
                        ticks: {
                            font: { family: 'Space Grotesk', size: 11 },
                            color: '#94a3b8',
                            callback(val) { return `${val}%`; }
                        }
                    }
                }
            }
        });

        return { timeChart, timeData };
    }

    function initTimeChartTabs(timeChart, timeData) {
        if (!timeChart || !timeData) return;
        document.querySelectorAll('.pd-tab-pill-9345[data-chart="time"]').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.pd-tab-pill-9345[data-chart="time"]').forEach((node) => node.classList.remove('active-9345'));
                btn.classList.add('active-9345');
                const period = btn.getAttribute('data-period');
                timeChart.data = period === 'month' ? timeData.month : timeData.week;
                timeChart.update('active');
            });
        });
    }

    function initScoreBars() {
        setTimeout(() => {
            SCORE_BARS.forEach(({ id, pct }) => {
                const bar = q(id);
                if (bar) bar.style.width = pct;
            });
        }, 500);
    }

    function updateSliderBackground(slider, color) {
        if (!slider) return;
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);
        const val = parseFloat(slider.value);
        const percent = ((val - min) / (max - min) * 100).toFixed(1);
        slider.style.background = `linear-gradient(to right, ${color} ${percent}%, #e2e8f0 ${percent}%)`;
    }

    function initSliders() {
        const diffSlider = q('pd-diff-slider-9345');
        const diffVal = q('pd-diff-val-9345');
        const diffLabels = ['', 'Easy', 'Normal', 'Medium', 'Hard', 'Expert'];
        if (diffSlider && diffVal) {
            diffSlider.addEventListener('input', function onDifficultyInput() {
                diffVal.textContent = diffLabels[this.value] || this.value;
                diffSlider.setAttribute('aria-valuenow', this.value);
                updateSliderBackground(this, 'var(--nb-blue-9345)');
            });
            diffVal.textContent = diffLabels[diffSlider.value];
            updateSliderBackground(diffSlider, 'var(--nb-blue-9345)');
        }

        const paceSlider = q('pd-pace-slider-9345');
        const paceVal = q('pd-pace-val-9345');
        if (paceSlider && paceVal) {
            paceSlider.addEventListener('input', function onPaceInput() {
                paceVal.textContent = this.value;
                paceSlider.setAttribute('aria-valuenow', this.value);
                updateSliderBackground(this, 'var(--nb-green-9345)');
            });
            updateSliderBackground(paceSlider, 'var(--nb-green-9345)');
        }

        const timeSlider = q('pd-time-slider-9345');
        const timeVal = q('pd-time-val-9345');
        if (timeSlider && timeVal) {
            timeSlider.addEventListener('input', function onTimeInput() {
                const value = Number.parseInt(this.value, 10);
                timeVal.textContent = value >= 60 ? `${(value / 60).toFixed(1).replace('.0', '')}h` : `${value}m`;
                timeSlider.setAttribute('aria-valuenow', this.value);
                updateSliderBackground(this, 'var(--nb-orange-9345)');
            });
            updateSliderBackground(timeSlider, 'var(--nb-orange-9345)');
        }
    }

    function initTopicChips() {
        document.querySelectorAll('.pd-topic-chip-9345').forEach((chip) => {
            chip.addEventListener('click', () => chip.classList.toggle('active-9345'));
        });
    }

    function initNotifications() {
        const notifBtn = q('pd-notif-btn-9345');
        const notifDropdown = q('pd-notif-dropdown-9345');
        const notifDot = q('pd-notif-dot-9345');
        const notifClear = q('pd-notif-clear-9345');
        if (!notifBtn || !notifDropdown || !notifClear) return;

        notifBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            const isOpen = notifDropdown.classList.toggle('open-9345');
            notifBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (event) => {
            if (!notifDropdown.contains(event.target) && !notifBtn.contains(event.target)) {
                notifDropdown.classList.remove('open-9345');
                notifBtn.setAttribute('aria-expanded', 'false');
            }
        });

        notifClear.addEventListener('click', () => {
            document.querySelectorAll('.pd-notif-unread-9345').forEach((dot) => { dot.style.display = 'none'; });
            if (notifDot) notifDot.style.display = 'none';
            notifClear.textContent = 'All read ✓';
        });

        notifClear.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') notifClear.click();
        });
    }

    function initAccountMenu() {
        const profileBtn = q('pd-profile-btn-9345');
        const accountMenu = q('pd-account-menu-9345');
        const logoutBtn = q('pd-logout-btn-9345');
        if (!profileBtn || !accountMenu || !logoutBtn) return;

        profileBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            const isOpen = accountMenu.classList.toggle('open-9345');
            profileBtn.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (event) => {
            if (!accountMenu.contains(event.target) && !profileBtn.contains(event.target)) {
                accountMenu.classList.remove('open-9345');
                profileBtn.setAttribute('aria-expanded', 'false');
            }
        });

        logoutBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    function initSaveButton() {
        const saveBtn = q('pd-save-btn-9345');
        const saveToast = q('pd-save-toast-9345');
        if (!saveBtn || !saveToast) return;

        saveBtn.addEventListener('click', () => {
            saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            saveBtn.disabled = true;

            setTimeout(() => {
                saveBtn.innerHTML = '<i class="fas fa-check-circle"></i> Saved!';
                saveBtn.style.background = 'var(--nb-green-9345)';
                saveBtn.style.color = '#0e0e0e';
                saveToast.classList.add('show-9345');

                setTimeout(() => {
                    saveToast.classList.remove('show-9345');
                    saveBtn.innerHTML = '<i class="fas fa-check-circle"></i> Save Learning Path';
                    saveBtn.style.background = '';
                    saveBtn.style.color = '';
                    saveBtn.disabled = false;
                }, 2500);
            }, 900);
        });
    }

    function initInsightApply() {
        const insightAction = q('pd-insight-action-9345');
        const readingToggle = q('toggle-reading-9345');
        if (!insightAction) return;

        insightAction.addEventListener('click', () => {
            if (readingToggle) readingToggle.checked = true;
            const adjustSection = q('pd-adjust-section-9345');
            if (adjustSection) adjustSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            insightAction.innerHTML = 'Applied! <i class="fas fa-check" style="font-size:0.65rem;"></i>';
            insightAction.style.color = '#16a34a';
        });
    }

    function initChildSelector() {
        const childSelector = q('pd-child-selector-9345');
        const childMenu = q('pd-child-menu-9345');
        if (!childSelector || !childMenu) return;

        const nameNode = childSelector.querySelector('span');
        const avatarNode = childSelector.querySelector('.pd-child-avatar-sm-9345');
        if (!nameNode || !avatarNode) return;

        let currentChild = CHILDREN.findIndex((child) => child.name === nameNode.textContent.trim());
        if (currentChild < 0) currentChild = 0;

        function syncSelector() {
            const child = CHILDREN[currentChild];
            nameNode.textContent = child.name;
            avatarNode.textContent = child.emoji;
        }

        function closeMenu() {
            childMenu.classList.remove('open-9345');
            childSelector.setAttribute('aria-expanded', 'false');
        }

        function renderMenuItems() {
            childMenu.innerHTML = '';
            CHILDREN.forEach((child, index) => {
                const item = document.createElement('button');
                item.type = 'button';
                item.className = `pd-menu-item-9345${index === currentChild ? ' active-9345' : ''}`;
                item.setAttribute('role', 'menuitem');
                item.innerHTML = `<span>${child.emoji}</span><span>${child.name}</span>`;
                item.addEventListener('click', () => {
                    currentChild = index;
                    syncSelector();
                    renderMenuItems();
                    closeMenu();
                });
                childMenu.appendChild(item);
            });
        }

        syncSelector();
        renderMenuItems();

        childSelector.addEventListener('click', (event) => {
            event.stopPropagation();
            const isOpen = childMenu.classList.toggle('open-9345');
            childSelector.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (event) => {
            if (!childMenu.contains(event.target) && !childSelector.contains(event.target)) {
                closeMenu();
            }
        });

        window.__pdKidSelector9345 = {
            hasKid(name) {
                return CHILDREN.some((child) => child.name.toLowerCase() === String(name).toLowerCase());
            },
            addKid(name) {
                const newKid = {
                    name: String(name).trim(),
                    emoji: '🧒'
                };
                CHILDREN.push(newKid);
                currentChild = CHILDREN.length - 1;
                syncSelector();
                renderMenuItems();
            }
        };
    }

    function initAddKidModal() {
        const triggerBtn = q('pd-add-kid-btn-9345');
        const overlay = q('pd-add-kid-modal-9345');
        const closeBtn = q('pd-add-kid-close-9345');
        const cancelBtn = q('pd-add-kid-cancel-9345');
        const form = q('pd-add-kid-form-9345');
        const usernameInput = q('pd-kid-username-9345');
        const pinInput = q('pd-kid-pin-9345');
        const confirmInput = q('pd-kid-pin-confirm-9345');
        const errorNode = q('pd-add-kid-error-9345');
        if (!triggerBtn || !overlay || !form || !usernameInput || !pinInput || !confirmInput || !errorNode) return;

        const pinRegex = /^\d{4,6}$/;

        function setError(message) {
            errorNode.textContent = message || '';
        }

        function closeModal() {
            overlay.classList.remove('open-9345');
            document.body.style.overflow = '';
            form.reset();
            setError('');
        }

        function openModal() {
            overlay.classList.add('open-9345');
            document.body.style.overflow = 'hidden';
            setError('');
            setTimeout(() => usernameInput.focus(), 0);
        }

        triggerBtn.addEventListener('click', openModal);
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) closeModal();
        });

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const username = usernameInput.value.trim();
            const pin = pinInput.value.trim();
            const confirmPin = confirmInput.value.trim();

            if (!username) {
                setError('Please enter a username.');
                return;
            }
            if (!pinRegex.test(pin)) {
                setError('PIN must be 4 to 6 digits.');
                return;
            }
            if (pin !== confirmPin) {
                setError('PIN and confirm PIN do not match.');
                return;
            }
            if (window.__pdKidSelector9345 && window.__pdKidSelector9345.hasKid(username)) {
                setError('This username already exists.');
                return;
            }

            if (window.__pdKidSelector9345) {
                window.__pdKidSelector9345.addKid(username);
            }
            closeModal();
        });
    }

    function initSettingsButton() {
        const settingsBtn = q('pd-settings-btn-9345');
        if (!settingsBtn) return;
        settingsBtn.addEventListener('click', function onSettingsClick() {
            this.innerHTML = '<i class="fas fa-cog fa-spin"></i>';
            const button = this;
            setTimeout(() => { button.innerHTML = '<i class="fas fa-cog"></i>'; }, 1200);
        });
    }

    function boot() {
        const { timeChart, timeData } = initCharts();
        initTimeChartTabs(timeChart, timeData);
        initScoreBars();
        initSliders();
        initTopicChips();
        initNotifications();
        initAccountMenu();
        initSaveButton();
        initInsightApply();
        initChildSelector();
        initAddKidModal();
        initSettingsButton();
    }

    boot();
})();
