// =========================================================================
// 1. KONSTANTA & DATA DEFAULT PROYEK
// =========================================================================
const STORAGE_KEY = 'ig_carousel_studio_project_v1';
const MAX_UPLOAD_DIMENSION = 1600;
const AUTOSAVE_DELAY_MS = 350;

const DEFAULT_PROJECT = {
    topTag: 'TECH BENCHMARK',
    handle: '@hmif_lpkia',
    logoUrl: null,
    avatarLetter: 'H',
    caption: `🚀 Laravel versi Rust 18x lebih cepat dari PHP?!\n\nDivisi Akademik × PDD HIMA Teknik Informatika membedah perbandingan performa, efisiensi CPU & RAM, hingga trade-off developer experience-nya!\n\nGeser sampai slide terakhir untuk kesimpulannya 👉\n\n💾 Save postingan ini buat referensi ngoding\n💬 Komen pendapatmu di bawah!\n\n#TeknikInformatika #HIMATIF #Programming #WebDeveloper #Laravel #RustLang #EdukasiIT`,
    slides: [
        {
            id: 's1',
            tabName: '1. Hook Cover',
            flowTag: 'COVER',
            layout: 'hero-stat',
            badge: 'BENCHMARK ALERT',
            headline: 'Laravel resmi punya versi Rust, dan performanya 18x lebih ngebut dari PHP!',
            subtext: 'Di server yang sama: 97 req/detik vs 1.774 req/detik.\nGeser untuk bedah datanya ->',
            imageUrl: null,
            statLabel: 'PERFORMA BENCHMARK',
            statHero: '18.2x FASTER',
            statRightTop: '1.774 RPS (Rust)',
            statRightBottom: '97 RPS (PHP)'
        },
        {
            id: 's2',
            tabName: '2. Kecepatan 18x',
            flowTag: 'SPEED',
            layout: 'bar-compare',
            badge: 'THROUGHPUT TEST',
            headline: 'Adu Kecepatan: Request per Detik (RPS)',
            subtext: 'Diuji pada spesifikasi server & skenario beban trafik yang identik.',
            imageUrl: null,
            bar1Icon: 'RS',
            bar1Name: 'Laravel Rust',
            bar1Metric: '1.774 req/s',
            bar1Percent: 100,
            bar1Badge: '100% (18x)',
            bar2Icon: 'PHP',
            bar2Name: 'Laravel PHP',
            bar2Metric: '97 req/s',
            bar2Percent: 16,
            bar2Badge: '5.4%',
            calloutText: 'Dalam 1 menit, Laravel Rust sanggup melayani 106.440 request vs PHP hanya 5.820 request.'
        },
        {
            id: 's3',
            tabName: '3. Hemat CPU & RAM',
            flowTag: 'RESOURCE',
            layout: 'dual-metrics',
            badge: 'EFISIENSI RESOURCE',
            headline: 'Hemat CPU & RAM = Tagihan Server Turun Drastis',
            subtext: 'Perbandingan konsumsi resource saat menangani beban trafik tinggi:',
            imageUrl: null,
            m1Title: 'BEBAN CPU',
            m1Hero: '4%',
            m1HeroSub: 'Laravel Rust',
            m1Low: '52%',
            m1LowSub: 'Laravel PHP',
            m2Title: 'MEMORI (RAM)',
            m2Hero: '16 MB',
            m2HeroSub: 'Laravel Rust',
            m2Low: '134 MB',
            m2LowSub: 'Laravel PHP',
            calloutText: 'Dampak bisnis: VPS spesifikasi kecil cukup menangani lonjakan trafik tanpa biaya auto-scaling mahal.'
        },
        {
            id: 's4',
            tabName: '4. Realita Developer',
            flowTag: 'TRADEOFF',
            layout: 'tradeoff-list',
            badge: 'REALITA DEVELOPER',
            headline: 'Tapi Tunggu... Ada Harga yang Harus Dibayar',
            subtext: 'Performa tinggi datang dengan kompromi pada Developer Experience (DX):',
            imageUrl: null,
            items: [
                { icon: '01', title: 'Waktu Build & Compile', desc: 'Proses kompilasi ulang saat deploy', rightA: 'Rust: ~3 Menit', rightB: 'PHP: 27 Detik' },
                { icon: '02', title: 'Kurva Belajar Tim', desc: 'Ownership, Borrowing & Strict Types', rightA: 'Rust: Curam', rightB: 'PHP: Cepat' },
                { icon: '03', title: 'Kematangan Package', desc: 'Library siap pakai untuk fitur bisnis', rightA: 'Rust: Bertumbuh', rightB: 'PHP: Matang' }
            ]
        },
        {
            id: 's5',
            tabName: '5. Kesimpulan',
            flowTag: 'CTA',
            layout: 'cta-summary',
            badge: 'KESIMPULAN',
            headline: 'Tim Tetap Setia di PHP atau Siap Migrasi ke Rust?',
            subtext: '',
            imageUrl: null,
            box1Title: 'Pilih Laravel PHP jika:',
            box1Desc: 'Fokus time-to-market cepat, MVP, aplikasi SaaS standar, dan produktivitas tim maksimal.',
            box2Title: 'Lirik Laravel Rust jika:',
            box2Desc: 'Butuh high-throughput API, efisiensi biaya cloud ekstrem, dan konkurensi tinggi.',
            ctaHeadline: 'Tulis pendapatmu di kolom komentar & tag teman backend kamu.'
        }
    ]
};

let project = loadSavedProject();
let activeSlideIndex = 0;
let activeMobileTab = 'preview';
let activeEditorTab = 'slide';
let saveTimer = null;
let pendingConfirmCallback = null;
let stageObserver = null;

const accordionState = {
    text: true,
    layout: false,
    layoutData: true,
    image: false
};

// =========================================================================
// 2. INISIALISASI & RESPONSIVE SCALING (ResizeObserver)
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
    initResizeObserver();
    initGlobalListeners();
    renderAll();
    syncMobileTabUI();
    scaleArtboardToFit();
});

function initResizeObserver() {
    const wrapper = document.getElementById('canvas-stage-wrapper');
    if (!wrapper) return;

    if (typeof ResizeObserver !== 'undefined') {
        stageObserver = new ResizeObserver(() => {
            scaleArtboardToFit();
        });
        stageObserver.observe(wrapper);
    } else {
        window.addEventListener('resize', scaleArtboardToFit);
    }
}

function scaleArtboardToFit() {
    const wrapper = document.getElementById('canvas-stage-wrapper');
    const scaleBox = document.getElementById('artboard-scale-box');
    const artboard = document.getElementById('ig-artboard');
    if (!wrapper || !scaleBox || !artboard) return;

    const styles = window.getComputedStyle(wrapper);
    const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
    const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
    const availW = Math.max(120, wrapper.clientWidth - padX);
    const availH = Math.max(150, wrapper.clientHeight - padY);

    const isDesktop = window.innerWidth >= 1024;
    // Mobile: full width dikurangi padding. Desktop: contain lebar dan tinggi container.
    const scale = isDesktop
        ? Math.min(availW / 1080, availH / 1350)
        : availW / 1080;

    const safeScale = Math.max(0.1, scale);
    scaleBox.style.width = `${1080 * safeScale}px`;
    scaleBox.style.height = `${1350 * safeScale}px`;
    artboard.style.transform = `scale(${safeScale})`;
}

