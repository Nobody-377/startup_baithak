// Initialize Lucide icons
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

// Custom Toast Notification System
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-baithak-navy border-baithak-saffron' : 'bg-baithak-saffron border-white';

    toast.className = `pointer-events-auto max-w-sm w-full ${bgColor} text-white px-4 py-3.5 rounded-2xl shadow-xl border-l-4 flex items-center gap-3 text-xs sm:text-sm font-semibold transition-all duration-300 transform translate-y-2 opacity-0`;
    toast.innerHTML = `
        <i data-lucide="${type === 'success' ? 'check-circle' : 'info'}" class="w-5 h-5 shrink-0"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    if (typeof lucide !== 'undefined') lucide.createIcons();

    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-2', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Scroll Reveal Observer & Scroll Progress / Navbar Elevation / Back-to-Top
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const scrollProgress = document.getElementById('scroll-progress');
const mainNav = document.getElementById('main-nav');
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0 && scrollProgress) {
        scrollProgress.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }
    if (mainNav) {
        mainNav.classList.toggle('shadow-md', scrollTop > 16);
    }
    if (backToTopBtn) {
        const show = scrollTop > 480;
        backToTopBtn.classList.toggle('opacity-0', !show);
        backToTopBtn.classList.toggle('translate-y-4', !show);
        backToTopBtn.classList.toggle('pointer-events-none', !show);
    }
}, { passive: true });

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Hero Metric Count-Up Animation (Landing Page)
if (!prefersReducedMotion) {
    document.querySelectorAll('.count-up').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const startTime = performance.now() + 450;

        function step(now) {
            if (now < startTime) {
                el.textContent = '0' + suffix;
                requestAnimationFrame(step);
                return;
            }
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    });
}

// 5-Stage Journey Auto-Spotlight & Hover Control (Landing Page)
const stageCards = document.querySelectorAll('.stage-card');
const stageNodes = document.querySelectorAll('.stage-node');
if (stageCards.length) {
    let activeStageIndex = 0;
    let stagePaused = false;

    function setActiveStage(index) {
        stageCards.forEach((card, i) => {
            card.classList.toggle('is-active-stage', i === index);
        });
        stageNodes.forEach((node, i) => {
            node.classList.toggle('is-active-node', i === index);
        });
    }

    setActiveStage(0);

    stageCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            stagePaused = true;
            activeStageIndex = index;
            setActiveStage(index);
        });
        card.addEventListener('mouseleave', () => {
            stagePaused = false;
        });
    });

    if (!prefersReducedMotion) {
        setInterval(() => {
            if (!stagePaused) {
                activeStageIndex = (activeStageIndex + 1) % stageCards.length;
                setActiveStage(activeStageIndex);
            }
        }, 2400);
    }
}

// Kinetic Wipe & Manifesto Loop (Landing Page)
function replayKineticWipe() {
    const wipeLayer = document.getElementById('wipe-layer');
    const wipeDot = document.getElementById('wipe-dot');
    if (!wipeLayer || !wipeDot) return;
    wipeLayer.classList.remove('circle-wipe-active');
    wipeDot.classList.remove('dot-morph-active');
    void wipeLayer.offsetWidth;
    wipeLayer.classList.add('circle-wipe-active');
    wipeDot.classList.add('dot-morph-active');
}

if (!prefersReducedMotion) {
    const heroWords = [
        "Be bold.",
        "Listen deeply.",
        "Solve live.",
        "Scale together."
    ];
    const heroWordEl = document.getElementById('hero-kinetic-word');
    let heroWordIdx = 0;
    if (heroWordEl) {
        setInterval(() => {
            heroWordIdx = (heroWordIdx + 1) % heroWords.length;
            heroWordEl.classList.remove('kinetic-phrase-enter');
            void heroWordEl.offsetWidth;
            heroWordEl.textContent = heroWords[heroWordIdx];
            heroWordEl.classList.add('kinetic-phrase-enter');
        }, 2000);
    }

    const manifestoSlides = [
        {
            title: "Don't be perfect.",
            sub: "Bring your messy early deck. Leave with clarity.",
            orbPos: { top: '4px', left: '20px' }
        },
        {
            title: "Be bold.",
            sub: "Step into deep listening & sharpen every assumption.",
            orbPos: { top: '42px', left: '74px' }
        },
        {
            title: "Be real.",
            sub: "Solve tough GTM & execution roadblocks through live Samadhan.",
            orbPos: { top: '8px', left: '132px' }
        },
        {
            title: "Grow together.",
            sub: "Connect with operators, mentors & right ecosystem enablers.",
            orbPos: { top: '80px', left: '124px' }
        },
        {
            title: "Be you.",
            sub: "Built for ambitious Tier-1, Tier-2 & Bharat founders.",
            orbPos: { top: '76px', left: '8px' }
        }
    ];

    const manifestoTitle = document.getElementById('reel-manifesto-text');
    const manifestoSub = document.getElementById('reel-manifesto-sub');
    const constellationOrb = document.getElementById('constellation-orb');
    let slideIdx = 0;

    if (manifestoTitle && manifestoSub && constellationOrb) {
        setInterval(() => {
            slideIdx = (slideIdx + 1) % manifestoSlides.length;
            const slide = manifestoSlides[slideIdx];
            manifestoTitle.classList.remove('kinetic-phrase-enter');
            void manifestoTitle.offsetWidth;
            manifestoTitle.textContent = slide.title;
            manifestoSub.textContent = slide.sub;
            manifestoTitle.classList.add('kinetic-phrase-enter');

            constellationOrb.style.top = slide.orbPos.top;
            constellationOrb.style.left = slide.orbPos.left;

            if (slideIdx === 0) replayKineticWipe();
        }, 2200);
    }

    const wipeStage = document.getElementById('wipe-stage');
    if (wipeStage) {
        const wipeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) replayKineticWipe();
            });
        }, { threshold: 0.4 });
        wipeObserver.observe(wipeStage);
    }
}

// Live Countdown Timer (Landing Page)
const cdDaysEl = document.getElementById('cd-days');
const cdHoursEl = document.getElementById('cd-hours');
const cdMinsEl = document.getElementById('cd-mins');
const cdSecsEl = document.getElementById('cd-secs');

if (cdDaysEl && cdHoursEl && cdMinsEl && cdSecsEl) {
    const targetDate = new Date('2026-12-26T11:00:00+05:30');

    function updateCountdown() {
        const distance = targetDate.getTime() - Date.now();
        if (distance <= 0) {
            cdDaysEl.textContent = '00';
            cdHoursEl.textContent = '00';
            cdMinsEl.textContent = '00';
            cdSecsEl.textContent = '00';
            return;
        }
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        cdDaysEl.textContent = String(days).padStart(2, '0');
        cdHoursEl.textContent = String(hours).padStart(2, '0');
        cdMinsEl.textContent = String(minutes).padStart(2, '0');
        cdSecsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Hero Animated Ticket 3D Cursor Tilt (Landing Page)
const heroTicket = document.getElementById('hero-ticket');
if (heroTicket && !prefersReducedMotion) {
    heroTicket.addEventListener('mousemove', (e) => {
        const rect = heroTicket.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroTicket.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-4px) scale(1.015)`;
    });
    heroTicket.addEventListener('mouseleave', () => {
        heroTicket.style.transform = '';
    });
}

