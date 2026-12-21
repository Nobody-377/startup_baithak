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

// Registration & Zero-Fee UPI Payment Portal (Register Page)
const baithakForm = document.getElementById('baithak-form');
if (baithakForm) {
    // Official UPI & Private Google Sheet (Excel) Config
    const BAITHAK_UPI_ID = 'rdas96729@okhdfcbank';
    const BAITHAK_PAYEE_NAME = 'Rohit K';
    const BAITHAK_UPI_AID = 'uGICAgMCcoY7Baw';
    // Paste your deployed Google Apps Script Web App URL below (from google-apps-script.gs)
    const SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbxCEyJPNRhbjibzExTE1sFiRbNV_57DzJIbNcV8K0dIsSKnTtyVulaF6bWEor2ZyfB4/exec';

    let currentPassId = null;
    let uploadedScreenshotData = null;
    let isScanningScreenshot = false;

    function resetPayerUpiPrompt() {
        const upiInput = document.getElementById('payerUpiId');
        const upiHelper = document.getElementById('payer-upi-helper');
        const upiBadge = document.getElementById('payer-upi-badge');
        const upiStar = document.getElementById('payer-upi-star');
        const utrBadge = document.getElementById('utr-badge');

        if (upiInput) {
            upiInput.required = false;
            upiInput.classList.remove('border-baithak-saffron', 'border-emerald-500');
        }
        if (upiHelper) {
            upiHelper.className = 'hidden text-[11px] font-semibold mt-1';
            upiHelper.textContent = '';
        }
        if (upiBadge) upiBadge.textContent = '(Auto-detected if visible)';
        if (upiStar) upiStar.classList.add('hidden');
        if (utrBadge) utrBadge.textContent = '(Auto / Optional)';
    }

    function setOcrBanner(tone, text) {
        const banner = document.getElementById('screenshot-ocr-banner');
        if (!banner) return;
        const styles = {
            scanning: 'bg-baithak-navy/5 border-baithak-navy/15 text-baithak-navy',
            valid: 'bg-emerald-50 border-emerald-200 text-emerald-700',
            unclear: 'bg-amber-50 border-amber-200 text-amber-800',
            invalid: 'bg-red-50 border-red-200 text-red-700'
        };
        banner.className = `mt-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border ${styles[tone] || styles.scanning}`;
        banner.textContent = text;
    }

    async function analyzePaymentScreenshot(previewUrl, expectedAmount) {
        if (typeof Tesseract === 'undefined' || typeof Tesseract.recognize !== 'function') {
            return { ocrAvailable: false, verdict: 'manual', payerUpiId: '', utr: '', notes: 'OCR unavailable offline' };
        }

        const result = await Tesseract.recognize(previewUrl, 'eng', {
            logger: m => {
                if (m && m.status === 'recognizing text') {
                    const pct = Math.round((m.progress || 0) * 100);
                    const meta = document.getElementById('screenshot-file-meta');
                    if (meta) meta.textContent = `Scanning screenshot (${pct}%)...`;
                }
            }
        });

        const rawText = (result && result.data && result.data.text) ? result.data.text : '';
        const lowerText = rawText.toLowerCase();

        // Extract UPI handles, ignoring receiver UPI and personal email addresses
        const userEmail = (document.getElementById('email')?.value || '').trim().toLowerCase();
        const emailDomains = new Set(['gmail.com', 'yahoo.com', 'yahoo.in', 'outlook.com', 'hotmail.com', 'icloud.com', 'proton.me', 'protonmail.com']);
        const rawHandles = rawText.match(/[a-zA-Z0-9._-]{2,}@[a-zA-Z0-9.-]{2,}/g) || [];
        const detectedPayerUpi = rawHandles.find(handle => {
            const h = handle.toLowerCase();
            const domain = h.split('@')[1] || '';
            if (h === BAITHAK_UPI_ID.toLowerCase() || h.startsWith('rdas96729')) return false;
            if (h === userEmail || emailDomains.has(domain)) return false;
            // UPI handles rarely end with .com/.org/.net/.in
            if (/\.(com|org|net|in|co\.in|edu)$/i.test(domain)) return false;
            return true;
        }) || '';

        // Extract 12-digit UTR / Ref ID
        const utrMatch = rawText.match(/\b\d{12}\b/);
        const detectedUtr = utrMatch ? utrMatch[0] : '';

        // Score payment authenticity signals
        const paymentKeywords = [
            'paid', 'completed', 'successful', 'success', 'transaction', 'upi', 'utr',
            'google pay', 'gpay', 'phonepe', 'paytm', 'bhim', 'debited', 'sent',
            'payment', 'transfer', 'hdfc', 'icici', 'sbi', 'axis', 'ref'
        ];
        const keywordHits = paymentKeywords.filter(kw => lowerText.includes(kw)).length;
        const hasReceiver = /rohit|rdas96729|okhdfcbank/i.test(rawText);

        // Extract currency-prefixed or decimal amounts (catches ₹1, Rs. 1, Paid 1, 1.00, ₹199, ₹499, etc.)
        const currencyAmounts = [];
        const currRegex = /(?:₹|rs\.?|inr|\bpaid\b|\bsent\b|\bamount\b)\s*[:\-]?\s*([0-9]{1,5}(?:,[0-9]{3})*(?:\.[0-9]{1,2})?)/gi;
        let currMatch;
        while ((currMatch = currRegex.exec(rawText)) !== null) {
            const num = parseFloat(currMatch[1].replace(/,/g, ''));
            if (!Number.isNaN(num) && num > 0) currencyAmounts.push(num);
        }
        const decimalRegex = /\b([0-9]{1,5}\.00)\b/g;
        let decMatch;
        while ((decMatch = decimalRegex.exec(rawText)) !== null) {
            const num = parseFloat(decMatch[1]);
            if (!Number.isNaN(num) && num > 0 && !currencyAmounts.includes(num)) currencyAmounts.push(num);
        }

        const amountRegex = new RegExp(`(?:₹|rs\\.?|inr|\\s|^)${expectedAmount}(?:\\.00)?(?:\\s|$|[^0-9])`, 'i');
        const hasAmount = currencyAmounts.some(v => Math.round(v) === expectedAmount) || amountRegex.test(rawText);
        const wrongAmounts = currencyAmounts.filter(v => Math.round(v) !== expectedAmount);
        const hasUtr = Boolean(detectedUtr);

        let verdict = 'unclear';
        let notes = '';
        let detectedWrongAmount = null;

        if (!hasAmount && wrongAmounts.length > 0 && (keywordHits >= 1 || hasReceiver || hasUtr)) {
            verdict = 'amount_mismatch';
            detectedWrongAmount = wrongAmounts[0];
            notes = `Amount mismatch: screenshot shows ₹${detectedWrongAmount} instead of ₹${expectedAmount}`;
        } else if (keywordHits === 0 && !hasReceiver && !hasAmount && !hasUtr && currencyAmounts.length === 0) {
            verdict = 'invalid';
            notes = 'No payment keywords, amount, receiver, or UTR detected';
        } else if (keywordHits <= 1 && !hasReceiver && !hasUtr && !hasAmount && currencyAmounts.length === 0) {
            verdict = 'invalid';
            notes = 'Insufficient payment proof in image';
        } else if (hasAmount && (hasReceiver || keywordHits >= 2 || hasUtr)) {
            verdict = 'valid';
            notes = `Matched ₹${expectedAmount} (keywords: ${keywordHits}, receiver: ${hasReceiver})`;
        } else {
            verdict = 'unclear';
            const missing = [];
            if (!hasAmount) missing.push(`₹${expectedAmount}`);
            if (!hasReceiver) missing.push('Rohit K / rdas96729');
            notes = `Partial match — missing ${missing.join(' & ') || 'clear details'}`;
        }

        return {
            ocrAvailable: true,
            verdict,
            expectedAmount,
            detectedWrongAmount,
            payerUpiId: detectedPayerUpi,
            utr: detectedUtr,
            notes
        };
    }

    function applyOcrResultToForm(ocr, approxKb) {
        const meta = document.getElementById('screenshot-file-meta');
        const upiInput = document.getElementById('payerUpiId');
        const upiHelper = document.getElementById('payer-upi-helper');
        const upiBadge = document.getElementById('payer-upi-badge');
        const upiStar = document.getElementById('payer-upi-star');
        const utrInput = document.getElementById('upiUtr');
        const utrBadge = document.getElementById('utr-badge');
        const hasIssue = document.getElementById('hasPaymentIssue')?.checked;

        if (meta) meta.textContent = `Ready (${approxKb} KB)`;

        if (ocr.verdict === 'valid') {
            setOcrBanner('valid', `Payment screenshot verified (₹${ocr.expectedAmount} payment detected).`);
        } else if (ocr.verdict === 'amount_mismatch') {
            setOcrBanner('invalid', `Amount mismatch: screenshot shows ₹${ocr.detectedWrongAmount}, but ₹${ocr.expectedAmount} is required for this pass.`);
        } else if (ocr.verdict === 'unclear') {
            setOcrBanner('unclear', `Could not clearly read ₹${ocr.expectedAmount} from screenshot — organizer will verify manually.`);
        } else if (ocr.verdict === 'invalid') {
            setOcrBanner('invalid', 'This does not look like a valid UPI payment screenshot. Please upload your GPay / PhonePe / Paytm receipt.');
        } else {
            setOcrBanner('unclear', 'Auto-scan unavailable offline — please enter your UPI ID manually below.');
        }

        if (ocr.utr && utrInput && !utrInput.value.trim()) {
            utrInput.value = ocr.utr;
            if (utrBadge) utrBadge.textContent = '(Auto-detected ✓)';
        }

        if (ocr.verdict === 'invalid' || ocr.verdict === 'amount_mismatch') {
            resetPayerUpiPrompt();
            return;
        }

        if (ocr.payerUpiId && upiInput) {
            upiInput.value = ocr.payerUpiId;
            upiInput.required = false;
            upiInput.classList.remove('border-baithak-saffron');
            upiInput.classList.add('border-emerald-500');
            if (upiBadge) upiBadge.textContent = '(Auto-detected ✓)';
            if (upiStar) upiStar.classList.add('hidden');
            if (upiHelper) {
                upiHelper.className = 'text-[11px] font-semibold mt-1 text-emerald-600';
                upiHelper.textContent = 'UPI ID auto-detected from your screenshot (you can edit if needed).';
            }
        } else if (upiInput) {
            upiInput.required = !hasIssue;
            upiInput.classList.remove('border-emerald-500');
            upiInput.classList.add('border-baithak-saffron');
            if (upiBadge) upiBadge.textContent = '(Required — not detected)';
            if (upiStar) upiStar.classList.toggle('hidden', Boolean(hasIssue));
            if (upiHelper) {
                upiHelper.className = 'text-[11px] font-semibold mt-1 text-baithak-terracotta';
                upiHelper.textContent = 'Could not detect your UPI ID from the screenshot — please manually enter the UPI ID you paid from.';
            }
        }
    }

    function triggerPricePop(el) {
        if (!el || prefersReducedMotion) return;
        el.classList.remove('price-pop');
        void el.offsetWidth;
        el.classList.add('price-pop');
    }

    function compressScreenshot(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Could not read image file.'));
            reader.onload = () => {
                const img = new Image();
                img.onerror = () => reject(new Error('Invalid image file.'));
                img.onload = () => {
                    const maxWidth = 1000;
                    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.round(img.width * scale);
                    canvas.height = Math.round(img.height * scale);
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
                    const base64 = dataUrl.split(',')[1];
                    resolve({
                        base64: base64,
                        mimeType: 'image/jpeg',
                        previewUrl: dataUrl,
                        approxKb: Math.round((base64.length * 3) / 4 / 1024)
                    });
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    window.handleScreenshotSelect = async function(event) {
        const file = event.target.files && event.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            showToast('Please select an image screenshot (JPG, PNG, WebP).', 'info');
            event.target.value = '';
            return;
        }
        try {
            const compressed = await compressScreenshot(file);
            uploadedScreenshotData = { ...compressed, ocr: null };
            document.getElementById('screenshot-preview-img').src = compressed.previewUrl;
            document.getElementById('screenshot-file-name').textContent = file.name;
            document.getElementById('screenshot-file-meta').textContent = `Scanning screenshot...`;
            document.getElementById('screenshot-dropzone').classList.add('hidden');
            document.getElementById('screenshot-preview-card').classList.remove('hidden');
            setOcrBanner('scanning', 'Scanning screenshot for UPI ID & payment verification...');
            resetPayerUpiPrompt();

            isScanningScreenshot = true;
            const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
            const expectedAmount = selectedPass === 'pitcher' ? 199 : 0;
            const ocrResult = await analyzePaymentScreenshot(compressed.previewUrl, expectedAmount);
            isScanningScreenshot = false;

            if (uploadedScreenshotData && uploadedScreenshotData.previewUrl === compressed.previewUrl) {
                uploadedScreenshotData.ocr = ocrResult;
                applyOcrResultToForm(ocrResult, compressed.approxKb);
            }
        } catch (err) {
            isScanningScreenshot = false;
            showToast(err.message || 'Could not process screenshot.', 'info');
            window.clearScreenshot();
        }
    };

    window.clearScreenshot = function() {
        isScanningScreenshot = false;
        uploadedScreenshotData = null;
        const input = document.getElementById('paymentScreenshot');
        if (input) input.value = '';
        document.getElementById('screenshot-preview-card')?.classList.add('hidden');
        document.getElementById('screenshot-ocr-banner')?.classList.add('hidden');
        document.getElementById('screenshot-dropzone')?.classList.remove('hidden');
        resetPayerUpiPrompt();
    };

    function buildUpiUrl(amount) {
        const formattedAmount = Number(amount).toFixed(2);
        const params = new URLSearchParams({
            pa: BAITHAK_UPI_ID,
            pn: BAITHAK_PAYEE_NAME,
            am: formattedAmount,
            cu: 'INR',
            aid: BAITHAK_UPI_AID
        });
        return `upi://pay?${params.toString()}`;
    }

    function renderQrInto(container, upiUrl, fallbackAmount) {
        if (!container) return;
        if (typeof qrcode === 'function') {
            const qr = qrcode(0, 'M');
            qr.addData(upiUrl);
            qr.make();
            container.innerHTML = qr.createSvgTag({ scalable: true, margin: 2 });
            const svg = container.querySelector('svg');
            if (svg) svg.classList.add('w-full', 'h-full');
        } else {
            container.innerHTML = `<span class="text-[10px] text-baithak-navy font-bold text-center px-1">Pay ₹${fallbackAmount} to ${BAITHAK_UPI_ID}</span>`;
        }
    }

    function renderUpiPaymentDetails(amount) {
        const upiUrl = buildUpiUrl(amount);
        const formattedAmount = `₹${Number(amount).toFixed(2)}`;
        const formQrAmount = document.getElementById('form-qr-amount');
        const formUpiAmount = document.getElementById('form-upi-amount');
        const summaryAmountNote = document.getElementById('summary-qr-amount-note');

        if (formQrAmount) formQrAmount.textContent = formattedAmount;
        if (formUpiAmount) formUpiAmount.textContent = formattedAmount;
        if (summaryAmountNote) summaryAmountNote.innerHTML = `Amount: <strong class="text-white">${formattedAmount}</strong> • Any UPI App`;

        renderQrInto(document.getElementById('upi-qr-box'), upiUrl, amount);
        renderQrInto(document.getElementById('form-qr-box'), upiUrl, amount);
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
            return { ok: true };
        } catch (err) {
            // In-app browsers (WhatsApp/Instagram/Safari) can block reading 302 redirects under CORS; retry no-cors so POST still reaches doPost
            try {
                await fetch(SHEET_WEBHOOK_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify(payload)
                });
                return { ok: true, opaque: true };
            } catch (fallbackErr) {
                return { ok: false, reason: err && err.message ? err.message : 'Network error' };
            }
        }
    }

    function getDetailsPayload(status, issueDetails = '') {
        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        const isFree = selectedPass !== 'pitcher';
        const payMethod = isFree ? 'Free Entry' : (document.querySelector('input[name="payMethod"]:checked')?.value || 'QR Code');
        const amount = isFree ? 'Free (₹0)' : '₹199';
        return {
            timestamp: new Date().toISOString(),
            passId: currentPassId,
            name: document.getElementById('founderName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            startupName: isFree ? 'Audience Pass' : document.getElementById('startupName').value.trim(),
            stage: isFree ? 'Audience' : document.getElementById('startupStage').value,
            ideaSummary: isFree ? 'Audience & Workshop Attendee' : document.getElementById('ideaSummary').value.trim(),
            tier: selectedPass === 'pitcher' ? 'Founder Pitch Slot' : 'Workshop & Audience Pass',
            amount: amount,
            payMethod: payMethod,
            payerUpiId: isFree ? 'N/A (Free)' : (document.getElementById('payerUpiId')?.value.trim() || ''),
            utr: isFree ? 'Free Entry' : (document.getElementById('upiUtr')?.value.trim() || ''),
            screenshotBase64: (!isFree && uploadedScreenshotData) ? uploadedScreenshotData.base64 : '',
            screenshotMimeType: (!isFree && uploadedScreenshotData) ? uploadedScreenshotData.mimeType : '',
            status: status,
            issueDetails: issueDetails
        };
    }

    function openConfirmationAndReset({ passId, startupName, amountLabel, utrLabel, detailsHtml, withConfetti }) {
        document.getElementById('modal-pass-id').textContent = passId;
        document.getElementById('modal-startup').textContent = startupName;
        document.getElementById('modal-amount').textContent = amountLabel;
        document.getElementById('modal-utr').textContent = utrLabel;
        document.getElementById('modal-details').innerHTML = detailsHtml;

        document.getElementById('confirmation-modal').classList.remove('hidden');
        if (withConfetti) spawnModalConfetti();

        baithakForm.reset();
        window.clearScreenshot();
        currentPassId = null;
        document.getElementById('hasPaymentIssue').checked = false;
        window.toggleIssuePanel();
        window.backToDetailsStep();
        window.updatePricing();
    }

    window.proceedToPaymentStep = async function() {
        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        const isPitcher = selectedPass === 'pitcher';
        const detailsFields = isPitcher
            ? ['founderName', 'phone', 'email', 'startupName', 'ideaSummary']
            : ['founderName', 'phone', 'email'];
        for (const id of detailsFields) {
            const field = document.getElementById(id);
            if (field && !field.reportValidity()) {
                return;
            }
        }

        if (!currentPassId) {
            currentPassId = '#SB-' + Math.floor(1000 + Math.random() * 9000);
        }

        if (!isPitcher) {
            const step1Btn = document.getElementById('step1-btn');
            if (step1Btn) {
                step1Btn.disabled = true;
                step1Btn.classList.add('opacity-70');
            }
            const payload = getDetailsPayload('Confirmed - Free Audience Pass');
            const syncResult = await syncToPrivateSheet(payload);
            if (step1Btn) {
                step1Btn.disabled = false;
                step1Btn.classList.remove('opacity-70');
            }

            let statusLabel = 'Free Entry Confirmed';
            if (!syncResult.ok && syncResult.reason !== 'not_configured') {
                statusLabel = `Issue - Our Side (${syncResult.reason})`;
                showToast('Sheet sync error on our side — please share your Pass ID on WhatsApp.', 'info');
            }

            openConfirmationAndReset({
                passId: currentPassId,
                startupName: payload.startupName,
                amountLabel: 'Free (₹0)',
                utrLabel: statusLabel,
                detailsHtml: `Shukriya, <strong>${payload.name}</strong>! Your free seat for <strong>${payload.tier}</strong> has been confirmed under <strong>${currentPassId}</strong>. We'll send your entry QR on WhatsApp.`,
                withConfetti: true
            });
            return;
        }

        const name = document.getElementById('founderName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        document.getElementById('step2-user-preview').textContent = `${name} • ${phone} • ${email}`;

        document.getElementById('step-details').classList.add('hidden');
        document.getElementById('step-payment').classList.remove('hidden');
        document.getElementById('summary-payment-locked').classList.add('hidden');
        document.getElementById('summary-free-note')?.classList.add('hidden');
        document.getElementById('summary-payment-unlocked').classList.remove('hidden');

        const pill1 = document.getElementById('step-pill-1');
        const pill2 = document.getElementById('step-pill-2');
        pill1.className = 'px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold';
        pill2.className = 'px-3 py-1 rounded-full bg-baithak-navy text-white text-xs font-extrabold';

        renderUpiPaymentDetails(199);

        const upiInput = document.getElementById('payerUpiId');
        const hasIssue = document.getElementById('hasPaymentIssue')?.checked;
        if (upiInput && uploadedScreenshotData && uploadedScreenshotData.ocr && !uploadedScreenshotData.ocr.payerUpiId && uploadedScreenshotData.ocr.verdict !== 'invalid' && uploadedScreenshotData.ocr.verdict !== 'amount_mismatch') {
            upiInput.required = !hasIssue;
        }

        const syncResult = await syncToPrivateSheet(getDetailsPayload('Initiated - Awaiting Payment'));
        if (!syncResult.ok && syncResult.reason !== 'not_configured') {
            showToast('Saved locally; sheet sync will retry on final submit.', 'info');
        }
    };

    window.backToDetailsStep = function() {
        const upiInput = document.getElementById('payerUpiId');
        if (upiInput) upiInput.required = false;
        document.getElementById('step-payment').classList.add('hidden');
        document.getElementById('step-details').classList.remove('hidden');
        document.getElementById('summary-payment-unlocked').classList.add('hidden');

        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        document.getElementById('summary-payment-locked')?.classList.toggle('hidden', selectedPass !== 'pitcher');
        document.getElementById('summary-free-note')?.classList.toggle('hidden', selectedPass === 'pitcher');

        const pill1 = document.getElementById('step-pill-1');
        const pill2 = document.getElementById('step-pill-2');
        pill1.className = 'px-3 py-1 rounded-full bg-baithak-navy text-white text-xs font-extrabold';
        pill2.className = 'px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs font-extrabold';
    };

    window.updatePaymentMode = function() {
        const selectedMethod = document.querySelector('input[name="payMethod"]:checked')?.value || 'QR Code';
        const qrPanel = document.getElementById('mode-qr-panel');
        const upiPanel = document.getElementById('mode-upi-panel');

        if (selectedMethod === 'UPI ID') {
            if (qrPanel) qrPanel.classList.add('hidden');
            if (upiPanel) upiPanel.classList.remove('hidden');
        } else {
            if (qrPanel) qrPanel.classList.remove('hidden');
            if (upiPanel) upiPanel.classList.add('hidden');
        }
    };

    function updateSubmitButtonLabel() {
        const selectedPass = document.querySelector('input[name="passType"]:checked')?.value || 'pitcher';
        const amountNum = selectedPass === 'pitcher' ? 199 : 0;
        const hasIssue = document.getElementById('hasPaymentIssue')?.checked;
        const submitBtnText = document.getElementById('submit-btn-text');
        if (!submitBtnText) return;

        if (hasIssue) {
            submitBtnText.textContent = 'Submit Issue & Save Registration';
        } else {
            submitBtnText.textContent = selectedPass === 'pitcher'
                ? `Submit ₹${amountNum} Payment & Lock Pitch Slot`
                : 'Confirm Free Seat';
        }
    }

    window.toggleIssuePanel = function() {
        const hasIssue = document.getElementById('hasPaymentIssue')?.checked;
        const issueFields = document.getElementById('issue-fields');
        const screenshotStar = document.getElementById('screenshot-required-star');
        const upiInput = document.getElementById('payerUpiId');
        const upiStar = document.getElementById('payer-upi-star');

        if (issueFields) issueFields.classList.toggle('hidden', !hasIssue);
        if (screenshotStar) screenshotStar.classList.toggle('hidden', hasIssue);
        if (upiInput && uploadedScreenshotData && uploadedScreenshotData.ocr && !uploadedScreenshotData.ocr.payerUpiId && uploadedScreenshotData.ocr.verdict !== 'invalid' && uploadedScreenshotData.ocr.verdict !== 'amount_mismatch') {
            upiInput.required = !hasIssue;
            if (upiStar) upiStar.classList.toggle('hidden', Boolean(hasIssue));
        }
        updateSubmitButtonLabel();
    };

    window.updatePricing = function() {
        const selectedPass = document.querySelector('input[name="passType"]:checked').value;
        const summaryTier = document.getElementById('summary-tier');
        const summaryPrice = document.getElementById('summary-price');
        const step1BtnText = document.getElementById('step1-btn-text');
        const stepPill2 = document.getElementById('step-pill-2');
        const isPitcher = selectedPass === 'pitcher';
        const amountNum = isPitcher ? 199 : 0;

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
            summaryTier.textContent = 'Founder Pitch Slot';
            summaryPrice.textContent = '₹199';
            if (step1BtnText) step1BtnText.textContent = 'Continue to ₹199 Payment';
            if (stepPill2) stepPill2.textContent = '2. QR / UPI Payment';
            renderUpiPaymentDetails(199);
            window.updatePaymentMode();
        } else {
            summaryTier.textContent = 'Workshop & Audience Pass';
            summaryPrice.textContent = 'Free';
            if (step1BtnText) step1BtnText.textContent = 'Reserve Free Seat';
            if (stepPill2) stepPill2.textContent = '2. Instant Free Entry';
            if (!document.getElementById('step-payment').classList.contains('hidden')) {
                window.backToDetailsStep();
            }
        }

        const isStep1Visible = !document.getElementById('step-details').classList.contains('hidden');
        if (isStep1Visible) {
            document.getElementById('summary-payment-locked')?.classList.toggle('hidden', !isPitcher);
            document.getElementById('summary-free-note')?.classList.toggle('hidden', isPitcher);
        }

        updateSubmitButtonLabel();
        triggerPricePop(summaryPrice);
        triggerPricePop(summaryTier);

        if (isPitcher && uploadedScreenshotData && uploadedScreenshotData.previewUrl && !isScanningScreenshot && (!uploadedScreenshotData.ocr || uploadedScreenshotData.ocr.expectedAmount !== amountNum)) {
            const currentUrl = uploadedScreenshotData.previewUrl;
            const currentKb = uploadedScreenshotData.approxKb;
            isScanningScreenshot = true;
            setOcrBanner('scanning', `Re-checking screenshot for ₹${amountNum}...`);
            analyzePaymentScreenshot(currentUrl, amountNum).then(ocrResult => {
                isScanningScreenshot = false;
                if (uploadedScreenshotData && uploadedScreenshotData.previewUrl === currentUrl) {
                    uploadedScreenshotData.ocr = ocrResult;
                    applyOcrResultToForm(ocrResult, currentKb);
                }
            }).catch(() => {
                isScanningScreenshot = false;
            });
        }
    };

    window.preselectTier = function(tier) {
        const radio = document.querySelector(`input[name="passType"][value="${tier}"]`);
        if (radio) {
            radio.checked = true;
            window.updatePricing();
        }
    };

    window.copyUpiId = function(btnEl) {
        const copyBtn = btnEl || document.getElementById('copy-upi-btn');
        const tempInput = document.createElement('input');
        tempInput.value = BAITHAK_UPI_ID;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand('copy');
            showToast(`UPI ID (${BAITHAK_UPI_ID}) copied to clipboard!`, 'success');
            if (copyBtn) {
                const prevText = copyBtn.textContent;
                copyBtn.textContent = 'Copied ✓';
                setTimeout(() => {
                    copyBtn.textContent = prevText;
                }, 1800);
            }
        } catch (err) {
            showToast('Please copy manually: ' + BAITHAK_UPI_ID, 'info');
        }
        document.body.removeChild(tempInput);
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
                amount: '₹0',
                payMethod: 'N/A',
                payerUpiId: '',
                utr: '',
                screenshotBase64: '',
                screenshotMimeType: '',
                status: 'Investor / Panelist Inquiry',
                issueDetails: ''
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
    const upiTextEl = document.getElementById('upi-id-text');
    if (upiTextEl) upiTextEl.textContent = BAITHAK_UPI_ID;

    baithakForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        if (document.getElementById('step-payment').classList.contains('hidden')) {
            window.proceedToPaymentStep();
            return;
        }

        if (isScanningScreenshot) {
            showToast('Still scanning your screenshot — please wait a second.', 'info');
            return;
        }

        const hasIssue = document.getElementById('hasPaymentIssue').checked;
        const payerUpiId = document.getElementById('payerUpiId').value.trim();
        const ocr = uploadedScreenshotData && uploadedScreenshotData.ocr ? uploadedScreenshotData.ocr : null;

        if (!hasIssue && !uploadedScreenshotData) {
            showToast('Please upload your UPI payment screenshot first.', 'info');
            document.getElementById('screenshot-dropzone').scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        if (!hasIssue && ocr && ocr.verdict === 'amount_mismatch') {
            showToast(`Screenshot shows ₹${ocr.detectedWrongAmount}, but ₹${ocr.expectedAmount} is required for this pass.`, 'info');
            document.getElementById('screenshot-ocr-banner')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        if (!hasIssue && ocr && ocr.verdict === 'invalid') {
            showToast('Screenshot does not look like a valid UPI payment. Please upload a real GPay/PhonePe/Paytm receipt.', 'info');
            document.getElementById('screenshot-ocr-banner')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        if (!hasIssue && ocr && !ocr.payerUpiId && !payerUpiId) {
            showToast('We could not detect your UPI ID from the screenshot. Please enter the UPI ID you paid from.', 'info');
            document.getElementById('payerUpiId').focus();
            return;
        }

        if (payerUpiId && !payerUpiId.includes('@')) {
            showToast('Please enter a valid UPI ID (must include @, e.g., ankit@okicici).', 'info');
            document.getElementById('payerUpiId').focus();
            return;
        }

        const issueReason = document.getElementById('issueReason').value;
        const issueNote = document.getElementById('issueNote').value.trim();
        let issueDetails = hasIssue ? `${issueReason}${issueNote ? ' — ' + issueNote : ''}` : '';
        let status = 'Paid - Screenshot Uploaded';

        if (hasIssue) {
            status = 'Issue - Payer Side';
            if (ocr && ocr.verdict === 'amount_mismatch') {
                status = `Issue - Amount Mismatch (₹${ocr.detectedWrongAmount} vs ₹${ocr.expectedAmount})`;
                issueDetails = `${issueDetails} [${ocr.notes}]`;
            } else if (ocr && ocr.verdict === 'invalid') {
                issueDetails = `${issueDetails} [OCR flagged screenshot invalid]`;
            }
        } else if (ocr) {
            if (ocr.verdict === 'valid') {
                status = 'Paid - Auto-Checked (Likely Valid)';
            } else if (ocr.verdict === 'unclear') {
                status = 'Paid - Needs Manual Check';
                issueDetails = ocr.notes;
            } else {
                status = 'Paid - Manual Check (OCR Offline)';
                issueDetails = ocr.notes;
            }
        }

        if (!currentPassId) {
            currentPassId = '#SB-' + Math.floor(1000 + Math.random() * 9000);
        }

        const submitBtn = document.getElementById('final-submit-btn');
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-70');

        const payload = getDetailsPayload(status, issueDetails);
        const syncResult = await syncToPrivateSheet(payload);

        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-70');

        let finalStatusLabel = hasIssue
            ? 'Issue Logged (Payer Side)'
            : (payload.utr ? `Screenshot + UTR: ${payload.utr}` : 'Screenshot Uploaded');
        if (!syncResult.ok && syncResult.reason !== 'not_configured') {
            finalStatusLabel = `Issue - Our Side (${syncResult.reason})`;
            showToast('Sheet sync error on our side — please share your Pass ID on WhatsApp.', 'info');
        }

        openConfirmationAndReset({
            passId: currentPassId,
            startupName: payload.startupName,
            amountLabel: `${payload.amount} (${payload.payMethod})`,
            utrLabel: finalStatusLabel,
            detailsHtml: hasIssue
                ? `Shukriya, <strong>${payload.name}</strong>. Your payment issue (<strong>${issueReason}</strong>) has been logged under <strong>${currentPassId}</strong>. Our team will review and reach out.`
                : `Shukriya, <strong>${payload.name}</strong>! Your payment screenshot for <strong>${payload.tier}</strong> has been received under <strong>${currentPassId}</strong>. Once verified, we'll send your entry QR on WhatsApp.`,
            withConfetti: !hasIssue
        });
    });
}