// =========================================================================
// 3. LAYOUT RENDERERS MAP & ARTBOARD RENDERER
// =========================================================================
function clampPercent(value, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(100, Math.max(0, num));
}

function renderHeroStatLayout(slide) {
    let html = `
        <div class="art-card rounded-[24px] p-10 flex items-center justify-between gap-6">
            <div class="space-y-3">
                <div class="font-mono text-[22px] font-bold tracking-wider text-[#94A3B8] uppercase">
                    ${escapeHTML(slide.statLabel || 'PERFORMA BENCHMARK')}
                </div>
                <div class="font-mono text-[60px] font-extrabold text-[#60A5FA] leading-none">
                    ${escapeHTML(slide.statHero || '18.2x FASTER')}
                </div>
            </div>
            <div class="text-right font-mono space-y-2 shrink-0">
                <div class="text-[28px] font-bold text-white">
                    ${escapeHTML(slide.statRightTop || '1.774 RPS')}
                </div>
                <div class="text-[25px] text-[#94A3B8] line-through">
                    ${escapeHTML(slide.statRightBottom || '97 RPS')}
                </div>
            </div>
        </div>
    `;

    if (slide.subtext) {
        html += `
            <p class="text-[29px] text-[#CBD5E1] leading-[1.5] whitespace-pre-line pt-2">
                ${escapeHTML(slide.subtext)}
            </p>
        `;
    }
    return html;
}

function renderBarCompareLayout(slide) {
    const p1 = clampPercent(slide.bar1Percent, 100);
    const p2 = clampPercent(slide.bar2Percent, 16);
    const p1Visual = Math.max(p1, slide.bar1Badge ? 24 : 4);
    const p2Visual = Math.max(p2, 4);

    let html = `
        <div class="art-card rounded-[24px] p-9 space-y-8">
            <div class="space-y-3">
                <div class="flex items-center justify-between gap-4 text-[28px]">
                    <span class="font-bold text-white flex items-center gap-3">
                        ${slide.bar1Icon ? `<span class="inline-flex items-center px-3 py-1 rounded-lg bg-[#1C2A45] border border-[#31456B] font-mono text-[20px] font-bold text-[#93C5FD]">${escapeHTML(slide.bar1Icon)}</span>` : ''}
                        <span>${escapeHTML(slide.bar1Name || 'Opsi A')}</span>
                    </span>
                    <span class="font-mono font-bold text-[#60A5FA] shrink-0">${escapeHTML(slide.bar1Metric || '100%')}</span>
                </div>
                <div class="w-full h-14 rounded-xl bg-[#0B1220] p-1.5 border border-[#243452]">
                    <div class="h-full rounded-lg art-bar-fill flex items-center justify-end px-4 font-mono text-[22px] font-bold text-white whitespace-nowrap" style="width: ${p1Visual}%;">
                        ${escapeHTML(slide.bar1Badge || '')}
                    </div>
                </div>
            </div>

            <div class="space-y-3">
                <div class="flex items-center justify-between gap-4 text-[28px]">
                    <span class="font-bold text-[#CBD5E1] flex items-center gap-3">
                        ${slide.bar2Icon ? `<span class="inline-flex items-center px-3 py-1 rounded-lg bg-[#1C2A45] border border-[#31456B] font-mono text-[20px] font-bold text-[#CBD5E1]">${escapeHTML(slide.bar2Icon)}</span>` : ''}
                        <span>${escapeHTML(slide.bar2Name || 'Opsi B')}</span>
                    </span>
                    <span class="font-mono font-semibold text-[#CBD5E1] shrink-0">${escapeHTML(slide.bar2Metric || '10%')}</span>
                </div>
                <div class="w-full h-14 rounded-xl bg-[#0B1220] flex items-center px-3 gap-4 border border-[#243452]">
                    <div class="h-9 rounded-lg bg-[#475569] shrink-0" style="width: ${p2Visual}%;"></div>
                    <span class="font-mono text-[22px] font-semibold text-[#CBD5E1] whitespace-nowrap">${escapeHTML(slide.bar2Badge || '')}</span>
                </div>
            </div>
        </div>
    `;

    if (slide.calloutText) {
        html += `
            <div class="art-card rounded-[20px] px-8 py-6 text-[26px] text-[#E2E8F0] leading-[1.45]">
                ${escapeHTML(slide.calloutText)}
            </div>
        `;
    }
    return html;
}

function renderDualMetricsLayout(slide) {
    const cards = [
        {
            title: slide.m1Title || 'METRIK 1',
            hero: slide.m1Hero || '4%',
            heroSub: slide.m1HeroSub || '',
            low: slide.m1Low || '52%',
            lowSub: slide.m1LowSub || ''
        },
        {
            title: slide.m2Title || 'METRIK 2',
            hero: slide.m2Hero || '16 MB',
            heroSub: slide.m2HeroSub || '',
            low: slide.m2Low || '134 MB',
            lowSub: slide.m2LowSub || ''
        }
    ];

    let html = `<div class="grid grid-cols-2 gap-6">` + cards.map((card) => `
        <div class="art-card rounded-[24px] p-8 space-y-6">
            <div class="font-mono text-[22px] font-bold tracking-wider text-[#94A3B8] uppercase">
                ${escapeHTML(card.title)}
            </div>
            <div>
                <div class="font-mono text-[68px] font-extrabold text-[#60A5FA] leading-none">
                    ${escapeHTML(card.hero)}
                </div>
                ${card.heroSub ? `<div class="text-[25px] font-bold text-[#6EE7B7] mt-2">${escapeHTML(card.heroSub)}</div>` : ''}
            </div>
            <div class="pt-4 border-t border-[#243452]">
                <div class="font-mono text-[44px] font-bold text-[#E2E8F0] leading-none">
                    ${escapeHTML(card.low)}
                </div>
                ${card.lowSub ? `<div class="text-[23px] text-[#CBD5E1] mt-1.5">${escapeHTML(card.lowSub)}</div>` : ''}
            </div>
        </div>
    `).join('') + `</div>`;

    if (slide.calloutText) {
        html += `
            <div class="art-card rounded-[20px] px-8 py-6 text-[26px] text-[#E2E8F0] leading-[1.45]">
                ${escapeHTML(slide.calloutText)}
            </div>
        `;
    }
    return html;
}