// Event Filter Logic (Events Page)
function filterEvents(category) {
    const cards = document.querySelectorAll('.event-card');
    const tabs = document.querySelectorAll('.event-tab');
    if (!cards.length || !tabs.length) return;

    tabs.forEach(tab => {
        tab.classList.remove('bg-baithak-navy', 'text-white');
        tab.classList.add('text-baithak-navy', 'hover:bg-gray-100');
    });

    const activeTab = document.getElementById(`tab-${category}`);
    if (activeTab) {
        activeTab.classList.add('bg-baithak-navy', 'text-white');
        activeTab.classList.remove('text-baithak-navy', 'hover:bg-gray-100');
    }

    let visibleIndex = 0;
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden', 'is-visible');
            card.style.setProperty('--reveal-delay', `${visibleIndex * 90}ms`);
            visibleIndex++;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => card.classList.add('is-visible'));
            });
        } else {
            card.classList.add('hidden');
        }
    });
}

// Free Registration Portal & Private Sheet Sync (Register Page)
const baithakForm = document.getElementById('baithak-form');
if (baithakForm) {
    // Private Google Sheet & Confirmation Email Webhook (from google-apps-script.gs)
    const SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbxCEyJPNRhbjibzExTE1sFiRbNV_57DzJIbNcV8K0dIsSKnTtyVulaF6bWEor2ZyfB4/exec';

    let currentPassId = null;

    function triggerPricePop(el) {
        if (!el || prefersReducedMotion) return;
        el.classList.remove('price-pop');
        void el.offsetWidth;
        el.classList.add('price-pop');
    }

    async function syncToPrivateSheet(payload) {
        if (!SHEET_WEBHOOK_URL) {
            return { ok: false, reason: 'not_configured' };
        }
        try {
            const res = await fetch(SHEET_WEBHOOK_URL, {
                method: 'POST',
                redirect: 'follow',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            const rawText = await res.text();
            let json = null;
            try {
                json = JSON.parse(rawText);
            } catch (_) {
                return { ok: false, reason: 'Apps Script returned non-JSON (check Execute as: Me & Who has access: Anyone)' };
            }
            if (!res.ok || !json || json.ok === false) {
                return { ok: false, reason: (json && json.error) || `HTTP ${res.status}` };
            }
            return { ok: true, emailSent: json.emailSent };
        } catch (err) {
            // Fallback for in-app browsers / privacy blockers blocking reading 302 redirects under CORS
            try {
                await fetch(SHEET_WEBHOOK_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });
                return { ok: true, opaque: true };
            } catch (_) {
                return { ok: false, reason: err && err.message ? err.message : 'Network error' };
            }
        }
    }

    function getDetailsPayload() {
        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        const isPitcher = selectedPass === 'pitcher';
        return {
            timestamp: new Date().toISOString(),
            passId: currentPassId,
            name: document.getElementById('founderName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            startupName: isPitcher ? document.getElementById('startupName').value.trim() : 'Audience Pass',
            stage: isPitcher ? document.getElementById('startupStage').value : 'Audience',
            ideaSummary: isPitcher ? document.getElementById('ideaSummary').value.trim() : 'Audience & Workshop Attendee',
            tier: isPitcher ? 'Founder Pitch Slot' : 'Workshop & Audience Pass',
            amount: 'Free (₹0)',
            payMethod: 'Free Registration',
            payerUpiId: 'N/A (Free)',
            utr: 'Free Entry',
            screenshotBase64: '',
            screenshotMimeType: '',
            status: isPitcher ? 'Confirmed - Free Founder Registration' : 'Confirmed - Free Audience Pass',
            issueDetails: '',
            sendEmail: true
        };
    }

    function openConfirmationAndReset({ passId, tier, startupName, amountLabel, statusLabel, detailsHtml }) {
        document.getElementById('modal-pass-id').textContent = passId;
        const modalTierEl = document.getElementById('modal-tier');
        if (modalTierEl) modalTierEl.textContent = tier;
        document.getElementById('modal-startup').textContent = startupName;
        document.getElementById('modal-amount').textContent = amountLabel;
        document.getElementById('modal-utr').textContent = statusLabel;
        document.getElementById('modal-details').innerHTML = detailsHtml;

        document.getElementById('confirmation-modal').classList.remove('hidden');
        spawnModalConfetti();

        baithakForm.reset();
        currentPassId = null;
        window.updatePricing();
    }

    window.updatePricing = function() {
        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        const isPitcher = selectedPass === 'pitcher';
        const summaryTier = document.getElementById('summary-tier');
        const summaryPrice = document.getElementById('summary-price');
        const step1BtnText = document.getElementById('step1-btn-text');
        const noteTitle = document.getElementById('summary-note-title');
        const noteBody = document.getElementById('summary-note-body');

        const startupNameWrap = document.getElementById('startup-name-field-wrap');
        const founderOnlyFields = document.getElementById('founder-only-fields');
        const emailStartupGrid = document.getElementById('email-startup-grid');
        const startupNameInput = document.getElementById('startupName');
        const ideaSummaryInput = document.getElementById('ideaSummary');

        if (startupNameWrap) startupNameWrap.classList.toggle('hidden', !isPitcher);
        if (founderOnlyFields) founderOnlyFields.classList.toggle('hidden', !isPitcher);
        if (emailStartupGrid) emailStartupGrid.classList.toggle('sm:grid-cols-2', isPitcher);
        if (startupNameInput) startupNameInput.required = isPitcher;
        if (ideaSummaryInput) ideaSummaryInput.required = isPitcher;

        if (isPitcher) {
            if (summaryTier) {
                summaryTier.textContent = 'Founder Pitch Slot';
                summaryTier.className = 'font-bold text-baithak-saffron text-right inline-block';
            }
            if (step1BtnText) step1BtnText.textContent = 'Submit Founder Application (Free)';
            if (noteTitle) noteTitle.textContent = 'Free Founder Application + Confirmation Email';
            if (noteBody) noteBody.textContent = 'Submit your startup details to enter Selection → Interview → Pre-round → Final Panchayat. We\'ll email your Pass ID and event details immediately.';
        } else {
            if (summaryTier) {
                summaryTier.textContent = 'Workshop & Audience Pass';
                summaryTier.className = 'font-bold text-emerald-400 text-right inline-block';
            }
            if (step1BtnText) step1BtnText.textContent = 'Reserve Free Audience Seat';
            if (noteTitle) noteTitle.textContent = 'Free Audience & Workshop Pass + Confirmation Email';
            if (noteBody) noteBody.textContent = 'Enjoy live Founder Showcases, the Skill Karyashala workshop & chai networking. A confirmation email with your Pass ID and venue details will arrive in your inbox.';
        }

        if (summaryPrice) summaryPrice.textContent = 'Free';
        triggerPricePop(summaryPrice);
        triggerPricePop(summaryTier);
    };

    window.preselectTier = function(tier) {
        const radio = document.querySelector(`input[name="passType"][value="${tier}"]`);
        if (radio) {
            radio.checked = true;
            window.updatePricing();
        }
    };

    function spawnModalConfetti() {
        const host = document.getElementById('modal-confetti-host');
        if (!host || prefersReducedMotion) return;
        const colors = ['#FF7722', '#0B1D3A', '#10B981', '#EAB308', '#D9532F'];
        for (let i = 0; i < 18; i++) {
            const dot = document.createElement('span');
            const angle = (Math.PI * 2 * i) / 18 + (Math.random() * 0.3 - 0.15);
            const dist = 42 + Math.random() * 44;
            dot.className = 'confetti-dot';
            dot.style.backgroundColor = colors[i % colors.length];
            dot.style.left = '50%';
            dot.style.top = '50%';
            dot.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
            dot.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist)}px`);
            dot.style.setProperty('--rot', `${Math.round(Math.random() * 240)}deg`);
            host.appendChild(dot);
            setTimeout(() => dot.remove(), 950);
        }
    }

    window.closeModal = function() {
        document.getElementById('confirmation-modal').classList.add('hidden');
    };

    window.openInvestorModal = function() {
        const modal = document.getElementById('investor-modal');
        if (modal) modal.classList.remove('hidden');
    };

    window.closeInvestorModal = function() {
        const modal = document.getElementById('investor-modal');
        if (modal) modal.classList.add('hidden');
    };

    const investorForm = document.getElementById('investor-form');
    if (investorForm) {
        investorForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const submitBtn = document.getElementById('investor-submit-btn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.classList.add('opacity-70');
            }

            const investorPayload = {
                timestamp: new Date().toISOString(),
                passId: '#INV-' + Math.floor(1000 + Math.random() * 9000),
                name: document.getElementById('investorName').value.trim(),
                email: document.getElementById('investorEmail').value.trim(),
                phone: document.getElementById('investorPhone').value.trim(),
                startupName: '-',
                stage: 'Investor / Mentor',
                ideaSummary: 'Guest Panelist / Investor Request',
                tier: 'Guest Panelist / Investor',
                amount: 'Free (₹0)',
                payMethod: 'N/A',
                payerUpiId: '',
                utr: '',
                screenshotBase64: '',
                screenshotMimeType: '',
                status: 'Investor / Panelist Inquiry',
                issueDetails: '',
                sendEmail: false
            };

            const syncResult = await syncToPrivateSheet(investorPayload);

            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-70');
            }

            this.reset();
            window.closeInvestorModal();

            if (!syncResult.ok && syncResult.reason !== 'not_configured') {
                showToast('Could not sync to sheet right now — please email hello@startupbaithak.in.', 'info');
            } else {
                showToast('Investor Panel request noted! Our founding team will reach out within 24 hours.', 'success');
            }
        });
    }

    // Apply ?tier=pitcher or ?tier=attendee query param on page load
    const urlTier = new URLSearchParams(window.location.search).get('tier');
    if (urlTier === 'pitcher' || urlTier === 'attendee') {
        window.preselectTier(urlTier);
    } else {
        window.updatePricing();
    }

    baithakForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        const isPitcher = selectedPass === 'pitcher';
        const requiredFields = isPitcher
            ? ['founderName', 'phone', 'email', 'startupName', 'ideaSummary']
            : ['founderName', 'phone', 'email'];

        for (const id of requiredFields) {
            const field = document.getElementById(id);
            if (field && !field.reportValidity()) {
                return;
            }
        }

        if (!currentPassId) {
            currentPassId = '#SB-' + Math.floor(1000 + Math.random() * 9000);
        }

        const submitBtn = document.getElementById('step1-btn');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-70');
        }

        const payload = getDetailsPayload();
        const syncResult = await syncToPrivateSheet(payload);

        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('opacity-70');
        }

        let statusLabel = syncResult.emailSent === false
            ? 'Confirmed (Email pending)'
            : 'Confirmed • Email Sent';
        if (!syncResult.ok && syncResult.reason !== 'not_configured') {
            statusLabel = `Issue - Our Side (${syncResult.reason})`;
            showToast('Sheet sync error on our side — please share your Pass ID on WhatsApp.', 'info');
        }

        openConfirmationAndReset({
            passId: currentPassId,
            tier: payload.tier,
            startupName: payload.startupName,
            amountLabel: 'Free (₹0)',
            statusLabel: statusLabel,
            detailsHtml: isPitcher
                ? `Shukriya, <strong>${payload.name}</strong>! Your free <strong>Founder Pitch Slot</strong> application for <strong>${payload.startupName}</strong> is confirmed under <strong>${currentPassId}</strong>. Check <strong>${payload.email}</strong> for your confirmation email with full event details &amp; next stages.`
                : `Shukriya, <strong>${payload.name}</strong>! Your free <strong>Workshop &amp; Audience Pass</strong> is confirmed under <strong>${currentPassId}</strong>. Check <strong>${payload.email}</strong> for your confirmation email with venue timing &amp; entry guidelines.`
        });
    });
}
