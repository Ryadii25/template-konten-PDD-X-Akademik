// =========================================================================
        // 1. DATA STATE UTAMA APLIKASI (Bisa diedit bebas oleh tim PDD)
        // =========================================================================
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
                    badge: 'BENCHMARK ALERT ⚡',
                    headline: 'Laravel resmi punya versi Rust, dan performanya 18x lebih ngebut dari PHP!',
                    subtext: 'Di server yang sama: 97 req/detik vs 1.774 req/detik.\nGeser untuk bedah datanya →',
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
                    badge: 'THROUGHPUT TEST 🚀',
                    headline: 'Adu Kecepatan: Request per Detik (RPS)',
                    subtext: 'Diuji pada spesifikasi server & skenario beban trafik yang identik.',
                    imageUrl: null,
                    bar1Icon: '🦀',
                    bar1Name: 'Laravel Rust',
                    bar1Metric: '1.774 req/s',
                    bar1Percent: 100,
                    bar1Badge: '100% (18x)',
                    bar2Icon: '🐘',
                    bar2Name: 'Laravel PHP',
                    bar2Metric: '97 req/s',
                    bar2Percent: 16,
                    bar2Badge: '5.4%',
                    calloutText: '⚡ Dalam 1 menit, Laravel Rust sanggup melayani 106.440 request vs PHP hanya 5.820 request.'
                },
                {
                    id: 's3',
                    tabName: '3. Hemat CPU & RAM',
                    flowTag: 'RESOURCE',
                    layout: 'dual-metrics',
                    badge: 'EFISIENSI RESOURCE 🔋',
                    headline: 'Hemat CPU & RAM = Tagihan Server Turun Drastis',
                    subtext: 'Perbandingan konsumsi resource saat menangani beban trafik tinggi:',
                    imageUrl: null,
                    m1Title: 'BEBAN CPU',
                    m1Hero: '4%',
                    m1HeroSub: '🦀 Laravel Rust',
                    m1Low: '52%',
                    m1LowSub: '🐘 Laravel PHP',
                    m2Title: 'MEMORI (RAM)',
                    m2Hero: '16 MB',
                    m2HeroSub: '🦀 Laravel Rust',
                    m2Low: '134 MB',
                    m2LowSub: '🐘 Laravel PHP',
                    calloutText: '💡 Dampak Bisnis: VPS spesifikasi kecil pun cukup untuk menangani lonjakan trafik tanpa biaya auto-scaling mahal.'
                },
                {
                    id: 's4',
                    tabName: '4. Realita Developer',
                    flowTag: 'TRADEOFF',
                    layout: 'tradeoff-list',
                    badge: 'REALITA DEVELOPER ⚖️',
                    headline: 'Tapi Tunggu... Ada Harga yang Harus Dibayar',
                    subtext: 'Performa tinggi datang dengan kompromi pada Developer Experience (DX):',
                    imageUrl: null,
                    items: [
                        { icon: '⏱️', title: 'Waktu Build & Compile', desc: 'Proses kompilasi ulang saat deploy', rightA: 'Rust: ~3 Menit', rightB: 'PHP: 27 Detik' },
                        { icon: '🧠', title: 'Kurva Belajar Tim', desc: 'Ownership, Borrowing & Strict Types', rightA: 'Rust: Curam', rightB: 'PHP: Cepat' },
                        { icon: '📦', title: 'Kematangan Package', desc: 'Library siap pakai untuk fitur bisnis', rightA: 'Rust: Bertumbuh', rightB: 'PHP: Matang' }
                    ]
                },
                {
                    id: 's5',
                    tabName: '5. Kesimpulan',
                    flowTag: 'CTA',
                    layout: 'cta-summary',
                    badge: 'KESIMPULAN 🎯',
                    headline: 'Tim Tetap Setia di PHP atau Siap Migrasi ke Rust?',
                    subtext: '',
                    imageUrl: null,
                    box1Title: '🐘 Pilih Laravel PHP jika:',
                    box1Desc: 'Fokus time-to-market cepat, MVP, aplikasi SaaS standar, dan produktivitas tim maksimal.',
                    box2Title: '🦀 Lirik Laravel Rust jika:',
                    box2Desc: 'Butuh high-throughput API, efisiensi biaya cloud ekstrem, dan konkurensi tinggi.',
                    ctaHeadline: '💬 Tulis pendapatmu di kolom komentar & tag teman backend kamu!'
                }
            ]
        };

        let project = JSON.parse(JSON.stringify(DEFAULT_PROJECT));
        let activeSlideIndex = 0;

        // =========================================================================
        // 2. INISIALISASI & RESPONSIVE ARTBOARD SCALING
        // =========================================================================
        window.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
            scaleArtboardToFit();
            renderAll();

            window.addEventListener('resize', scaleArtboardToFit);
        });

        function scaleArtboardToFit() {
            const wrapper = document.getElementById('canvas-stage-wrapper');
            const scaleBox = document.getElementById('artboard-scale-box');
            const artboard = document.getElementById('ig-artboard');
            if (!wrapper || !scaleBox || !artboard) return;

            const maxAvailableWidth = Math.min(wrapper.clientWidth, 460);
            const scale = maxAvailableWidth / 1080;

            scaleBox.style.width = `${1080 * scale}px`;
            scaleBox.style.height = `${1350 * scale}px`;
            artboard.style.transform = `scale(${scale})`;
        }

        // =========================================================================
        // 3. RENDER KESELURUHAN KOMPONEN UI
        // =========================================================================
        function renderAll() {
            renderTopPillTabs();
            renderArtboardContent();
            renderCarouselFlowOverview();
            renderEditorForm();
            updateLabelsCount();
            lucide.createIcons();
        }

        function updateLabelsCount() {
            const count = project.slides.length;
            document.getElementById('btn-download-all-label').textContent = `Download Semua ${count} Slide (PNG / ZIP)`;
            document.getElementById('alur-title').textContent = `PREVIEW ALUR CAROUSEL (${count} SLIDE)`;
        }

        // Render Pill Tabs di Atas Canvas
        function renderTopPillTabs() {
            const container = document.getElementById('slide-pill-tabs');
            container.innerHTML = project.slides.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                const activeClass = 'bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold shadow-md shadow-blue-600/30';
                const inactiveClass = 'text-slate-400 hover:text-sky-200 hover:bg-blue-950/60 font-medium';
                return `
                    <button onclick="selectSlide(${idx})" class="px-4 py-2 rounded-xl text-xs whitespace-nowrap transition shrink-0 ${isActive ? activeClass : inactiveClass}">
                        ${escapeHTML(slide.tabName)}
                    </button>
                `;
            }).join('');
        }

        // Render Preview Alur Carousel di Bawah Canvas
        function renderCarouselFlowOverview() {
            const grid = document.getElementById('carousel-flow-grid');
            grid.innerHTML = project.slides.map((slide, idx) => {
                const isActive = idx === activeSlideIndex;
                const num = String(idx + 1).padStart(2, '0');
                return `
                    <button onclick="selectSlide(${idx})" class="p-2.5 rounded-xl text-left flex flex-col justify-between h-24 transition bg-[#070e20] ${
                        isActive
                            ? 'border-2 border-sky-400 shadow-lg shadow-sky-500/20'
                            : 'border border-blue-900/50 hover:border-blue-600/60 opacity-80 hover:opacity-100'
                    }">
                        <div>
                            <div class="font-mono text-[10px] font-bold ${isActive ? 'text-sky-400' : 'text-slate-500'}">${num}</div>
                            <div class="text-[11px] font-bold text-slate-200 line-clamp-2 leading-tight mt-0.5">
                                ${escapeHTML(slide.headline)}
                            </div>
                        </div>
                        <div class="font-mono text-[9px] font-bold uppercase tracking-wider ${isActive ? 'text-sky-400' : 'text-slate-500'} truncate">
                            ${escapeHTML(slide.flowTag || 'SLIDE')}
                        </div>
                    </button>
                `;
            }).join('');
        }

        // Render Isi Artboard Instagram (1080x1350)
        function renderArtboardContent() {
            const slide = project.slides[activeSlideIndex];
            const total = project.slides.length;

            // Header & Footer Global
            document.getElementById('art-top-tag').textContent = project.topTag;
            document.getElementById('art-page-counter').textContent =
                `${String(activeSlideIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            document.getElementById('art-handle-text').textContent = project.handle;

            const avatarBox = document.getElementById('art-avatar-box');
            if (project.logoUrl) {
                avatarBox.innerHTML = `<img src="${project.logoUrl}" class="w-full h-full object-cover">`;
            } else {
                avatarBox.textContent = (project.handle.replace('@', '')[0] || 'H').toUpperCase();
            }

            // Pagination Dots
            const dotsEl = document.getElementById('art-pagination-dots');
            dotsEl.innerHTML = project.slides.map((_, idx) => {
                if (idx === activeSlideIndex) {
                    return `<span class="w-11 h-3 rounded-full bg-gradient-to-r from-blue-500 to-sky-400 shadow-md shadow-sky-400/50 inline-block"></span>`;
                }
                return `<span class="w-3 h-3 rounded-full bg-slate-600/80 inline-block"></span>`;
            }).join('');

            // Konten Utama Berdasarkan Layout
            const body = document.getElementById('art-main-body');
            let html = '';

            // Badge Pill
            if (slide.badge) {
                html += `
                    <div>
                        <span class="blue-pill-badge inline-flex items-center px-6 py-2.5 rounded-full font-mono text-[23px] font-bold tracking-wider uppercase">
                            ${escapeHTML(slide.badge)}
                        </span>
                    </div>
                `;
            }

            // Judul Utama
            if (slide.headline) {
                const headlineSize = slide.layout === 'hero-stat' ? 'text-[64px]' : 'text-[56px]';
                html += `
                    <h2 class="${headlineSize} font-extrabold text-white leading-[1.15] tracking-tight">
                        ${escapeHTML(slide.headline)}
                    </h2>
                `;
            }

            // Subjudul / Deskripsi Atas
            if (slide.subtext && slide.layout !== 'hero-stat') {
                html += `
                    <p class="text-[28px] text-slate-300 leading-[1.45] whitespace-pre-line">
                        ${escapeHTML(slide.subtext)}
                    </p>
                `;
            }

            // Jika User Mengunggah Gambar ke Slide Ini
            if (slide.imageUrl) {
                html += `
                    <div class="w-full rounded-3xl overflow-hidden border-2 border-sky-400/30 bg-[#070f24] shadow-xl flex items-center justify-center" style="max-height: 440px;">
                        <img src="${slide.imageUrl}" class="w-full h-full object-contain max-h-[440px]">
                    </div>
                `;
            }

            // Blok Visual Spesifik Layout
            if (slide.layout === 'hero-stat') {
                html += `
                    <div class="blue-glass-card rounded-[32px] p-10 flex items-center justify-between gap-6">
                        <div class="space-y-2">
                            <div class="font-mono text-[22px] font-bold tracking-wider text-slate-400 uppercase">
                                ${escapeHTML(slide.statLabel || 'PERFORMA BENCHMARK')}
                            </div>
                            <div class="font-mono text-[56px] font-extrabold text-sky-400 leading-none">
                                ${escapeHTML(slide.statHero || '18.2x FASTER')}
                            </div>
                        </div>
                        <div class="text-right font-mono space-y-2 shrink-0">
                            <div class="text-[28px] font-bold text-white">
                                ${escapeHTML(slide.statRightTop || '1.774 RPS')}
                            </div>
                            <div class="text-[25px] text-slate-500 line-through">
                                ${escapeHTML(slide.statRightBottom || '97 RPS')}
                            </div>
                        </div>
                    </div>
                `;
                if (slide.subtext) {
                    html += `
                        <p class="text-[29px] text-slate-300 leading-[1.5] whitespace-pre-line pt-2">
                            ${escapeHTML(slide.subtext)}
                        </p>
                    `;
                }
            } else if (slide.layout === 'bar-compare') {
                const p1 = Math.min(100, Math.max(10, Number(slide.bar1Percent) || 100));
                const p2 = Math.min(100, Math.max(12, Number(slide.bar2Percent) || 16));
                html += `
                    <div class="blue-glass-card rounded-[32px] p-9 space-y-8">
                        <!-- Bar 1 -->
                        <div class="space-y-3">
                            <div class="flex items-center justify-between text-[28px]">
                                <span class="font-bold text-white flex items-center gap-3">
                                    <span>${escapeHTML(slide.bar1Icon || '🦀')}</span>
                                    <span>${escapeHTML(slide.bar1Name || 'Opsi A')}</span>
                                </span>
                                <span class="font-mono font-bold text-sky-400">${escapeHTML(slide.bar1Metric || '100%')}</span>
                            </div>
                            <div class="w-full h-14 rounded-2xl bg-[#070f24] p-1.5 border border-blue-900/60">
                                <div class="h-full rounded-xl blue-progress-fill flex items-center justify-end px-5 font-mono text-[23px] font-extrabold text-white" style="width: ${p1}%;">
                                    ${escapeHTML(slide.bar1Badge || '')}
                                </div>
                            </div>
                        </div>

                        <!-- Bar 2 -->
                        <div class="space-y-3">
                            <div class="flex items-center justify-between text-[28px]">
                                <span class="font-bold text-slate-300 flex items-center gap-3">
                                    <span>${escapeHTML(slide.bar2Icon || '🐘')}</span>
                                    <span>${escapeHTML(slide.bar2Name || 'Opsi B')}</span>
                                </span>
                                <span class="font-mono font-semibold text-slate-400">${escapeHTML(slide.bar2Metric || '10%')}</span>
                            </div>
                            <div class="w-full h-14 rounded-2xl bg-[#132244] flex items-center px-4 gap-4 border border-blue-900/40">
                                <div class="h-9 rounded-xl bg-slate-500/60 shrink-0" style="width: ${p2}%;"></div>
                                <span class="font-mono text-[23px] font-semibold text-slate-400">${escapeHTML(slide.bar2Badge || '')}</span>
                            </div>
                        </div>
                    </div>
                `;
                if (slide.calloutText) {
                    html += `
                        <div class="rounded-3xl bg-[#0c1a3a] border border-sky-400/25 px-8 py-6 text-[26px] text-slate-200 leading-[1.45]">
                            ${escapeHTML(slide.calloutText)}
                        </div>
                    `;
                }
            } else if (slide.layout === 'dual-metrics') {
                html += `
                    <div class="grid grid-cols-2 gap-6">
                        <div class="blue-glass-card rounded-[32px] p-8 space-y-6">
                            <div class="font-mono text-[22px] font-bold tracking-wider text-slate-400 uppercase">
                                ${escapeHTML(slide.m1Title || 'METRIK 1')}
                            </div>
                            <div>
                                <div class="font-mono text-[68px] font-extrabold text-sky-400 leading-none">
                                    ${escapeHTML(slide.m1Hero || '4%')}
                                </div>
                                <div class="text-[25px] font-bold text-emerald-400 mt-2">
                                    ${escapeHTML(slide.m1HeroSub || '')}
                                </div>
                            </div>
                            <div class="pt-4 border-t border-blue-900/50">
                                <div class="font-mono text-[44px] font-bold text-slate-300 leading-none">
                                    ${escapeHTML(slide.m1Low || '52%')}
                                </div>
                                <div class="text-[23px] text-slate-400 mt-1.5">
                                    ${escapeHTML(slide.m1LowSub || '')}
                                </div>
                            </div>
                        </div>

                        <div class="blue-glass-card rounded-[32px] p-8 space-y-6">
                            <div class="font-mono text-[22px] font-bold tracking-wider text-slate-400 uppercase">
                                ${escapeHTML(slide.m2Title || 'METRIK 2')}
                            </div>
                            <div>
                                <div class="font-mono text-[68px] font-extrabold text-sky-400 leading-none">
                                    ${escapeHTML(slide.m2Hero || '16 MB')}
                                </div>
                                <div class="text-[25px] font-bold text-emerald-400 mt-2">
                                    ${escapeHTML(slide.m2HeroSub || '')}
                                </div>
                            </div>
                            <div class="pt-4 border-t border-blue-900/50">
                                <div class="font-mono text-[44px] font-bold text-slate-300 leading-none">
                                    ${escapeHTML(slide.m2Low || '134 MB')}
                                </div>
                                <div class="text-[23px] text-slate-400 mt-1.5">
                                    ${escapeHTML(slide.m2LowSub || '')}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                if (slide.calloutText) {
                    html += `
                        <div class="rounded-3xl bg-[#0c1a3a] border border-sky-400/25 px-8 py-6 text-[26px] text-slate-200 leading-[1.45]">
                            ${escapeHTML(slide.calloutText)}
                        </div>
                    `;
                }
            } else if (slide.layout === 'tradeoff-list') {
                const items = slide.items || [];
                html += `<div class="space-y-5">` + items.map(item => `
                    <div class="blue-glass-card rounded-[28px] px-8 py-6 flex items-center justify-between gap-4">
                        <div class="space-y-1.5">
                            <div class="text-[28px] font-bold text-white flex items-center gap-3">
                                <span>${escapeHTML(item.icon || '⚡')}</span>
                                <span>${escapeHTML(item.title || '')}</span>
                            </div>
                            <div class="text-[23px] text-slate-400">
                                ${escapeHTML(item.desc || '')}
                            </div>
                        </div>
                        <div class="text-right font-mono shrink-0 space-y-1">
                            <div class="text-[24px] font-bold text-sky-400">${escapeHTML(item.rightA || '')}</div>
                            <div class="text-[23px] font-bold text-emerald-400">${escapeHTML(item.rightB || '')}</div>
                        </div>
                    </div>
                `).join('') + `</div>`;
            } else if (slide.layout === 'cta-summary') {
                html += `
                    <div class="space-y-5">
                        <div class="blue-glass-card rounded-[28px] px-8 py-6 space-y-2">
                            <div class="text-[28px] font-bold text-white">${escapeHTML(slide.box1Title || '')}</div>
                            <div class="text-[25px] text-slate-300 leading-snug">${escapeHTML(slide.box1Desc || '')}</div>
                        </div>
                        <div class="blue-glass-card rounded-[28px] px-8 py-6 space-y-2">
                            <div class="text-[28px] font-bold text-sky-300">${escapeHTML(slide.box2Title || '')}</div>
                            <div class="text-[25px] text-slate-300 leading-snug">${escapeHTML(slide.box2Desc || '')}</div>
                        </div>
                        <div class="blue-cta-box rounded-[32px] p-8 space-y-6 text-white">
                            <div class="text-[30px] font-extrabold leading-snug">
                                ${escapeHTML(slide.ctaHeadline || '💬 Tulis pendapatmu di kolom komentar!')}
                            </div>
                            <div class="grid grid-cols-3 gap-3 pt-2 border-t border-white/25 text-[23px] font-semibold">
                                <div>❤️ Like</div>
                                <div>🔖 Save buat referensi</div>
                                <div>✈️ Share ke tim</div>
                            </div>
                        </div>
                    </div>
                `;
            } else if (slide.layout === 'media-code') {
                html += `
                    <div class="rounded-[28px] bg-[#040a17] border-2 border-sky-400/25 overflow-hidden shadow-2xl">
                        <div class="bg-[#0d1c3d] px-7 py-4 flex items-center justify-between border-b border-blue-900/60">
                            <div class="flex items-center gap-2.5">
                                <span class="w-4 h-4 rounded-full bg-rose-500 inline-block"></span>
                                <span class="w-4 h-4 rounded-full bg-amber-400 inline-block"></span>
                                <span class="w-4 h-4 rounded-full bg-emerald-400 inline-block"></span>
                            </div>
                            <span class="font-mono text-[21px] text-sky-300">${escapeHTML(slide.codeLang || 'code.py')}</span>
                        </div>
                        <pre class="p-7 font-mono text-[25px] leading-[1.55] text-sky-100 whitespace-pre-wrap">${escapeHTML(slide.codeContent || '# Tulis potongan kode materi di sini\ndef hello_himatif():\n    print("Semangat Belajar!")')}</pre>
                    </div>
                `;
            }

            body.innerHTML = html;
        }

        // =========================================================================
        // 4. FORM EDITOR DINAMIS UNTUK TIM PDD
        // =========================================================================
        function renderEditorForm() {
            const slide = project.slides[activeSlideIndex];

            document.getElementById('editor-slide-badge').textContent = `Mengedit Slide #${String(activeSlideIndex + 1).padStart(2, '0')}`;
            document.getElementById('btn-delete-slide').style.display = project.slides.length > 1 ? 'flex' : 'none';

            document.getElementById('inp-tab-name').value = slide.tabName || '';
            document.getElementById('inp-flow-tag').value = slide.flowTag || '';
            document.getElementById('inp-layout-type').value = slide.layout || 'hero-stat';
            document.getElementById('inp-badge').value = slide.badge || '';
            document.getElementById('inp-headline').value = slide.headline || '';
            document.getElementById('inp-subtext').value = slide.subtext || '';

            const btnRemoveImg = document.getElementById('btn-remove-img');
            if (slide.imageUrl) btnRemoveImg.classList.remove('hidden');
            else btnRemoveImg.classList.add('hidden');

            // Global Inputs
            document.getElementById('inp-global-toptag').value = project.topTag || '';
            document.getElementById('inp-global-handle').value = project.handle || '';
            document.getElementById('inp-ig-caption').value = project.caption || '';

            // Dynamic Layout Specific Fields
            const dyn = document.getElementById('dynamic-layout-fields');
            if (slide.layout === 'hero-stat') {
                dyn.innerHTML = `
                    <div class="font-bold text-sky-400">Detail Kartu Statistik Utama</div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-slate-400 mb-1">Label Kecil</label>
                            <input type="text" value="${escapeHTML(slide.statLabel || '')}" oninput="updateSlideField('statLabel', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Angka Highlight Biru</label>
                            <input type="text" value="${escapeHTML(slide.statHero || '')}" oninput="updateSlideField('statHero', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-400 font-bold">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Perbandingan Atas</label>
                            <input type="text" value="${escapeHTML(slide.statRightTop || '')}" oninput="updateSlideField('statRightTop', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Perbandingan Coret</label>
                            <input type="text" value="${escapeHTML(slide.statRightBottom || '')}" oninput="updateSlideField('statRightBottom', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-slate-400">
                        </div>
                    </div>
                `;
            } else if (slide.layout === 'bar-compare') {
                dyn.innerHTML = `
                    <div class="font-bold text-sky-400">Detail Grafik Perbandingan</div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-slate-400 mb-1">Nama Bar 1 (Utama)</label>
                            <input type="text" value="${escapeHTML(slide.bar1Name || '')}" oninput="updateSlideField('bar1Name', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Nilai Kanan Bar 1</label>
                            <input type="text" value="${escapeHTML(slide.bar1Metric || '')}" oninput="updateSlideField('bar1Metric', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-400">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Label Dalam Bar 1</label>
                            <input type="text" value="${escapeHTML(slide.bar1Badge || '')}" oninput="updateSlideField('bar1Badge', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Lebar Bar 1 (%)</label>
                            <input type="number" min="15" max="100" value="${slide.bar1Percent || 100}" oninput="updateSlideField('bar1Percent', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Nama Bar 2</label>
                            <input type="text" value="${escapeHTML(slide.bar2Name || '')}" oninput="updateSlideField('bar2Name', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Nilai Kanan Bar 2</label>
                            <input type="text" value="${escapeHTML(slide.bar2Metric || '')}" oninput="updateSlideField('bar2Metric', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-slate-300">
                        </div>
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Kotak Insight Bawah</label>
                        <textarea rows="2" oninput="updateSlideField('calloutText', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">${escapeHTML(slide.calloutText || '')}</textarea>
                    </div>
                `;
            } else if (slide.layout === 'dual-metrics') {
                dyn.innerHTML = `
                    <div class="font-bold text-sky-400">Detail 2 Kartu Metrik</div>
                    <div class="grid grid-cols-2 gap-2.5">
                        <div>
                            <label class="block text-slate-400 mb-1">Judul Kartu Kiri</label>
                            <input type="text" value="${escapeHTML(slide.m1Title || '')}" oninput="updateSlideField('m1Title', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Angka Utama Kiri</label>
                            <input type="text" value="${escapeHTML(slide.m1Hero || '')}" oninput="updateSlideField('m1Hero', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-400 font-bold">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Judul Kartu Kanan</label>
                            <input type="text" value="${escapeHTML(slide.m2Title || '')}" oninput="updateSlideField('m2Title', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                        </div>
                        <div>
                            <label class="block text-slate-400 mb-1">Angka Utama Kanan</label>
                            <input type="text" value="${escapeHTML(slide.m2Hero || '')}" oninput="updateSlideField('m2Hero', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-400 font-bold">
                        </div>
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Kotak Catatan Bawah</label>
                        <textarea rows="2" oninput="updateSlideField('calloutText', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">${escapeHTML(slide.calloutText || '')}</textarea>
                    </div>
                `;
            } else if (slide.layout === 'tradeoff-list') {
                const items = slide.items || [];
                dyn.innerHTML = `<div class="font-bold text-sky-400">Daftar 3 Poin Materi</div>` + items.map((item, i) => `
                    <div class="p-2.5 rounded-xl bg-[#060c1a] border border-blue-900/40 space-y-2">
                        <div class="grid grid-cols-2 gap-2">
                            <input type="text" value="${escapeHTML(item.title)}" oninput="updateListItem(${i}, 'title', this.value)" placeholder="Judul Poin" class="px-2.5 py-1.5 rounded-lg bg-[#0b1630] border border-blue-900/60 text-white font-semibold">
                            <input type="text" value="${escapeHTML(item.rightA)}" oninput="updateListItem(${i}, 'rightA', this.value)" placeholder="Label Kanan Atas" class="px-2.5 py-1.5 rounded-lg bg-[#0b1630] border border-blue-900/60 text-sky-400 font-mono">
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <input type="text" value="${escapeHTML(item.desc)}" oninput="updateListItem(${i}, 'desc', this.value)" placeholder="Deskripsi" class="px-2.5 py-1.5 rounded-lg bg-[#0b1630] border border-blue-900/60 text-slate-300">
                            <input type="text" value="${escapeHTML(item.rightB)}" oninput="updateListItem(${i}, 'rightB', this.value)" placeholder="Label Kanan Bawah" class="px-2.5 py-1.5 rounded-lg bg-[#0b1630] border border-blue-900/60 text-emerald-400 font-mono">
                        </div>
                    </div>
                `).join('');
            } else if (slide.layout === 'cta-summary') {
                dyn.innerHTML = `
                    <div class="font-bold text-sky-400">Detail Kesimpulan & CTA Biru</div>
                    <div>
                        <label class="block text-slate-400 mb-1">Judul Kotak 1</label>
                        <input type="text" value="${escapeHTML(slide.box1Title || '')}" oninput="updateSlideField('box1Title', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Isi Kotak 1</label>
                        <textarea rows="2" oninput="updateSlideField('box1Desc', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-slate-200">${escapeHTML(slide.box1Desc || '')}</textarea>
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Judul Kotak 2</label>
                        <input type="text" value="${escapeHTML(slide.box2Title || '')}" oninput="updateSlideField('box2Title', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-300">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Isi Kotak 2</label>
                        <textarea rows="2" oninput="updateSlideField('box2Desc', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-slate-200">${escapeHTML(slide.box2Desc || '')}</textarea>
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Teks Kotak CTA Biru</label>
                        <input type="text" value="${escapeHTML(slide.ctaHeadline || '')}" oninput="updateSlideField('ctaHeadline', this.value)" class="w-full px-3 py-2 rounded-xl bg-[#060c1a] border border-blue-900/60 text-white font-bold">
                    </div>
                `;
            } else if (slide.layout === 'media-code') {
                dyn.innerHTML = `
                    <div class="font-bold text-sky-400">Blok Kode Edukasi IT</div>
                    <div>
                        <label class="block text-slate-400 mb-1">Nama File / Bahasa Kode</label>
                        <input type="text" value="${escapeHTML(slide.codeLang || 'algorithm.py')}" oninput="updateSlideField('codeLang', this.value)" class="w-full px-3 py-1.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-300 font-mono">
                    </div>
                    <div>
                        <label class="block text-slate-400 mb-1">Potongan Kode</label>
                        <textarea rows="5" oninput="updateSlideField('codeContent', this.value)" class="w-full p-2.5 rounded-xl bg-[#060c1a] border border-blue-900/60 text-sky-100 font-mono">${escapeHTML(slide.codeContent || '')}</textarea>
                    </div>
                `;
            }
        }

        // =========================================================================
        // 5. AKSI INTERAKTIF: PILIH SLIDE, EDIT FIELD, UPLOAD GAMBAR, TAMBAH/HAPUS
        // =========================================================================
        function selectSlide(index) {
            activeSlideIndex = index;
            renderAll();
        }

        function updateSlideField(key, value) {
            project.slides[activeSlideIndex][key] = value;
            renderTopPillTabs();
            renderArtboardContent();
            renderCarouselFlowOverview();
        }

        function updateListItem(itemIdx, key, value) {
            const slide = project.slides[activeSlideIndex];
            if (slide.items && slide.items[itemIdx]) {
                slide.items[itemIdx][key] = value;
                renderArtboardContent();
            }
        }

        function updateGlobalField(key, value) {
            project[key] = value;
            renderArtboardContent();
        }

        function changeSlideLayout(newLayout) {
            const slide = project.slides[activeSlideIndex];
            slide.layout = newLayout;

            // Pastikan properti default tersedia saat pindah layout
            if (newLayout === 'tradeoff-list' && !slide.items) {
                slide.items = [
                    { icon: '1️⃣', title: 'Poin Materi Pertama', desc: 'Penjelasan ringkas konsep', rightA: 'Fast', rightB: 'Optimal' },
                    { icon: '2️⃣', title: 'Poin Materi Kedua', desc: 'Implementasi di project nyata', rightA: 'Clean', rightB: 'Scalable' },
                    { icon: '3️⃣', title: 'Poin Materi Ketiga', desc: 'Best practice yang disarankan', rightA: 'Aman', rightB: 'Modern' }
                ];
            }
            if (newLayout === 'media-code' && !slide.codeContent) {
                slide.codeLang = 'main.py';
                slide.codeContent = 'def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n    return -1';
            }

            renderArtboardContent();
            renderEditorForm();
        }

        function handleSlideImageUpload(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                project.slides[activeSlideIndex].imageUrl = ev.target.result;
                renderArtboardContent();
                renderEditorForm();
                lucide.createIcons();
                showToast('Gambar berhasil ditambahkan ke slide!');
            };
            reader.readAsDataURL(file);
            e.target.value = '';
        }

        function removeSlideImage() {
            project.slides[activeSlideIndex].imageUrl = null;
            renderArtboardContent();
            renderEditorForm();
            lucide.createIcons();
            showToast('Gambar dihapus dari slide');
        }

        function handleLogoUpload(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                project.logoUrl = ev.target.result;
                renderArtboardContent();
                showToast('Logo HIMA berhasil dipasang!');
            };
            reader.readAsDataURL(file);
            e.target.value = '';
        }

        function resetHimaLogo() {
            project.logoUrl = null;
            renderArtboardContent();
            showToast('Logo dikembalikan ke default');
        }

        function addNewSlide() {
            const nextNum = project.slides.length + 1;
            project.slides.push({
                id: 's-' + Date.now(),
                tabName: `${nextNum}. Slide Baru`,
                flowTag: 'MATERI',
                layout: 'media-code',
                badge: `MATERI #${String(nextNum).padStart(2, '0')} 💡`,
                headline: 'Judul Materi Edukasi Baru',
                subtext: 'Tambahkan penjelasan singkat atau unggah gambar/diagram dari Divisi Akademik.',
                imageUrl: null,
                codeLang: 'contoh.js',
                codeContent: 'const himatif = {\n  divisi: ["Akademik", "PDD"],\n  misi: "Berbagi ilmu teknologi bermanfaat"\n};'
            });
            activeSlideIndex = project.slides.length - 1;
            renderAll();
            showToast('Slide baru ditambahkan');
        }

        function duplicateCurrentSlide() {
            const copy = JSON.parse(JSON.stringify(project.slides[activeSlideIndex]));
            copy.id = 's-' + Date.now();
            copy.tabName = copy.tabName + ' (Copy)';
            project.slides.splice(activeSlideIndex + 1, 0, copy);
            activeSlideIndex += 1;
            renderAll();
            showToast('Slide berhasil diduplikat');
        }

        function deleteCurrentSlide() {
            if (project.slides.length <= 1) return;
            project.slides.splice(activeSlideIndex, 1);
            if (activeSlideIndex >= project.slides.length) {
                activeSlideIndex = project.slides.length - 1;
            }
            renderAll();
            showToast('Slide dihapus');
        }

        function resetToDefaultTemplate() {
            project = JSON.parse(JSON.stringify(DEFAULT_PROJECT));
            activeSlideIndex = 0;
            renderAll();
            showToast('Template dikembalikan ke awal');
        }

        function switchEditorTab(tab) {
            const btnSlide = document.getElementById('etab-slide');
            const btnBrand = document.getElementById('etab-brand');
            const boxSlide = document.getElementById('editor-tab-slide');
            const boxBrand = document.getElementById('editor-tab-brand');

            if (tab === 'slide') {
                btnSlide.className = 'px-2.5 py-1 rounded-lg bg-blue-600 text-white transition';
                btnBrand.className = 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition';
                boxSlide.classList.remove('hidden');
                boxBrand.classList.add('hidden');
            } else {
                btnBrand.className = 'px-2.5 py-1 rounded-lg bg-blue-600 text-white transition';
                btnSlide.className = 'px-2.5 py-1 rounded-lg text-slate-400 hover:text-white transition';
                boxBrand.classList.remove('hidden');
                boxSlide.classList.add('hidden');
            }
        }

        function scrollToEditor() {
            document.getElementById('editor-panel').scrollIntoView({ behavior: 'smooth' });
        }

        // =========================================================================
        // 6. COPY CAPTION & EXPORT PNG / ZIP / FOLDER VSCODE
        // =========================================================================
        function copyInstagramCaption() {
            const textArea = document.createElement('textarea');
            textArea.value = project.caption;
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
                showToast('Caption Instagram berhasil disalin!');
            } catch (err) {
                showToast('Gagal menyalin caption', true);
            }
            document.body.removeChild(textArea);
        }

        async function renderSlideToCanvas(index) {
            const prevIdx = activeSlideIndex;
            activeSlideIndex = index;
            renderArtboardContent();

            const artboard = document.getElementById('ig-artboard');
            const prevTransform = artboard.style.transform;
            artboard.style.transform = 'scale(1)';

            await new Promise(r => setTimeout(r, 90));

            const canvas = await html2canvas(artboard, {
                width: 1080,
                height: 1350,
                scale: 1,
                useCORS: true,
                backgroundColor: '#081021',
                logging: false
            });

            artboard.style.transform = prevTransform;
            activeSlideIndex = prevIdx;
            renderArtboardContent();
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
                showToast(`Slide ${activeSlideIndex + 1} berhasil diunduh!`);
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

                folder.file('Caption_Instagram.txt', project.caption);

                status.textContent = 'Mengemas ke file ZIP...';
                const blob = await zip.generateAsync({ type: 'blob' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = `Carousel_HIMATIF_${project.slides.length}_Slides.zip`;
                link.click();

                showToast('Semua slide & caption berhasil diunduh!');
            } catch (err) {
                console.error(err);
                showToast('Gagal membuat ZIP slide', true);
            } finally {
                overlay.classList.add('hidden');
                overlay.classList.remove('flex');
            }
        }

        // Membuat & Mengunduh Folder Project Terpisah (HTML, CSS, JS) siap buka di VSCode
        async function downloadVSCodeProjectZip() {
            try {
                const zip = new JSZip();
                const root = zip.folder('IG-Carousel-Studio-HIMATIF');

                // 1. Ambil CSS & JS murni dari dokumen aktif
                const cssContent = document.getElementById('custom-app-styles').textContent.trim();
                const jsContent = document.getElementById('main-app-script').textContent.trim();

                // 2. Bangun index.html yang terhubung rapi ke css/style.css dan js/script.js
                const docClone = document.documentElement.cloneNode(true);
                const styleTag = docClone.querySelector('#custom-app-styles');
                if (styleTag) {
                    const linkTag = document.createElement('link');
                    linkTag.setAttribute('rel', 'stylesheet');
                    linkTag.setAttribute('href', 'css/style.css');
                    styleTag.replaceWith(linkTag);
                }
                const scriptTag = docClone.querySelector('#main-app-script');
                if (scriptTag) {
                    const extScript = document.createElement('script');
                    extScript.setAttribute('src', 'js/script.js');
                    scriptTag.replaceWith(extScript);
                }

                const htmlContent = '<!DOCTYPE html>\n' + docClone.outerHTML;

                // 3. Panduan singkat untuk anggota PDD di VSCode
                const readmeContent = `# IG Carousel Studio — HIMA Teknik Informatika

Template web generator konten edukasi Instagram Carousel untuk Divisi PDD & Divisi Akademik.

## Struktur Folder
- \`index.html\` — Halaman utama aplikasi
- \`css/style.css\` — Styling tema biru & layout artboard
- \`js/script.js\` — Logika editor konten, upload gambar, & export PNG/ZIP

## Cara Membuka di VSCode
1. Ekstrak folder ZIP ini.
2. Klik kanan folder \`IG-Carousel-Studio-HIMATIF\` -> **Open with Code** (atau buka melalui menu *File > Open Folder* di VSCode).
3. Klik kanan pada \`index.html\` -> pilih **Open with Live Server** (atau klik dua kali \`index.html\` untuk membukanya langsung di browser).
`;

                root.file('index.html', htmlContent);
                root.folder('css').file('style.css', cssContent);
                root.folder('js').file('script.js', jsContent);
                root.file('README.md', readmeContent);

                const blob = await zip.generateAsync({ type: 'blob' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'IG-Carousel-Studio-HIMATIF-VSCode.zip';
                link.click();

                showToast('Folder VSCode (HTML, CSS, JS) berhasil diunduh!');
            } catch (err) {
                console.error(err);
                showToast('Gagal membuat folder VSCode', true);
            }
        }

        // =========================================================================
        // 7. HELPER FUNCTIONS
        // =========================================================================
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
            const item = document.createElement('div');
            item.className = `px-4 py-2.5 rounded-xl text-xs font-bold shadow-xl border flex items-center gap-2 transition-all duration-300 ${
                isError
                    ? 'bg-rose-950 border-rose-700 text-rose-200'
                    : 'bg-[#0c1a3a] border-sky-400/40 text-white'
            }`;
            item.innerHTML = `
                <span class="w-2 h-2 rounded-full ${isError ? 'bg-rose-400' : 'bg-sky-400'}"></span>
                <span>${escapeHTML(msg)}</span>
            `;
            box.appendChild(item);
            setTimeout(() => {
                item.style.opacity = '0';
                setTimeout(() => item.remove(), 300);
            }, 2600);
        }