function renderTradeoffListLayout(slide) {
    const items = Array.isArray(slide.items) ? slide.items : [];
    return `<div class="space-y-5">` + items.map((item, idx) => `
        <div class="art-card rounded-[20px] px-8 py-6 flex items-center justify-between gap-4">
            <div class="flex items-start gap-4 min-w-0">
                <span class="inline-flex items-center justify-center min-w-[52px] px-3 py-1.5 rounded-xl bg-[#1C2A45] border border-[#31456B] font-mono text-[22px] font-bold text-[#93C5FD] shrink-0">
                    ${escapeHTML(item.icon || String(idx + 1).padStart(2, '0'))}
                </span>
                <div class="space-y-1.5 min-w-0">
                    <div class="text-[28px] font-bold text-white leading-snug">
                        ${escapeHTML(item.title || '')}
                    </div>
                    <div class="text-[23px] text-[#CBD5E1]">
                        ${escapeHTML(item.desc || '')}
                    </div>
                </div>
            </div>
            <div class="text-right font-mono shrink-0 space-y-1">
                <div class="text-[24px] font-bold text-[#60A5FA]">${escapeHTML(item.rightA || '')}</div>
                <div class="text-[23px] font-bold text-[#6EE7B7]">${escapeHTML(item.rightB || '')}</div>
            </div>
        </div>
    `).join('') + `</div>`;
}

function renderCtaSummaryLayout(slide) {
    return `
        <div class="space-y-5">
            <div class="art-card rounded-[20px] px-8 py-6 space-y-2">
                <div class="text-[28px] font-bold text-white">${escapeHTML(slide.box1Title || '')}</div>
                <div class="text-[25px] text-[#CBD5E1] leading-snug">${escapeHTML(slide.box1Desc || '')}</div>
            </div>
            <div class="art-card rounded-[20px] px-8 py-6 space-y-2">
                <div class="text-[28px] font-bold text-[#93C5FD]">${escapeHTML(slide.box2Title || '')}</div>
                <div class="text-[25px] text-[#CBD5E1] leading-snug">${escapeHTML(slide.box2Desc || '')}</div>
            </div>
            <div class="art-cta-box rounded-[24px] p-8 space-y-6 text-white">
                <div class="text-[30px] font-extrabold leading-snug">
                    ${escapeHTML(slide.ctaHeadline || 'Tulis pendapatmu di kolom komentar.')}
                </div>
                <div class="grid grid-cols-3 gap-3 pt-4 border-t border-white/25 text-[22px] font-semibold">
                    <div>Like postingan</div>
                    <div>Save referensi</div>
                    <div>Share ke tim</div>
                </div>
            </div>
        </div>
    `;
}

function renderMediaCodeLayout(slide) {
    return `
        <div class="rounded-[20px] bg-[#060B16] border-2 border-[#243452] overflow-hidden">
            <div class="bg-[#131E33] px-7 py-4 flex items-center justify-between border-b border-[#243452]">
                <span class="font-mono text-[22px] font-bold text-[#93C5FD]">${escapeHTML(slide.codeLang || 'code.py')}</span>
                <span class="font-mono text-[20px] font-semibold text-[#94A3B8]">SNIPPET</span>
            </div>
            <pre class="p-7 font-mono text-[25px] leading-[1.55] text-[#E2E8F0] whitespace-pre-wrap">${escapeHTML(slide.codeContent || '')}</pre>
        </div>
    `;
}

const LAYOUT_RENDERERS = {
    'hero-stat': renderHeroStatLayout,
    'bar-compare': renderBarCompareLayout,
    'dual-metrics': renderDualMetricsLayout,
    'tradeoff-list': renderTradeoffListLayout,
    'cta-summary': renderCtaSummaryLayout,
    'media-code': renderMediaCodeLayout
};

function buildPaginationDotsHTML(total, currentIdx) {
    const densityClass = total > 18 ? 'art-dots-ultra gap-1.5' : (total > 10 ? 'art-dots-dense gap-2' : 'gap-2.5');
    const dots = project.slides.map((_, idx) => {
        const cls = idx === currentIdx ? 'art-dot art-dot-active' : 'art-dot';
        return `<span class="${cls}"></span>`;
    }).join('');

    return `<div class="flex items-center ${densityClass}">${dots}</div>`;
}

function populateArtboardElement(artboardEl, projectData, slideIdx) {
    if (!artboardEl || !projectData.slides.length) return;

    const slide = projectData.slides[slideIdx] || projectData.slides[0];
    const total = projectData.slides.length;
    const avatarFallback = (projectData.avatarLetter || projectData.handle.replace('@', '')[0] || 'H').toUpperCase();
    const avatarHTML = projectData.logoUrl
        ? `<img src="${projectData.logoUrl}" alt="Logo" class="w-full h-full object-cover">`
        : escapeHTML(avatarFallback);

    let bodyHTML = '';
    if (slide.badge) {
        bodyHTML += `
            <div>
                <span class="art-badge inline-flex items-center px-6 py-2 rounded-full font-mono text-[23px] font-bold tracking-wider uppercase">
                    ${escapeHTML(slide.badge)}
                </span>
            </div>
        `;
    }

    if (slide.headline) {
        const headlineSize = slide.layout === 'hero-stat' ? 'text-[64px]' : 'text-[56px]';
        bodyHTML += `
            <h2 class="${headlineSize} font-extrabold text-white leading-[1.15] tracking-tight">
                ${escapeHTML(slide.headline)}
            </h2>
        `;
    }

    if (slide.subtext && slide.layout !== 'hero-stat') {
        bodyHTML += `
            <p class="text-[28px] text-[#CBD5E1] leading-[1.45] whitespace-pre-line">
                ${escapeHTML(slide.subtext)}
            </p>
        `;
    }

    if (slide.imageUrl) {
        bodyHTML += `
            <div class="w-full rounded-[20px] overflow-hidden border-2 border-[#243452] bg-[#060B16] flex items-center justify-center" style="max-height: 440px;">
                <img src="${slide.imageUrl}" alt="Visual slide" class="w-full h-full object-contain max-h-[440px]">
            </div>
        `;
    }

    const renderer = LAYOUT_RENDERERS[slide.layout] || LAYOUT_RENDERERS['hero-stat'];
    bodyHTML += renderer(slide);

    artboardEl.innerHTML = `
        <div class="flex items-center justify-between shrink-0 z-10">
            <span class="font-mono text-[24px] font-bold tracking-[0.14em] uppercase text-[#60A5FA]">
                ${escapeHTML(projectData.topTag || '')}
            </span>
            <div class="px-6 py-2 rounded-full border-2 border-[#243452] bg-[#131E33] font-mono text-[23px] font-bold text-[#CBD5E1]">
                ${String(slideIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}
            </div>
        </div>

        <div class="art-main-body flex-1 flex flex-col justify-center my-6 space-y-7 z-10">
            ${bodyHTML}
        </div>

        <div class="flex items-center justify-between pt-4 shrink-0 z-10">
            <div class="flex items-center gap-4">
                <div class="w-14 h-14 rounded-full bg-[#2563EB] flex items-center justify-center font-extrabold text-[26px] text-white overflow-hidden shrink-0">
                    ${avatarHTML}
                </div>
                <span class="font-mono text-[25px] font-semibold text-[#CBD5E1]">
                    ${escapeHTML(projectData.handle || '')}
                </span>
            </div>
            ${buildPaginationDotsHTML(total, slideIdx)}
        </div>
    `;
}

function renderArtboardContent() {
    const liveArtboard = document.getElementById('ig-artboard');
    populateArtboardElement(liveArtboard, project, activeSlideIndex);
    checkArtboardOverflow();
}

function checkArtboardOverflow() {
    const liveArtboard = document.getElementById('ig-artboard');
    const previewAlert = document.getElementById('preview-overflow-alert');
    const editorAlert = document.getElementById('editor-overflow-alert');
    if (!liveArtboard || !previewAlert || !editorAlert) return;

    requestAnimationFrame(() => {
        const isOverflowing = liveArtboard.scrollHeight > liveArtboard.clientHeight + 2;
        previewAlert.classList.toggle('hidden', !isOverflowing);
        editorAlert.classList.toggle('hidden', !isOverflowing);
    });
}

// =========================================================================
// 4. FILMSTRIP THUMBNAIL & NAVIGASI SLIDE
// =========================================================================
function renderAll() {
    renderArtboardContent();
    renderFilmstrip();
    renderEditorForm();
    updateCountersAndButtons();
    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderFilmstrip() {
    const container = document.getElementById('carousel-filmstrip');
    if (!container) return;

    container.innerHTML = '';
    project.slides.forEach((slide, idx) => {
        const isActive = idx === activeSlideIndex;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.slideIdx = String(idx);
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.setAttribute('aria-label', `Pilih slide ${idx + 1}: ${slide.tabName || slide.headline || ''}`);
        btn.className = `filmstrip-card ${isActive ? 'is-active' : ''}`;
        btn.onclick = () => selectSlide(idx);

        const frame = document.createElement('div');
        frame.className = 'filmstrip-thumb-frame';

        const miniArtboard = document.createElement('div');
        miniArtboard.className = 'ig-artboard filmstrip-thumb-scale';
        populateArtboardElement(miniArtboard, project, idx);

        frame.appendChild(miniArtboard);

        const label = document.createElement('span');
        label.className = `text-xs font-semibold ${isActive ? 'text-[var(--color-accent-text)]' : 'text-[var(--color-text-secondary)]'}`;
        label.textContent = String(idx + 1).padStart(2, '0');

        btn.appendChild(frame);
        btn.appendChild(label);
        container.appendChild(btn);
    });

    const activeEl = container.querySelector('.filmstrip-card.is-active');
    if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
}

function updateActiveFilmstripThumbnail() {
    const container = document.getElementById('carousel-filmstrip');
    if (!container) return;
    const activeCard = container.querySelector(`[data-slide-idx="${activeSlideIndex}"]`);
    const miniArtboard = activeCard ? activeCard.querySelector('.filmstrip-thumb-scale') : null;
    if (miniArtboard) {
        populateArtboardElement(miniArtboard, project, activeSlideIndex);
    }
}

function updateCountersAndButtons() {
    const total = project.slides.length;
    const current = activeSlideIndex + 1;
    const formatted = `Slide ${String(current).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

    const filmstripCounter = document.getElementById('filmstrip-counter');
    const mobileIndicator = document.getElementById('mobile-slide-indicator');
    const desktopZipLabel = document.getElementById('desktop-menu-zip-label');
    const mobileZipLabel = document.getElementById('mobile-menu-zip-label');

    if (filmstripCounter) filmstripCounter.textContent = formatted;
    if (mobileIndicator) mobileIndicator.textContent = `${current}/${total}`;
    if (desktopZipLabel) desktopZipLabel.textContent = `Download semua (${total})`;
    if (mobileZipLabel) mobileZipLabel.textContent = `Download semua (${total})`;

    const moveLeft = document.getElementById('btn-move-left');
    const moveRight = document.getElementById('btn-move-right');
    const prevBtn = document.getElementById('mobile-btn-prev');
    const nextBtn = document.getElementById('mobile-btn-next');
    const deleteBtn = document.getElementById('btn-delete-slide');

    if (moveLeft) moveLeft.disabled = activeSlideIndex === 0;
    if (moveRight) moveRight.disabled = activeSlideIndex >= total - 1;
    if (prevBtn) prevBtn.disabled = activeSlideIndex === 0;
    if (nextBtn) nextBtn.disabled = activeSlideIndex >= total - 1;
    if (deleteBtn) deleteBtn.disabled = total <= 1;
}

// =========================================================================
// 5. FORM EDITOR & ACCORDION (TANPA RE-RENDER SAAT MENGETIK)
// =========================================================================
function renderEditorForm() {
    const slide = project.slides[activeSlideIndex];
    if (!slide) return;

    document.getElementById('editor-slide-badge').textContent = `Slide #${String(activeSlideIndex + 1).padStart(2, '0')}`;
    document.getElementById('inp-tab-name').value = slide.tabName || '';
    document.getElementById('inp-flow-tag').value = slide.flowTag || '';
    document.getElementById('inp-layout-type').value = slide.layout || 'hero-stat';
    document.getElementById('inp-badge').value = slide.badge || '';
    document.getElementById('inp-headline').value = slide.headline || '';
    document.getElementById('inp-subtext').value = slide.subtext || '';

    const btnRemoveImg = document.getElementById('btn-remove-img');
    if (btnRemoveImg) {
        btnRemoveImg.classList.toggle('hidden', !slide.imageUrl);
    }

    document.getElementById('inp-global-toptag').value = project.topTag || '';
    document.getElementById('inp-global-handle').value = project.handle || '';
    document.getElementById('inp-global-avatar').value = project.avatarLetter || '';
    document.getElementById('inp-ig-caption').value = project.caption || '';

    renderDynamicLayoutFields(slide);
}

function renderDynamicLayoutFields(slide) {
    const dyn = document.getElementById('dynamic-layout-fields');
    if (!dyn) return;

    if (slide.layout === 'hero-stat') {
        dyn.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label for="inp-stat-label" class="studio-label">Label kecil</label>
                    <input id="inp-stat-label" type="text" value="${escapeHTML(slide.statLabel || '')}" oninput="updateSlideField('statLabel', this.value)" class="studio-input">
                </div>
                <div>
                    <label for="inp-stat-hero" class="studio-label">Angka hero</label>
                    <input id="inp-stat-hero" type="text" value="${escapeHTML(slide.statHero || '')}" oninput="updateSlideField('statHero', this.value)" class="studio-input font-semibold">
                </div>
                <div>
                    <label for="inp-stat-top" class="studio-label">Perbandingan atas</label>
                    <input id="inp-stat-top" type="text" value="${escapeHTML(slide.statRightTop || '')}" oninput="updateSlideField('statRightTop', this.value)" class="studio-input">
                </div>
                <div>
                    <label for="inp-stat-bottom" class="studio-label">Perbandingan coret</label>
                    <input id="inp-stat-bottom" type="text" value="${escapeHTML(slide.statRightBottom || '')}" oninput="updateSlideField('statRightBottom', this.value)" class="studio-input">
                </div>
            </div>
        `;
        return;
    }

    if (slide.layout === 'bar-compare') {
        dyn.innerHTML = `
            <div class="space-y-4">
                <div class="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-3">
                    <div class="text-xs font-semibold text-[var(--color-accent-text)]">Bar 1 (Utama)</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label for="inp-bar1-icon" class="studio-label">Tag / Ikon Bar 1</label>
                            <input id="inp-bar1-icon" type="text" value="${escapeHTML(slide.bar1Icon || '')}" oninput="updateSlideField('bar1Icon', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-bar1-name" class="studio-label">Nama Bar 1</label>
                            <input id="inp-bar1-name" type="text" value="${escapeHTML(slide.bar1Name || '')}" oninput="updateSlideField('bar1Name', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-bar1-metric" class="studio-label">Nilai kanan Bar 1</label>
                            <input id="inp-bar1-metric" type="text" value="${escapeHTML(slide.bar1Metric || '')}" oninput="updateSlideField('bar1Metric', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-bar1-badge" class="studio-label">Label dalam Bar 1</label>
                            <input id="inp-bar1-badge" type="text" value="${escapeHTML(slide.bar1Badge || '')}" oninput="updateSlideField('bar1Badge', this.value)" class="studio-input">
                        </div>
                    </div>
                    <div>
                        <label for="inp-bar1-percent" class="studio-label">Lebar Bar 1 (%)</label>
                        <input id="inp-bar1-percent" type="number" min="0" max="100" value="${slide.bar1Percent ?? 100}" oninput="updateSlideField('bar1Percent', this.value)" class="studio-input">
                    </div>
                </div>

                <div class="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-3">
                    <div class="text-xs font-semibold text-[var(--color-text-secondary)]">Bar 2 (Pembanding)</div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label for="inp-bar2-icon" class="studio-label">Tag / Ikon Bar 2</label>
                            <input id="inp-bar2-icon" type="text" value="${escapeHTML(slide.bar2Icon || '')}" oninput="updateSlideField('bar2Icon', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-bar2-name" class="studio-label">Nama Bar 2</label>
                            <input id="inp-bar2-name" type="text" value="${escapeHTML(slide.bar2Name || '')}" oninput="updateSlideField('bar2Name', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-bar2-metric" class="studio-label">Nilai kanan Bar 2</label>
                            <input id="inp-bar2-metric" type="text" value="${escapeHTML(slide.bar2Metric || '')}" oninput="updateSlideField('bar2Metric', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-bar2-badge" class="studio-label">Label samping Bar 2</label>
                            <input id="inp-bar2-badge" type="text" value="${escapeHTML(slide.bar2Badge || '')}" oninput="updateSlideField('bar2Badge', this.value)" class="studio-input">
                        </div>
                    </div>
                    <div>
                        <label for="inp-bar2-percent" class="studio-label">Lebar Bar 2 (%)</label>
                        <input id="inp-bar2-percent" type="number" min="0" max="100" value="${slide.bar2Percent ?? 16}" oninput="updateSlideField('bar2Percent', this.value)" class="studio-input">
                    </div>
                </div>

                <div>
                    <label for="inp-bar-callout" class="studio-label">Catatan insight bawah</label>
                    <textarea id="inp-bar-callout" rows="2" oninput="updateSlideField('calloutText', this.value)" class="studio-textarea">${escapeHTML(slide.calloutText || '')}</textarea>
                </div>
            </div>
        `;
        return;
    }

    if (slide.layout === 'dual-metrics') {
        dyn.innerHTML = `
            <div class="space-y-4">
                <div class="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-3">
                    <div class="text-xs font-semibold text-[var(--color-accent-text)]">Kartu Kiri</div>
                    <div>
                        <label for="inp-m1-title" class="studio-label">Judul kartu 1</label>
                        <input id="inp-m1-title" type="text" value="${escapeHTML(slide.m1Title || '')}" oninput="updateSlideField('m1Title', this.value)" class="studio-input">
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label for="inp-m1-hero" class="studio-label">Angka utama 1</label>
                            <input id="inp-m1-hero" type="text" value="${escapeHTML(slide.m1Hero || '')}" oninput="updateSlideField('m1Hero', this.value)" class="studio-input font-semibold">
                        </div>
                        <div>
                            <label for="inp-m1-herosub" class="studio-label">Label utama 1</label>
                            <input id="inp-m1-herosub" type="text" value="${escapeHTML(slide.m1HeroSub || '')}" oninput="updateSlideField('m1HeroSub', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-m1-low" class="studio-label">Angka pembanding 1</label>
                            <input id="inp-m1-low" type="text" value="${escapeHTML(slide.m1Low || '')}" oninput="updateSlideField('m1Low', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-m1-lowsub" class="studio-label">Label pembanding 1</label>
                            <input id="inp-m1-lowsub" type="text" value="${escapeHTML(slide.m1LowSub || '')}" oninput="updateSlideField('m1LowSub', this.value)" class="studio-input">
                        </div>
                    </div>
                </div>

                <div class="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-3">
                    <div class="text-xs font-semibold text-[var(--color-accent-text)]">Kartu Kanan</div>
                    <div>
                        <label for="inp-m2-title" class="studio-label">Judul kartu 2</label>
                        <input id="inp-m2-title" type="text" value="${escapeHTML(slide.m2Title || '')}" oninput="updateSlideField('m2Title', this.value)" class="studio-input">
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label for="inp-m2-hero" class="studio-label">Angka utama 2</label>
                            <input id="inp-m2-hero" type="text" value="${escapeHTML(slide.m2Hero || '')}" oninput="updateSlideField('m2Hero', this.value)" class="studio-input font-semibold">
                        </div>
                        <div>
                            <label for="inp-m2-herosub" class="studio-label">Label utama 2</label>
                            <input id="inp-m2-herosub" type="text" value="${escapeHTML(slide.m2HeroSub || '')}" oninput="updateSlideField('m2HeroSub', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-m2-low" class="studio-label">Angka pembanding 2</label>
                            <input id="inp-m2-low" type="text" value="${escapeHTML(slide.m2Low || '')}" oninput="updateSlideField('m2Low', this.value)" class="studio-input">
                        </div>
                        <div>
                            <label for="inp-m2-lowsub" class="studio-label">Label pembanding 2</label>
                            <input id="inp-m2-lowsub" type="text" value="${escapeHTML(slide.m2LowSub || '')}" oninput="updateSlideField('m2LowSub', this.value)" class="studio-input">
                        </div>
                    </div>
                </div>

                <div>
                    <label for="inp-dual-callout" class="studio-label">Catatan bawah</label>
                    <textarea id="inp-dual-callout" rows="2" oninput="updateSlideField('calloutText', this.value)" class="studio-textarea">${escapeHTML(slide.calloutText || '')}</textarea>
                </div>
            </div>
        `;
        return;
    }

    if (slide.layout === 'tradeoff-list') {
        const items = Array.isArray(slide.items) ? slide.items : [];
        dyn.innerHTML = items.map((item, i) => `
            <div class="p-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-3">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-[var(--color-accent-text)]">Poin #${i + 1}</span>
                    ${items.length > 1 ? `<button type="button" onclick="removeTradeoffItem(${i})" class="text-xs font-semibold text-[var(--color-danger)] min-h-[44px] px-2">Hapus poin</button>` : ''}
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                        <label for="inp-item-icon-${i}" class="studio-label">Tag / Ikon</label>
                        <input id="inp-item-icon-${i}" type="text" value="${escapeHTML(item.icon || '')}" oninput="updateListItem(${i}, 'icon', this.value)" class="studio-input">
                    </div>
                    <div class="sm:col-span-2">
                        <label for="inp-item-title-${i}" class="studio-label">Judul poin</label>
                        <input id="inp-item-title-${i}" type="text" value="${escapeHTML(item.title || '')}" oninput="updateListItem(${i}, 'title', this.value)" class="studio-input">
                    </div>
                </div>
                <div>
                    <label for="inp-item-desc-${i}" class="studio-label">Deskripsi</label>
                    <input id="inp-item-desc-${i}" type="text" value="${escapeHTML(item.desc || '')}" oninput="updateListItem(${i}, 'desc', this.value)" class="studio-input">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="inp-item-ra-${i}" class="studio-label">Label kanan atas</label>
                        <input id="inp-item-ra-${i}" type="text" value="${escapeHTML(item.rightA || '')}" oninput="updateListItem(${i}, 'rightA', this.value)" class="studio-input">
                    </div>
                    <div>
                        <label for="inp-item-rb-${i}" class="studio-label">Label kanan bawah</label>
                        <input id="inp-item-rb-${i}" type="text" value="${escapeHTML(item.rightB || '')}" oninput="updateListItem(${i}, 'rightB', this.value)" class="studio-input">
                    </div>
                </div>
            </div>
        `).join('') + `
            <button type="button" onclick="addTradeoffItem()" class="studio-btn studio-btn-secondary w-full">
                Tambah poin
            </button>
        `;
        return;
    }

    if (slide.layout === 'cta-summary') {
        dyn.innerHTML = `
            <div class="space-y-3">
                <div>
                    <label for="inp-box1-title" class="studio-label">Judul kotak 1</label>
                    <input id="inp-box1-title" type="text" value="${escapeHTML(slide.box1Title || '')}" oninput="updateSlideField('box1Title', this.value)" class="studio-input">
                </div>
                <div>
                    <label for="inp-box1-desc" class="studio-label">Isi kotak 1</label>
                    <textarea id="inp-box1-desc" rows="2" oninput="updateSlideField('box1Desc', this.value)" class="studio-textarea">${escapeHTML(slide.box1Desc || '')}</textarea>
                </div>
                <div>
                    <label for="inp-box2-title" class="studio-label">Judul kotak 2</label>
                    <input id="inp-box2-title" type="text" value="${escapeHTML(slide.box2Title || '')}" oninput="updateSlideField('box2Title', this.value)" class="studio-input">
                </div>
                <div>
                    <label for="inp-box2-desc" class="studio-label">Isi kotak 2</label>
                    <textarea id="inp-box2-desc" rows="2" oninput="updateSlideField('box2Desc', this.value)" class="studio-textarea">${escapeHTML(slide.box2Desc || '')}</textarea>
                </div>
                <div>
                    <label for="inp-cta-headline" class="studio-label">Teks kotak CTA</label>
                    <input id="inp-cta-headline" type="text" value="${escapeHTML(slide.ctaHeadline || '')}" oninput="updateSlideField('ctaHeadline', this.value)" class="studio-input font-semibold">
                </div>
            </div>
        `;
        return;
    }

    dyn.innerHTML = `
        <div class="space-y-3">
            <div>
                <label for="inp-code-lang" class="studio-label">Nama file / bahasa</label>
                <input id="inp-code-lang" type="text" value="${escapeHTML(slide.codeLang || 'algorithm.py')}" oninput="updateSlideField('codeLang', this.value)" class="studio-input font-mono">
            </div>
            <div>
                <label for="inp-code-content" class="studio-label">Potongan kode</label>
                <textarea id="inp-code-content" rows="6" oninput="updateSlideField('codeContent', this.value)" class="studio-textarea font-mono">${escapeHTML(slide.codeContent || '')}</textarea>
            </div>
        </div>
    `;
}

function toggleAccordion(key) {
    accordionState[key] = !accordionState[key];
    const trigger = document.querySelector(`[data-accordion-toggle="${key}"]`);
    const panel = document.getElementById(`acc-panel-${key}`);
    if (!trigger || !panel) return;

    const expanded = accordionState[key];
    trigger.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    panel.classList.toggle('hidden', !expanded);
}

// =========================================================================
// 6. AKSI INTERAKTIF, UPLOAD GAMBAR (RESIZE <=1600px) & AUTOSAVE
// =========================================================================
function selectSlide(index) {
    if (index < 0 || index >= project.slides.length) return;
    activeSlideIndex = index;
    renderAll();
}

function stepSlide(delta) {
    const nextIdx = activeSlideIndex + delta;
    if (nextIdx >= 0 && nextIdx < project.slides.length) {
        selectSlide(nextIdx);
    }
}

function moveActiveSlide(delta) {
    const targetIdx = activeSlideIndex + delta;
    if (targetIdx < 0 || targetIdx >= project.slides.length) return;

    const [moved] = project.slides.splice(activeSlideIndex, 1);
    project.slides.splice(targetIdx, 0, moved);
    activeSlideIndex = targetIdx;
    renderAll();
    scheduleSave();
    showToast(`Slide dipindah ke posisi ${targetIdx + 1}`);
}

function updateSlideField(key, value) {
    project.slides[activeSlideIndex][key] = value;
    renderArtboardContent();
    updateActiveFilmstripThumbnail();
    scheduleSave();
}

function updateListItem(itemIdx, key, value) {
    const slide = project.slides[activeSlideIndex];
    if (slide.items && slide.items[itemIdx]) {
        slide.items[itemIdx][key] = value;
        renderArtboardContent();
        updateActiveFilmstripThumbnail();
        scheduleSave();
    }
}

function addTradeoffItem() {
    const slide = project.slides[activeSlideIndex];
    if (!Array.isArray(slide.items)) slide.items = [];
    const nextNum = String(slide.items.length + 1).padStart(2, '0');
    slide.items.push({
        icon: nextNum,
        title: `Poin ${nextNum}`,
        desc: 'Deskripsi singkat',
        rightA: 'Opsi A',
        rightB: 'Opsi B'
    });
    renderArtboardContent();
    updateActiveFilmstripThumbnail();
    renderDynamicLayoutFields(slide);
    scheduleSave();
}

function removeTradeoffItem(itemIdx) {
    const slide = project.slides[activeSlideIndex];
    if (!Array.isArray(slide.items) || slide.items.length <= 1) return;
    slide.items.splice(itemIdx, 1);
    renderArtboardContent();
    updateActiveFilmstripThumbnail();
    renderDynamicLayoutFields(slide);
    scheduleSave();
}

function updateGlobalField(key, value) {
    project[key] = value;
    renderArtboardContent();
    renderFilmstrip();
    scheduleSave();
}

function changeSlideLayout(newLayout) {
    const slide = project.slides[activeSlideIndex];
    slide.layout = newLayout;

    if (newLayout === 'tradeoff-list' && !Array.isArray(slide.items)) {
        slide.items = [
            { icon: '01', title: 'Poin Materi Pertama', desc: 'Penjelasan ringkas konsep', rightA: 'Fast', rightB: 'Optimal' },
            { icon: '02', title: 'Poin Materi Kedua', desc: 'Implementasi di project nyata', rightA: 'Clean', rightB: 'Scalable' },
            { icon: '03', title: 'Poin Materi Ketiga', desc: 'Best practice yang disarankan', rightA: 'Aman', rightB: 'Modern' }
        ];
    }
    if (newLayout === 'media-code' && !slide.codeContent) {
        slide.codeLang = 'main.py';
        slide.codeContent = 'def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n    return -1';
    }

    renderArtboardContent();
    updateActiveFilmstripThumbnail();
    renderDynamicLayoutFields(slide);
    scheduleSave();
}

function resizeImageFile(file, maxDimension = MAX_UPLOAD_DIMENSION) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('Format gambar tidak valid'));
            img.onload = () => {
                const maxSide = Math.max(img.width, img.height);
                const ratio = maxSide > maxDimension ? maxDimension / maxSide : 1;
                const width = Math.max(1, Math.round(img.width * ratio));
                const height = Math.max(1, Math.round(img.height * ratio));

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                const dataUrl = canvas.toDataURL('image/webp', 0.86);
                resolve(dataUrl);
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

async function handleSlideImageUpload(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;

    try {
        const resizedDataUrl = await resizeImageFile(file);
        project.slides[activeSlideIndex].imageUrl = resizedDataUrl;
        renderArtboardContent();
        updateActiveFilmstripThumbnail();
        document.getElementById('btn-remove-img').classList.remove('hidden');
        scheduleSave();
        showToast('Gambar slide berhasil dipasang');
    } catch (err) {
        console.error(err);
        showToast('Gagal memproses gambar slide', true);
    }
}

function removeSlideImage() {
    project.slides[activeSlideIndex].imageUrl = null;
    renderArtboardContent();
    updateActiveFilmstripThumbnail();
    document.getElementById('btn-remove-img').classList.add('hidden');
    scheduleSave();
    showToast('Gambar slide dihapus');
}

async function handleLogoUpload(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;

    try {
        const resizedDataUrl = await resizeImageFile(file);
        project.logoUrl = resizedDataUrl;
        renderArtboardContent();
        renderFilmstrip();
        scheduleSave();
        showToast('Logo berhasil dipasang');
    } catch (err) {
        console.error(err);
        showToast('Gagal memproses logo', true);
    }
}

function resetHimaLogo() {
    project.logoUrl = null;
    renderArtboardContent();
    renderFilmstrip();
    scheduleSave();
    showToast('Logo dikembalikan ke default');
}

function addNewSlide() {
    const nextNum = project.slides.length + 1;
    project.slides.push({
        id: 's-' + Date.now(),
        tabName: `${nextNum}. Slide Baru`,
        flowTag: 'MATERI',
        layout: 'media-code',
        badge: `MATERI #${String(nextNum).padStart(2, '0')}`,
        headline: 'Judul Materi Edukasi Baru',
        subtext: 'Tambahkan penjelasan singkat atau unggah gambar/diagram dari Divisi Akademik.',
        imageUrl: null,
        codeLang: 'contoh.js',
        codeContent: 'const himatif = {\n  divisi: ["Akademik", "PDD"],\n  misi: "Berbagi ilmu teknologi bermanfaat"\n};'
    });
    activeSlideIndex = project.slides.length - 1;
    renderAll();
    scheduleSave();
    showToast('Slide baru ditambahkan');
}

function duplicateCurrentSlide() {
    const copy = JSON.parse(JSON.stringify(project.slides[activeSlideIndex]));
    copy.id = 's-' + Date.now();
    copy.tabName = `${copy.tabName} (Copy)`;
    project.slides.splice(activeSlideIndex + 1, 0, copy);
    activeSlideIndex += 1;
    renderAll();
    scheduleSave();
    showToast('Slide berhasil diduplikat');
}

function requestDeleteCurrentSlide() {
    if (project.slides.length <= 1) return;
    const slideNumber = String(activeSlideIndex + 1).padStart(2, '0');
    openConfirmModal(
        `Hapus Slide #${slideNumber}?`,
        'Slide yang dihapus tidak bisa dikembalikan kecuali melalui reset template.',
        () => {
            project.slides.splice(activeSlideIndex, 1);
            if (activeSlideIndex >= project.slides.length) {
                activeSlideIndex = project.slides.length - 1;
            }
            renderAll();
            scheduleSave();
            showToast('Slide dihapus');
        }
    );
}

function requestResetProject() {
    openConfirmModal(
        'Reset semua ke template awal?',
        'Semua perubahan teks, slide tambahan, dan gambar yang diunggah akan diganti kembali ke template default.',
        () => {
            project = JSON.parse(JSON.stringify(DEFAULT_PROJECT));
            activeSlideIndex = 0;
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (err) {
                console.error(err);
            }
            renderAll();
            showToast('Template dikembalikan ke awal');
        }
    );
}

// =========================================================================
// 7. TAB SWITCHING, MENU, MODAL & KEYBOARD SHORTCUTS
// =========================================================================
function switchMobileTab(tab) {
    activeMobileTab = tab;
    syncMobileTabUI();
    if (tab === 'preview') {
        requestAnimationFrame(() => scaleArtboardToFit());
    }
}

function syncMobileTabUI() {
    const previewPane = document.getElementById('preview-pane');
    const editorPanel = document.getElementById('editor-panel');
    const tabPreview = document.getElementById('mobile-tab-preview');
    const tabEdit = document.getElementById('mobile-tab-edit');
    if (!previewPane || !editorPanel || !tabPreview || !tabEdit) return;

    const isPreview = activeMobileTab === 'preview';
    previewPane.classList.toggle('hidden', !isPreview);
    previewPane.classList.add('lg:flex');
    editorPanel.classList.toggle('hidden', isPreview);
    editorPanel.classList.add('lg:block');

    tabPreview.setAttribute('aria-selected', isPreview ? 'true' : 'false');
    tabEdit.setAttribute('aria-selected', isPreview ? 'false' : 'true');

    tabPreview.className = isPreview
        ? 'min-h-[44px] rounded-[6px] text-sm font-semibold bg-[var(--color-accent)] text-white transition'
        : 'min-h-[44px] rounded-[6px] text-sm font-semibold text-[var(--color-text-secondary)] hover:text-white transition';

    tabEdit.className = !isPreview
        ? 'min-h-[44px] rounded-[6px] text-sm font-semibold bg-[var(--color-accent)] text-white transition'
        : 'min-h-[44px] rounded-[6px] text-sm font-semibold text-[var(--color-text-secondary)] hover:text-white transition';
}

function switchEditorTab(tab) {
    activeEditorTab = tab;
    const btnSlide = document.getElementById('etab-slide');
    const btnBrand = document.getElementById('etab-brand');
    const boxSlide = document.getElementById('editor-tab-slide');
    const boxBrand = document.getElementById('editor-tab-brand');

    const isSlide = tab === 'slide';
    btnSlide.setAttribute('aria-selected', isSlide ? 'true' : 'false');
    btnBrand.setAttribute('aria-selected', isSlide ? 'false' : 'true');

    btnSlide.className = isSlide
        ? 'min-h-[44px] rounded-[6px] text-sm font-semibold bg-[var(--color-accent)] text-white transition'
        : 'min-h-[44px] rounded-[6px] text-sm font-semibold text-[var(--color-text-secondary)] hover:text-white transition';

    btnBrand.className = !isSlide
        ? 'min-h-[44px] rounded-[6px] text-sm font-semibold bg-[var(--color-accent)] text-white transition'
        : 'min-h-[44px] rounded-[6px] text-sm font-semibold text-[var(--color-text-secondary)] hover:text-white transition';

    boxSlide.classList.toggle('hidden', !isSlide);
    boxBrand.classList.toggle('hidden', isSlide);
}

function toggleActionMenu(target) {
    const menuId = target === 'desktop' ? 'desktop-action-menu' : 'mobile-action-menu';
    const btnId = target === 'desktop' ? 'btn-desktop-menu' : 'btn-mobile-menu';
    const menu = document.getElementById(menuId);
    const btn = document.getElementById(btnId);
    if (!menu || !btn) return;

    const willOpen = menu.classList.contains('hidden');
    closeActionMenus();
    if (willOpen) {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
    }
}

function closeActionMenus() {
    [
        ['desktop-action-menu', 'btn-desktop-menu'],
        ['mobile-action-menu', 'btn-mobile-menu']
    ].forEach(([menuId, btnId]) => {
        const menu = document.getElementById(menuId);
        const btn = document.getElementById(btnId);
        if (menu) menu.classList.add('hidden');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    });
}

function openConfirmModal(title, message, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('confirm-modal-title').textContent = title;
    document.getElementById('confirm-modal-message').textContent = message;
    pendingConfirmCallback = onConfirm;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.getElementById('confirm-modal-cancel').focus();
}

function closeConfirmModal() {
    const modal = document.getElementById('confirm-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    pendingConfirmCallback = null;
}

function executeConfirmAction() {
    const cb = pendingConfirmCallback;
    closeConfirmModal();
    if (typeof cb === 'function') cb();
}

function initGlobalListeners() {
    document.addEventListener('click', (e) => {
        if (!e.target.closest('#btn-desktop-menu') &&
            !e.target.closest('#desktop-action-menu') &&
            !e.target.closest('#btn-mobile-menu') &&
            !e.target.closest('#mobile-action-menu')) {
            closeActionMenus();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeActionMenus();
            closeConfirmModal();
            return;
        }

        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const modal = document.getElementById('confirm-modal');
        if (modal && !modal.classList.contains('hidden')) return;

        const el = document.activeElement;
        const tag = el ? el.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (el && el.isContentEditable)) {
            return;
        }

        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepSlide(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepSlide(1);
        }
    });
}

// =========================================================================
// 8. COPY CAPTION & OFFSCREEN EXPORT PNG / ZIP
// =========================================================================
async function copyInstagramCaption() {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(project.caption || '');
        } else {
            const textArea = document.createElement('textarea');
            textArea.value = project.caption || '';
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
        showToast('Caption Instagram disalin');
    } catch (err) {
        console.error(err);
        showToast('Gagal menyalin caption', true);
    }
}

async function waitForImages(container) {
    const imgs = Array.from(container.querySelectorAll('img'));
    await Promise.all(imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
        });
    }));
}

async function renderSlideToCanvas(index) {
    const exportArtboard = document.getElementById('export-artboard');
    populateArtboardElement(exportArtboard, project, index);

    if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
    }
    await waitForImages(exportArtboard);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

    const canvas = await html2canvas(exportArtboard, {
        width: 1080,
        height: 1350,
        scale: 1,
        useCORS: true,
        backgroundColor: '#0B1220',
        logging: false
    });

    exportArtboard.innerHTML = '';
    return canvas;
}

async function downloadCurrentSlidePNG() {
    const overlay = document.getElementById('export-overlay');
    const status = document.getElementById('export-status-text');
    status.textContent = `Merender Slide ${activeSlideIndex + 1} (1080 × 1350 px)...`;
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');

    try {
        const canvas = await renderSlideToCanvas(activeSlideIndex);
        const link = document.createElement('a');
        link.download = `IG_Carousel_Slide_${String(activeSlideIndex + 1).padStart(2, '0')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast(`Slide ${activeSlideIndex + 1} berhasil diunduh`);
    } catch (err) {
        console.error(err);
        showToast('Gagal mengunduh slide', true);
    } finally {
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
    }
}

async function downloadAllSlidesZip() {
    const overlay = document.getElementById('export-overlay');
    const status = document.getElementById('export-status-text');
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');

    try {
        const zip = new JSZip();
        const folder = zip.folder('Hasil_Carousel_Instagram_HIMATIF');

        for (let i = 0; i < project.slides.length; i++) {
            status.textContent = `Merender Slide ${i + 1} dari ${project.slides.length}...`;
            const canvas = await renderSlideToCanvas(i);
            const base64 = canvas.toDataURL('image/png').split(',')[1];
            folder.file(`Slide_${String(i + 1).padStart(2, '0')}.png`, base64, { base64: true });
        }

        folder.file('Caption_Instagram.txt', project.caption || '');

        status.textContent = 'Mengemas ke file ZIP...';
        const blob = await zip.generateAsync({ type: 'blob' });
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = `Carousel_HIMATIF_${project.slides.length}_Slides.zip`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

        showToast('Semua slide dan caption berhasil diunduh');
    } catch (err) {
        console.error(err);
        showToast('Gagal membuat ZIP slide', true);
    } finally {
        overlay.classList.add('hidden');
        overlay.classList.remove('flex');
    }
}

// =========================================================================
// 9. LOCALSTORAGE AUTOSAVE & HELPERS
// =========================================================================
function loadSavedProject() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PROJECT));
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.slides) || parsed.slides.length === 0) {
            return JSON.parse(JSON.stringify(DEFAULT_PROJECT));
        }
        return {
            ...JSON.parse(JSON.stringify(DEFAULT_PROJECT)),
            ...parsed
        };
    } catch (err) {
        console.error(err);
        return JSON.parse(JSON.stringify(DEFAULT_PROJECT));
    }
}

function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
        } catch (err) {
            console.error(err);
            showToast('Autosave gagal: kapasitas penyimpanan penuh', true);
        }
    }, AUTOSAVE_DELAY_MS);
}

function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function showToast(msg, isError = false) {
    const box = document.getElementById('toast-box');
    if (!box) return;
    const item = document.createElement('div');
    item.setAttribute('role', 'status');
    item.className = `px-4 py-2.5 rounded-[var(--radius-sm)] text-xs font-semibold border flex items-center gap-2 transition-opacity duration-300 ${
        isError
            ? 'bg-[var(--color-danger-bg)] border-[var(--color-danger-border)] text-[var(--color-danger)]'
            : 'bg-[var(--color-surface-elevated)] border-[var(--color-border-strong)] text-white'
    }`;
    item.innerHTML = `
        <span class="w-2 h-2 rounded-full ${isError ? 'bg-rose-400' : 'bg-[var(--color-accent-text)]'}"></span>
        <span>${escapeHTML(msg)}</span>
    `;
    box.appendChild(item);
    setTimeout(() => {
        item.style.opacity = '0';
        setTimeout(() => item.remove(), 300);
    }, 2600);
}
