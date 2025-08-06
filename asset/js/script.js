AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50,
    delay: 100
});

let currentMateriIndex = 0;

const moodData = {
    semangat: {
        desc: "Luar biasa! Semangat tinggi kamu akan membantu dalam pembelajaran advanced. Mari fokus pada strategi scaling dan leadership bisnis!",
        materi: "Advanced Business Strategy & Leadership",
        icon: "fas fa-fire"
    },
    santai: {
        desc: "Perfect! Mood santai sangat cocok untuk pembelajaran fundamental. Mari mulai dengan dasar-dasar bisnis yang solid.",
        materi: "Fundamental Bisnis & Mindset Entrepreneur",
        icon: "fas fa-coffee"
    },
    bingung: {
        desc: "Tidak apa-apa, setiap entrepreneur pernah mengalami fase ini. Mari mulai dengan panduan step-by-step yang mudah diikuti.",
        materi: "Panduan Lengkap: Dari Ide ke Eksekusi",
        icon: "fas fa-question"
    },
    fokus: {
        desc: "Mantap! Fokus tinggi akan memaksimalkan hasil pembelajaran. Saatnya deep dive ke analisis dan strategi detail.",
        materi: "Deep Dive Analytics & Strategic Planning",
        icon: "fas fa-crosshairs"
    },
    optimis: {
        desc: "Mindset optimis adalah asset terbesar entrepreneur! Mari belajar cara membangun brand yang kuat dan memorable.",
        materi: "Brand Building & Customer Experience",
        icon: "fas fa-star"
    },
    serius: {
        desc: "Komitmen tinggi adalah kunci sukses! Saatnya menguasai financial planning dan business model yang profitable.",
        materi: "Financial Mastery & Business Modeling",
        icon: "fas fa-briefcase"
    }
};

const kisahSuksesData = {
    'bu-darmi': {
        nama: 'Bu Darmi Suharto',
        lokasi: 'Yogyakarta • Indonesia',
        kategori: 'Kuliner Bakso',
        avatar: 'https://akcdn.detik.net.id/community/media/visual/2022/04/04/bakso-malang-17_43.jpeg?w=650&q=90',
        peningkatan: '300% Peningkatan Omset',
        tahun: 'Mulai 2017',
        deskripsi: 'Dari warung pinggir jalan dengan gerobak sederhana, Bu Darmi kini memiliki 2 outlet dan menjadi salah satu bakso paling terkenal di Yogyakarta. Resep turun temurun dari almarhum suami dikombinasikan dengan strategi digital marketing modern membuatnya viral di GoFood dan media sosial.',
        tantangan: [
            'Modal sangat terbatas sebagai ibu rumah tangga',
            'Persaingan ketat dengan warung bakso lainnya',
            'Kesulitan beradaptasi dengan teknologi digital',
            'Manajemen stok dan bahan baku yang tidak stabil',
            'Mempertahankan cita rasa autentik saat scaling up'
        ],
        solusi: [
            {
                title: 'Branding Konsisten',
                desc: 'Membangun identitas "Bakso Legendaris Bu Darmi"',
                icon: 'fas fa-award'
            },
            {
                title: 'GoFood Optimization',
                desc: 'Foto produk menarik dan deskripsi yang engaging',
                icon: 'fas fa-motorcycle'
            },
            {
                title: 'Pelayanan Cepat',
                desc: 'Sistem antrian dan persiapan yang efisien',
                icon: 'fas fa-clock'
            },
            {
                title: 'Media Sosial',
                desc: 'Aktif di Instagram dan TikTok untuk viral marketing',
                icon: 'fas fa-share-alt'
            }
        ],
        hasil: [
            {
                angka: '2',
                label: 'Outlet Fisik',
                icon: 'fas fa-store'
            },
            {
                angka: '1000+',
                label: 'Order/Hari',
                icon: 'fas fa-shopping-cart'
            },
            {
                angka: '4.8★',
                label: 'Rating GoFood',
                icon: 'fas fa-star'
            },
            {
                angka: '50M+',
                label: 'Omset/Bulan',
                icon: 'fas fa-chart-line'
            }
        ],
        quote: 'Dari jualan rumahan hingga GoFood terkenal. Kuncinya: branding yang konsisten dan pelayanan cepat, terutama untuk pesanan online. Yang terpenting, jangan pernah mengorbankan rasa demi kuantitas.',
        tips: [
            'Jaga konsistensi rasa meskipun sudah terkenal',
            'Manfaatkan platform online untuk jangkauan yang lebih luas',
            'Investasi di packaging yang menarik untuk delivery',
            'Dengarkan feedback customer dan terus perbaiki layanan'
        ]
    },
    'mas-fikri': {
        nama: 'Mas Fikri Ramadhani',
        lokasi: 'Jakarta • Indonesia',
        kategori: 'Jasa Laundry',
        avatar: 'assets/img/mas fikri.png',
        peningkatan: '400% Peningkatan Omset',
        tahun: 'Mulai 2019',
        deskripsi: 'Berawal dari 1 mesin cuci bekas dan modal Rp 5 juta, Mas Fikri kini memiliki 4 cabang laundry dengan sistem franchise sendiri. Perjalanannya dimulai saat PHK dari perusahaan swasta pada 2019. Dengan tekad kuat dan strategi yang tepat, bisnisnya berkembang pesat bahkan di masa pandemi.',
        tantangan: [
            'Modal terbatas saat memulai usaha',
            'Persaingan ketat dengan laundry established',
            'Susah mencari lokasi strategis dengan harga terjangkau',
            'Kesulitan membangun trust pelanggan baru',
            'Manajemen karyawan dan operasional'
        ],
        solusi: [
            {
                title: 'Sistem Pelayanan Standar',
                desc: 'Membuat SOP lengkap untuk semua proses',
                icon: 'fas fa-cogs'
            },
            {
                title: 'Aplikasi Mobile',
                desc: 'Digitalisasi pemesanan dan tracking',
                icon: 'fas fa-mobile-alt'
            },
            {
                title: 'Pelatihan Berkala',
                desc: 'Training rutin untuk semua karyawan',
                icon: 'fas fa-graduation-cap'
            },
            {
                title: 'Layanan Antar-Jemput',
                desc: 'Memberikan kemudahan ekstra pelanggan',
                icon: 'fas fa-motorcycle'
            }
        ],
        hasil: [
            {
                angka: '4',
                label: 'Cabang Aktif',
                icon: 'fas fa-store'
            },
            {
                angka: '500+',
                label: 'Pelanggan Tetap',
                icon: 'fas fa-users'
            },
            {
                angka: '15',
                label: 'Karyawan',
                icon: 'fas fa-user-tie'
            },
            {
                angka: '2M+',
                label: 'Omset/Bulan',
                icon: 'fas fa-chart-line'
            }
        ],
        quote: 'Kunci sukses laundry bukan cuma soal cuci bersih, tapi gimana kita kasih experience yang memorable buat customer. Dari pelayanan ramah, sistem tracking yang clear, sampai garansi kualitas.',
        tips: [
            'Fokus pada standarisasi proses sejak awal',
            'Investasi di teknologi untuk efisiensi operasional',
            'Bangun hubungan personal dengan pelanggan',
            'Jangan takut untuk ekspansi kalau sistem sudah solid'
        ]
    },
    'mbak-siti': {
        nama: 'Mbak Siti Aminah',
        lokasi: 'Bandung • Indonesia',
        kategori: 'Fashion Hijab',
        avatar: 'assets/img/mbak siti.png',
        peningkatan: '600% Peningkatan Penjualan',
        tahun: 'Mulai 2018',
        deskripsi: 'Dari hobi menjahit di rumah menjadi brand hijab handmade yang diekspor ke Malaysia dan Singapura. Mbak Siti memulai dengan modal Rp 2 juta dan 1 mesin jahit warisan ibunya. Kini produknya telah terjual di berbagai negara ASEAN dengan omset puluhan juta per bulan.',
        tantangan: [
            'Keterbatasan modal untuk bahan baku berkualitas',
            'Kompetisi dengan produk hijab mass production',
            'Kesulitan dalam marketing dan branding',
            'Manajemen waktu antara produksi dan pemasaran',
            'Ekspansi ke pasar internasional'
        ],
        solusi: [
            {
                title: 'Keunikan Handmade',
                desc: 'Fokus pada kualitas dan detail eksklusif',
                icon: 'fas fa-hand-sparkles'
            },
            {
                title: 'Instagram Marketing',
                desc: 'Konten konsisten dan engaging',
                icon: 'fab fa-instagram'
            },
            {
                title: 'Marketplace Global',
                desc: 'Bergabung dengan platform internasional',
                icon: 'fas fa-globe'
            },
            {
                title: 'Kolaborasi Influencer',
                desc: 'Partnership dengan hijab influencer',
                icon: 'fas fa-handshake'
            }
        ],
        hasil: [
            {
                angka: '3',
                label: 'Negara Ekspor',
                icon: 'fas fa-flag'
            },
            {
                angka: '1000+',
                label: 'Produk Terjual',
                icon: 'fas fa-shopping-bag'
            },
            {
                angka: '50K+',
                label: 'Followers IG',
                icon: 'fab fa-instagram'
            },
            {
                angka: '25M+',
                label: 'Omset/Bulan',
                icon: 'fas fa-money-bill-wave'
            }
        ],
        quote: 'Handmade itu bukan cuma soal dibuat tangan, tapi soal jiwa dan cinta yang kita tuangkan di setiap jahitan. Customer bisa merasakan perbedaannya, makanya mereka willing to pay premium.',
        tips: [
            'Temukan unique selling point yang membedakan produk Anda',
            'Konsisten dalam kualitas dan branding',
            'Manfaatkan social media untuk storytelling',
            'Jangan takut untuk ekspansi ke pasar yang lebih luas'
        ]
    }
};

function showKisahModal(personId) {
    const data = kisahSuksesData[personId];
    if (!data) return;

    document.getElementById('kisah-nama').textContent = data.nama;
    document.getElementById('kisah-lokasi').textContent = data.lokasi;
    document.getElementById('kisah-kategori').textContent = data.kategori;
    document.getElementById('kisah-avatar').innerHTML = `<img src="${data.avatar}" alt="${data.nama}" class="w-full h-full object-cover">`;
    document.getElementById('kisah-peningkatan').textContent = data.peningkatan;
    document.getElementById('kisah-tahun').textContent = data.tahun;
    document.getElementById('kisah-deskripsi').textContent = data.deskripsi;

    const tantanganContainer = document.getElementById('kisah-tantangan');
    tantanganContainer.innerHTML = data.tantangan.map(tantangan =>
        `<div class="flex items-start space-x-3">
            <i class="fas fa-exclamation-triangle text-red-500 mt-1"></i>
            <span class="text-slate-600 font-inter">${tantangan}</span>
        </div>`
    ).join('');

    const solusiContainer = document.getElementById('kisah-solusi');
    solusiContainer.innerHTML = data.solusi.map(solusi =>
        `<div class="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
            <div class="flex items-center mb-2">
                <i class="${solusi.icon} text-primary-500 mr-3"></i>
                <h5 class="font-semibold text-slate-900">${solusi.title}</h5>
            </div>
            <p class="text-sm text-slate-600">${solusi.desc}</p>
        </div>`
    ).join('');

    const hasilContainer = document.getElementById('kisah-hasil');
    hasilContainer.innerHTML = data.hasil.map(hasil =>
        `<div class="text-center p-4 bg-white border border-slate-200 rounded-xl">
            <i class="${hasil.icon} text-2xl text-primary-500 mb-2"></i>
            <div class="font-bold text-lg text-slate-900">${hasil.angka}</div>
            <div class="text-xs text-slate-500">${hasil.label}</div>
        </div>`
    ).join('');

    document.getElementById('kisah-quote').textContent = data.quote;
    document.getElementById('kisah-quote-nama').textContent = data.nama;

    const tipsContainer = document.getElementById('kisah-tips');
    tipsContainer.innerHTML = data.tips.map(tip =>
        `<div class="flex items-start space-x-3">
            <i class="fas fa-check-circle text-emerald-500 mt-1"></i>
            <span class="text-slate-700 font-inter">${tip}</span>
        </div>`
    ).join('');

    const modal = document.getElementById('kisah-modal');
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function hideKisahModal() {
    const modal = document.getElementById('kisah-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function showMoodModal(data) {
    const moodDesc = document.getElementById('mood-desc');
    const moodMateri = document.getElementById('mood-materi');
    const moodIcon = document.getElementById('mood-icon');

    if (moodDesc) moodDesc.textContent = data.desc;
    if (moodMateri) moodMateri.textContent = data.materi;
    if (moodIcon) moodIcon.innerHTML = `<i class="${data.icon}"></i>`;

    const modal = document.getElementById('mood-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';

        requestAnimationFrame(() => {
            modal.style.opacity = '1';
            modal.style.transform = 'scale(1)';
            modal.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    }
}

function hideMoodModal() {
    const modal = document.getElementById('mood-modal');
    if (modal) {
        modal.style.opacity = '0';
        modal.style.transform = 'scale(0.9)';

        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    }
}

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        const toggleMenu = (e) => {
            e.preventDefault();
            e.stopPropagation();

            if (mobileMenu.classList.contains('max-h-0')) {
                mobileMenu.classList.remove('max-h-0', 'opacity-0', '-translate-y-2');
                mobileMenu.classList.add('max-h-screen', 'opacity-100', 'translate-y-0');
                mobileMenuBtn.querySelector('i').className = 'fas fa-times text-xl';
                mobileMenuBtn.setAttribute('aria-expanded', 'true');
            } else {
                mobileMenu.classList.add('max-h-0', 'opacity-0', '-translate-y-2');
                mobileMenu.classList.remove('max-h-screen', 'opacity-100', 'translate-y-0');
                mobileMenuBtn.querySelector('i').className = 'fas fa-bars text-xl';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        };

        mobileMenuBtn.addEventListener('click', toggleMenu);

        document.addEventListener('click', (e) => {
            if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.add('max-h-0', 'opacity-0', '-translate-y-2');
                mobileMenu.classList.remove('max-h-screen', 'opacity-100', 'translate-y-0');
                mobileMenuBtn.querySelector('i').className = 'fas fa-bars text-xl';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                mobileMenu.classList.add('max-h-0', 'opacity-0', '-translate-y-2');
                mobileMenu.classList.remove('max-h-screen', 'opacity-100', 'translate-y-0');
                mobileMenuBtn.querySelector('i').className = 'fas fa-bars text-xl';
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

function initNavbarScroll() {
    const navbar = document.getElementById('mainNav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.remove('bg-white/95');
                navbar.classList.add('bg-white/85', 'shadow-lg');
            } else {
                navbar.classList.remove('bg-white/85', 'shadow-lg');
                navbar.classList.add('bg-white/95');
            }
        });
    }
}

function initMateriCards() {
    const materiCards = Array.from(document.querySelectorAll('[id^="card-"]'));
    const nextBtn = document.getElementById('materi-next');
    const prevBtn = document.getElementById('materi-prev');

    if (materiCards.length > 0 && nextBtn && prevBtn) {
        const positions = ['0px', '16px', '32px'];
        const zIndexes = [30, 20, 10];
        const transforms = ['rotate(0deg)', 'rotate(2deg)', 'rotate(-1deg)'];

        const updateCards = () => {
            const total = materiCards.length;

            for (let i = 0; i < total; i++) {
                const idx = (currentMateriIndex + i) % total;
                materiCards[idx].style.zIndex = zIndexes[i] || 0;
                materiCards[idx].style.left = positions[i] || '48px';
                materiCards[idx].style.top = positions[i] || '16px';
                materiCards[idx].style.transform = transforms[i] || 'rotate(0deg)';
            }
        };

        nextBtn.addEventListener('click', () => {
            currentMateriIndex = (currentMateriIndex + 1) % materiCards.length;
            updateCards();
        });

        prevBtn.addEventListener('click', () => {
            currentMateriIndex = (currentMateriIndex - 1 + materiCards.length) % materiCards.length;
            updateCards();
        });

        updateCards();
    }
}

function initMoodSelection() {
    document.querySelectorAll('[data-mood]').forEach(item => {
        item.addEventListener('click', () => {
            const mood = item.dataset.mood;
            const data = moodData[mood];
            if (!data) return;

            showMoodModal(data);
        });
    });
}

function initSmoothScrolling() {
    const navbar = document.getElementById('mainNav');
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initSidebarNavigation() {
    const navbar = document.getElementById('mainNav');
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    if (sidebarLinks.length === 0) return;
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                updateSidebarActiveState(this);
            }
        });
    });
}

function updateSidebarActiveState(activeLink) {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    
    sidebarLinks.forEach(link => {
        link.classList.remove('active', 'bg-primary-50', 'text-primary-600');
        link.classList.add('text-slate-700');
        const icon = link.querySelector('.w-10');
        if (icon) {
            icon.classList.remove('from-primary-500', 'to-primary-700');
            icon.classList.add('from-slate-400', 'to-slate-600');
        }
    });

    activeLink.classList.add('active', 'bg-primary-50', 'text-primary-600');
    activeLink.classList.remove('text-slate-700');
    const activeIcon = activeLink.querySelector('.w-10');
    if (activeIcon) {
        activeIcon.classList.remove('from-slate-400', 'to-slate-600');
        activeIcon.classList.add('from-primary-500', 'to-primary-700');
    }
}

function initScrollSpy() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    if (sidebarLinks.length === 0) return;

    window.addEventListener('scroll', function () {
        const scrollPosition = window.scrollY + 150;

        document.querySelectorAll('div[id]').forEach(section => {
            const validSections = ['langkah1', 'langkah2', 'langkah3', 'langkah4', 'checklist'];
            
            if (validSections.includes(section.id)) {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    sidebarLinks.forEach(link => {
                        if (link.getAttribute('href') === '#' + section.id) {
                            updateSidebarActiveState(link);
                        }
                    });
                }
            }
        });
    });
}

function initChecklistFunctionality() {
    const checkResultBtn = document.getElementById('checkResult');
    const checklistResult = document.getElementById('checklistResult');

    if (!checkResultBtn || !checklistResult) return;

    checkResultBtn.addEventListener('click', function () {
        const checkboxes = document.querySelectorAll('#businessChecklist input[type="checkbox"]');
        let checkedCount = 0;

        checkboxes.forEach(checkbox => {
            if (checkbox.checked) checkedCount++;
        });

        const totalCheckboxes = checkboxes.length;
        const percentage = (checkedCount / totalCheckboxes) * 100;

        let message, alertClass, iconClass;

        if (percentage === 100) {
            message = '<strong>Sempurna!</strong> Anda sudah siap untuk memulai usaha. Selamat berjuang!';
            alertClass = 'from-emerald-50 to-emerald-100 border-emerald-200';
            iconClass = 'fas fa-check-circle text-emerald-600';
        } else if (percentage >= 70) {
            message = '<strong>Hampir siap!</strong> Anda sudah cukup persiapan. Lengkapi beberapa hal yang tersisa untuk memulai dengan lebih baik.';
            alertClass = 'from-blue-50 to-blue-100 border-blue-200';
            iconClass = 'fas fa-thumbs-up text-blue-600';
        } else if (percentage >= 40) {
            message = '<strong>Masih dalam proses!</strong> Teruskan persiapan Anda dan lengkapi checklist untuk memastikan usaha dimulai dengan baik.';
            alertClass = 'from-yellow-50 to-yellow-100 border-yellow-200';
            iconClass = 'fas fa-clock text-yellow-600';
        } else {
            message = '<strong>Masih di tahap awal!</strong> Anda perlu melengkapi lebih banyak persiapan sebelum memulai usaha.';
            alertClass = 'from-red-50 to-red-100 border-red-200';
            iconClass = 'fas fa-exclamation-triangle text-red-600';
        }

        checklistResult.innerHTML = `
            <div class="bg-gradient-to-r ${alertClass} border rounded-3xl p-6 sm:p-8 shadow-lg">
                <div class="flex flex-col sm:flex-row items-center">
                    <div class="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center mb-4 sm:mb-0 sm:mr-6 shadow-lg">
                        <div class="relative">
                            <svg class="w-10 h-10 sm:w-12 sm:h-12 progress-ring" viewBox="0 0 36 36">
                                <path class="text-gray-200" stroke="currentColor" stroke-width="3" fill="none" d="M18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"/>
                                <path class="text-primary-600" stroke="currentColor" stroke-width="3" stroke-dasharray="${percentage}, 100" fill="none" d="M18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"/>
                            </svg>
                            <div class="absolute inset-0 flex items-center justify-center">
                                <span class="text-xs font-bold text-slate-800">${percentage.toFixed(0)}%</span>
                            </div>
                        </div>
                    </div>
                    <div class="flex-1 text-center sm:text-left">
                        <div class="flex items-center justify-center sm:justify-start mb-2 sm:mb-3">
                            <i class="${iconClass} text-xl sm:text-2xl mr-3"></i>
                            <h5 class="font-outfit text-lg sm:text-xl font-bold text-slate-900">Hasil Kesiapan Usaha</h5>
                        </div>
                        <p class="text-slate-800 text-sm sm:text-base lg:text-lg leading-relaxed">${message}</p>
                    </div>
                </div>
            </div>
        `;

        checklistResult.classList.remove('hidden');
        checklistResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

function initializeFeatureAccordion() {
    const featureItems = document.querySelectorAll('.feature-item');

    featureItems.forEach(item => {
        const header = item.querySelector('.feature-header');
        if (header) {
            header.addEventListener('click', function () {
                toggleFeatureItem(item);
            });
        }
    });

    const firstItem = featureItems[0];
    if (firstItem && firstItem.classList.contains('active')) {
        const content = firstItem.querySelector('.feature-content');
        if (content) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    }
}

function toggleFeatureItem(clickedItem) {
    const allItems = document.querySelectorAll('.feature-item');
    const isCurrentlyActive = clickedItem.classList.contains('active');

    allItems.forEach(item => {
        item.classList.remove('active');
        const content = item.querySelector('.feature-content');
        const toggle = item.querySelector('.feature-toggle');
        if (content) content.style.maxHeight = '0';
        if (toggle) toggle.classList.remove('rotate-180');
    });

    if (!isCurrentlyActive) {
        clickedItem.classList.add('active');
        const content = clickedItem.querySelector('.feature-content');
        const toggle = clickedItem.querySelector('.feature-toggle');
        if (content) content.style.maxHeight = content.scrollHeight + 'px';
        if (toggle) toggle.classList.add('rotate-180');
    }
}

function initializeModalEvents() {
    const moodModalClose = document.getElementById('mood-modal-close');
    if (moodModalClose) {
        moodModalClose.addEventListener('click', () => {
            hideMoodModal();
        });
    }

    const moodModal = document.getElementById('mood-modal');
    if (moodModal) {
        moodModal.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                hideMoodModal();
            }
        });
    }

    const closeBtn = document.getElementById('kisah-modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', hideKisahModal);
    }

    const kisahModal = document.getElementById('kisah-modal');
    if (kisahModal) {
        kisahModal.addEventListener('click', (e) => {
            if (e.target === kisahModal) {
                hideKisahModal();
            }
        });
    }

    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('fixed') && e.target.classList.contains('inset-0')) {
            const modals = ['igModal', 'tiktokModal', 'fbModal', 'waModal'];
            modals.forEach(modalId => {
                closeModal(modalId);
            });
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            hideMoodModal();
            hideKisahModal();
            const modals = ['igModal', 'tiktokModal', 'fbModal', 'waModal'];
            modals.forEach(modalId => {
                closeModal(modalId);
            });
        }
    });
}
function initFinancialCalculator() {
    const financialCalculator = document.getElementById('financialCalculator');
    const financialResults = document.getElementById('financialResults');

    if (!financialCalculator || !financialResults) return;

    financialCalculator.addEventListener('submit', function (e) {
        e.preventDefault();

        const monthlyRevenue = parseFloat(document.getElementById('monthlyRevenue').value);
        const monthlyCosts = parseFloat(document.getElementById('monthlyCosts').value);
        const emergencyFund = parseFloat(document.getElementById('emergencyFund').value);
        const businessType = document.getElementById('businessType').value;

        const result = calculateFinancialHealth(monthlyRevenue, monthlyCosts, emergencyFund, businessType);
        displayFinancialResults(result, financialResults);
    });
}

function calculateFinancialHealth(revenue, costs, emergency, businessType) {
    const monthlyProfit = revenue - costs;
    const profitMargin = revenue > 0 ? (monthlyProfit / revenue) * 100 : 0;
    const emergencyMonths = costs > 0 ? emergency / costs : 0;
    const annualProfit = monthlyProfit * 12;

    let healthScore = 0;
    let recommendations = [];
    let healthStatus = '';
    let healthColor = '';

    // Calculate health score
    if (monthlyProfit > 0) healthScore += 25;
    if (profitMargin >= 20) healthScore += 25;
    else if (profitMargin >= 10) healthScore += 15;
    else if (profitMargin >= 5) healthScore += 10;

    if (emergencyMonths >= 6) healthScore += 25;
    else if (emergencyMonths >= 3) healthScore += 15;
    else if (emergencyMonths >= 1) healthScore += 10;

    if (revenue > costs * 1.5) healthScore += 25;
    else if (revenue > costs * 1.2) healthScore += 15;
    else if (revenue > costs) healthScore += 10;

    // Determine health status
    if (healthScore >= 80) {
        healthStatus = 'Sangat Sehat 💪';
        healthColor = 'emerald';
        recommendations.push('Selamat! Keuangan bisnis Anda sangat sehat. Pertimbangkan untuk ekspansi atau diversifikasi.');
        recommendations.push('Tingkatkan investasi untuk R&D atau marketing untuk pertumbuhan lebih lanjut.');
    } else if (healthScore >= 60) {
        healthStatus = 'Sehat 👍';
        healthColor = 'blue';
        recommendations.push('Keuangan bisnis Anda dalam kondisi baik. Fokus pada optimisasi dan efisiensi.');
        recommendations.push('Tingkatkan dana darurat jika belum mencapai 6 bulan biaya operasional.');
    } else if (healthScore >= 40) {
        healthStatus = 'Perlu Perhatian ⚠️';
        healthColor = 'yellow';
        recommendations.push('Ada beberapa area yang perlu diperbaiki untuk kesehatan finansial yang lebih baik.');
        recommendations.push('Fokus pada peningkatan margin keuntungan dan membangun dana darurat.');
    } else {
        healthStatus = 'Butuh Perbaikan Segera 🚨';
        healthColor = 'red';
        recommendations.push('Keuangan bisnis memerlukan perhatian segera untuk menghindari masalah.');
        recommendations.push('Evaluasi struktur biaya dan strategi peningkatan pendapatan.');
    }

    // Business type specific recommendations
    const businessRecommendations = {
        'kuliner': 'Untuk bisnis kuliner: Jaga food cost ratio di 28-35% dan fokus pada customer retention.',
        'retail': 'Untuk retail: Optimalkan inventory turnover dan manfaatkan data penjualan untuk stocking.',
        'jasa': 'Untuk bisnis jasa: Fokus pada value-based pricing dan bangun recurring revenue stream.',
        'produksi': 'Untuk produksi: Optimalkan supply chain dan pertimbangkan automation untuk efisiensi.',
        'digital': 'Untuk bisnis digital: Fokus pada customer acquisition cost (CAC) dan lifetime value (LTV).'
    };

    if (businessRecommendations[businessType]) {
        recommendations.push(businessRecommendations[businessType]);
    }

    return {
        monthlyProfit,
        profitMargin,
        emergencyMonths,
        annualProfit,
        healthScore,
        healthStatus,
        healthColor,
        recommendations
    };
}

// Display financial results
function displayFinancialResults(result, container) {
    const {
        monthlyProfit,
        profitMargin,
        emergencyMonths,
        annualProfit,
        healthScore,
        healthStatus,
        healthColor,
        recommendations
    } = result;

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const getScoreColor = (color) => {
        const colorMap = {
            'emerald': 'emerald-500',
            'blue': 'blue-500',
            'yellow': 'yellow-500',
            'red': 'red-500'
        };
        return colorMap[color] || 'slate-500';
    };

    const getBadgeClasses = (color) => {
        const badgeMap = {
            'emerald': 'bg-emerald-100 text-emerald-800',
            'blue': 'bg-blue-100 text-blue-800',
            'yellow': 'bg-yellow-100 text-yellow-800',
            'red': 'bg-red-100 text-red-800'
        };
        return badgeMap[color] || 'bg-slate-100 text-slate-800';
    };

    container.innerHTML = `
        <div class="step-card rounded-3xl p-8 mt-8 shadow-xl border border-white/30 animate-slide-up">
            <div class="text-center mb-8">
                <h3 class="font-outfit text-3xl font-bold text-slate-900 mb-6">📊 Analisis Kesehatan Finansial</h3>
                
                <!-- Health Score Circle -->
                <div class="relative w-32 h-32 mx-auto mb-6">
                    <svg class="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
                        <path class="text-slate-200" stroke="currentColor" stroke-width="3" fill="none" 
                              d="M18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"/>
                        <path class="text-${getScoreColor(healthColor)} health-score-ring" stroke="currentColor" stroke-width="3" 
                              stroke-dasharray="${healthScore}, 100" fill="none" 
                              d="M18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"/>
                    </svg>
                    <div class="absolute inset-0 flex items-center justify-center">
                        <div class="text-center">
                            <div class="text-2xl font-bold text-slate-900">${healthScore}</div>
                            <div class="text-xs text-slate-600">/ 100</div>
                        </div>
                    </div>
                </div>
                
                <div class="inline-flex items-center px-6 py-3 rounded-full text-lg font-bold ${getBadgeClasses(healthColor)}">
                    ${healthStatus}
                </div>
            </div>
            
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center card-hover">
                    <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-chart-line"></i>
                    </div>
                    <h5 class="font-outfit font-bold text-slate-900 mb-2">Keuntungan Bulanan</h5>
                    <div class="text-2xl font-bold ${monthlyProfit > 0 ? 'text-emerald-600' : 'text-red-600'} mb-1">
                        ${formatCurrency(monthlyProfit)}
                    </div>
                    <div class="text-sm text-slate-600">
                        Margin: ${profitMargin.toFixed(1)}%
                    </div>
                </div>
                
                <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center card-hover">
                    <div class="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-shield-alt"></i>
                    </div>
                    <h5 class="font-outfit font-bold text-slate-900 mb-2">Dana Darurat</h5>
                    <div class="text-2xl font-bold text-primary-600 mb-1">
                        ${emergencyMonths.toFixed(1)} Bulan
                    </div>
                    <div class="text-sm text-slate-600">
                        Target: 6 Bulan
                    </div>
                </div>
                
                <div class="bg-white rounded-2xl p-6 border border-slate-200 text-center card-hover sm:col-span-2 lg:col-span-1">
                    <div class="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-xl flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-calendar"></i>
                    </div>
                    <h5 class="font-outfit font-bold text-slate-900 mb-2">Proyeksi Tahunan</h5>
                    <div class="text-2xl font-bold text-slate-900 mb-1">
                        ${formatCurrency(annualProfit)}
                    </div>
                    <div class="text-sm text-slate-600">
                        Jika konsisten
                    </div>
                </div>
            </div>
            
            <div class="bg-gradient-to-r from-blue-50 to-primary-50 rounded-2xl p-6 border border-blue-200">
                <h4 class="font-outfit text-xl font-bold text-slate-900 mb-6 flex items-center">
                    <i class="fas fa-lightbulb text-accent-500 mr-3"></i>
                    Rekomendasi Untuk Bisnis Anda
                </h4>
                <div class="grid gap-4">
                    ${recommendations.map((rec, index) => `
                        <div class="flex items-start p-4 bg-white rounded-xl border border-blue-200 checklist-item">
                            <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center mr-4 flex-shrink-0 text-sm font-bold">
                                ${index + 1}
                            </div>
                            <span class="text-slate-700 text-sm">${rec}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="text-center mt-8">
                <a href="hubungi.html" class="btn-primary px-8 py-4 font-semibold rounded-xl text-white hover:-translate-y-1 transition-all inline-flex items-center">
                    <i class="fas fa-comments mr-3"></i>Konsultasi dengan Ahli
                </a>
            </div>
        </div>
    `;

    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function initCurrencyInputs() {
    const currencyInputs = document.querySelectorAll('input[type="number"]');
    
    currencyInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value) {
                const formatted = new Intl.NumberFormat('id-ID').format(value);
                e.target.dataset.cleanValue = value;
            }
        });
        
        input.addEventListener('focus', function(e) {
            e.target.classList.add('financial-input');
        });
        
        input.addEventListener('blur', function(e) {
            e.target.classList.remove('financial-input');
        });
    });
}

function initFinancialPage() {
    initFinancialCalculator();
    initCurrencyInputs();
}
function initStoryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const storyItems = document.querySelectorAll('.story-item');
    const storiesGrid = document.getElementById('storiesGrid');

    if (!filterButtons.length || !storyItems.length) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-primary-500', 'text-white');
                btn.classList.add('text-primary-600');
            });

            // Add active class to clicked button
            this.classList.add('active', 'bg-primary-500', 'text-white');
            this.classList.remove('text-primary-600');

            const filterValue = this.getAttribute('data-filter');

            // Add loading state
            if (storiesGrid) {
                storiesGrid.classList.add('stories-loading');
            }

            // Filter story items with animation
            setTimeout(() => {
                storyItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        item.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        item.style.animation = 'fadeOut 0.3s ease forwards';
                        setTimeout(() => {
                            if (filterValue !== 'all' && item.getAttribute('data-category') !== filterValue) {
                                item.style.display = 'none';
                            }
                        }, 300);
                    }
                });

                // Remove loading state
                if (storiesGrid) {
                    storiesGrid.classList.remove('stories-loading');
                }
            }, 100);
        });
    });
}

// Flip card functionality
function initFlipCards() {
    const flipPrompts = document.querySelectorAll('.flip-prompt');
    const flipBacks = document.querySelectorAll('.flip-back');

    flipPrompts.forEach(prompt => {
        prompt.addEventListener('click', function (e) {
            e.preventDefault();
            const card = this.closest('.flip-card');
            if (card) {
                card.classList.add('flipped');
                
                // Add scale effect
                card.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 300);
            }
        });
    });

    flipBacks.forEach(back => {
        back.addEventListener('click', function (e) {
            e.preventDefault();
            const card = this.closest('.flip-card');
            if (card) {
                card.classList.remove('flipped');
            }
        });
    });
}

// Enhanced story card hover effects
function initStoryCardEffects() {
    const storyCards = document.querySelectorAll('.flip-card');
    
    storyCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            if (!this.classList.contains('flipped')) {
                this.style.transform = 'translateY(-10px)';
                this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            }
        });

        card.addEventListener('mouseleave', function () {
            if (!this.classList.contains('flipped')) {
                this.style.transform = '';
                this.style.boxShadow = '';
            }
        });
    });
}

// Counter animation for statistics
function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            element.classList.add('counter-animate');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 30);
}

// Initialize statistics animation
function initStatisticsAnimation() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValues = entry.target.querySelectorAll('.text-2xl, .text-3xl');
                statValues.forEach(stat => {
                    const text = stat.textContent;
                    const hasPlus = text.includes('+');
                    const hasPercent = text.includes('%');
                    const hasK = text.includes('k');
                    
                    let number = parseInt(text.replace(/\D/g, ''));
                    let suffix = '';
                    
                    if (hasK) {
                        suffix = 'k+';
                    } else if (hasPlus) {
                        suffix = '+';
                    } else if (hasPercent) {
                        suffix = '%';
                    }
                    
                    if (number) {
                        stat.textContent = '0';
                        animateCounter(stat, number, suffix);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe statistics containers
    document.querySelectorAll('.grid.grid-cols-3').forEach(container => {
        if (container.querySelector('.text-2xl, .text-3xl')) {
            statsObserver.observe(container);
        }
    });
}

// Star rating animation
function initStarRating() {
    const starContainers = document.querySelectorAll('.flex.text-accent-500');
    
    starContainers.forEach(container => {
        const stars = container.querySelectorAll('.fas.fa-star');
        stars.forEach((star, index) => {
            star.style.setProperty('--star-index', index);
        });
    });
}

// Intersection Observer for animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements that should animate on scroll
    document.querySelectorAll('.testimonial-card, .lesson-item, .featured-story-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        scrollObserver.observe(el);
    });
}

// Featured story enhancements
function initFeaturedStory() {
    const featuredCard = document.querySelector('.featured-story-card');
    if (!featuredCard) return;

    featuredCard.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });

    featuredCard.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
}

// Success metrics hover effects
function initSuccessMetrics() {
    const metrics = document.querySelectorAll('.success-metric');
    
    metrics.forEach(metric => {
        metric.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });

        metric.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// Initialize all kisah sukses functionality
function initKisahSuksesPage() {
    initStoryFilter();
    initFlipCards();
    initStoryCardEffects();
    initStatisticsAnimation();
    initStarRating();
    initScrollAnimations();
    initFeaturedStory();
    initSuccessMetrics();
}

// ==================== PELATIHAN MATERI DATA STRUCTURES ====================

// Extended Course Data untuk learning paths
const courseData = [
    {
        id: 1, title: "Pemula Total", category: "pemula", level: "pemula", duration: "8 Jam", materials: 12, progress: 0,
        description: "Mulai dari nol hingga memahami dasar-dasar bisnis. Cocok untuk yang baru memulai atau ingin memantapkan fondasi.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.8, reviews: 124, learners: 3200, status: "available", badges: ["Pemula"],
        keywords: ["dasar", "fundamental", "pemula", "bisnis", "entrepreneur"]
    },
    {
        id: 2, title: "Marketing Master", category: "pemasaran", level: "menengah", duration: "12 Jam", materials: 18, progress: 35,
        description: "Kuasai semua aspek pemasaran digital dan konvensional. Dari media sosial hingga strategi branding yang efektif.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.9, reviews: 89, learners: 2400, status: "available", badges: ["Menengah"],
        keywords: ["marketing", "pemasaran", "digital", "branding", "sosial media"]
    },
    {
        id: 3, title: "Digital Transformation", category: "digital", level: "lanjut", duration: "10 Jam", materials: 15, progress: 0,
        description: "Transformasi bisnis ke era digital. Otomatisasi, analitik data, dan strategi teknologi untuk skala bisnis.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 5.0, reviews: 23, learners: 945, status: "available", badges: ["Lanjut"],
        keywords: ["digital", "transformasi", "teknologi", "otomatisasi", "data"]
    },
    {
        id: 4, title: "Financial Management", category: "keuangan", level: "menengah", duration: "9 Jam", materials: 14, progress: 60,
        description: "Mengelola keuangan bisnis dengan baik. Pembukuan, cash flow, investasi, dan perencanaan keuangan jangka panjang.",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.7, reviews: 156, learners: 1800, status: "available", badges: ["Menengah"],
        keywords: ["keuangan", "financial", "pembukuan", "cash flow", "investasi"]
    },
    {
        id: 5, title: "Scale & Growth", category: "operasional", level: "lanjut", duration: "15 Jam", materials: 20, progress: 0,
        description: "Strategi scaling bisnis dari UMKM ke enterprise. Manajemen tim, ekspansi pasar, dan sustainable growth.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.6, reviews: 67, learners: 1200, status: "available", badges: ["Lanjut"],
        keywords: ["scaling", "growth", "ekspansi", "manajemen", "sustainable"]
    },
    {
        id: 6, title: "Leadership & Management", category: "leadership", level: "lanjut", duration: "11 Jam", materials: 16, progress: 0,
        description: "Kembangkan skill leadership dan manajemen tim. Building culture, motivasi karyawan, dan strategic planning.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 0, reviews: 0, learners: 0, status: "coming_soon", badges: ["Gratis"],
        keywords: ["leadership", "management", "kepemimpinan", "tim", "culture"]
    }
];

// Popular Materials Data
const popularMaterials = [
    {
        id: 7, title: "Social Media Marketing untuk UMKM", category: "pemasaran", level: "menengah", duration: "2.5 Jam", materials: 8,
        description: "Strategi lengkap mengelola media sosial untuk bisnis. Dari content planning hingga engagement optimization.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.9, reviews: 89, learners: 2400, status: "available", badges: ["⭐ TOP RATED"],
        keywords: ["social media", "instagram", "facebook", "content", "engagement", "marketing"]
    },
    {
        id: 8, title: "Financial Planning & Budgeting", category: "keuangan", level: "pemula", duration: "3 Jam", materials: 10,
        description: "Perencanaan keuangan bisnis yang solid. Cash flow management, budgeting, dan investment planning.",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.7, reviews: 156, learners: 1800, status: "available", badges: ["🔥 TRENDING"],
        keywords: ["budgeting", "planning", "cash flow", "perencanaan", "keuangan", "financial"]
    },
    {
        id: 9, title: "Digital Transformation Roadmap", category: "digital", level: "lanjut", duration: "4 Jam", materials: 12,
        description: "Panduan step-by-step transformasi bisnis ke digital. Dari website hingga e-commerce dan automation.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 5.0, reviews: 23, learners: 945, status: "available", badges: ["🆕 NEW"],
        keywords: ["digital", "website", "e-commerce", "automation", "roadmap", "teknologi"]
    },
    {
        id: 10, title: "Customer Service Excellence", category: "operasional", level: "menengah", duration: "2 Jam", materials: 6,
        description: "Membangun customer service yang luar biasa. Handling complaints, building loyalty, dan customer retention.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.8, reviews: 67, learners: 1500, status: "available", badges: ["💎 ESSENTIAL"],
        keywords: ["customer service", "pelayanan", "complaints", "loyalty", "retention", "operasional"]
    },
    {
        id: 11, title: "Instagram Marketing Mastery", category: "pemasaran", level: "menengah", duration: "3.5 Jam", materials: 14,
        description: "Kuasai Instagram untuk bisnis. Stories, Reels, IGTV, Instagram Shopping, dan strategi viral content.",
        image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.8, reviews: 142, learners: 2100, status: "available", badges: ["📱 TRENDY"],
        keywords: ["instagram", "social media", "reels", "stories", "viral", "content", "marketing"]
    },
    {
        id: 12, title: "Cashflow Management 101", category: "keuangan", level: "pemula", duration: "2 Jam", materials: 8,
        description: "Mengelola arus kas bisnis dengan efektif. Prediksi cashflow, mengatasi masalah likuiditas, dan perencanaan keuangan.",
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.6, reviews: 98, learners: 1650, status: "available", badges: ["💰 SMART"],
        keywords: ["cashflow", "cash flow", "arus kas", "likuiditas", "keuangan", "financial", "planning"]
    },
    {
        id: 13, title: "E-Commerce Setup Guide", category: "digital", level: "menengah", duration: "5 Jam", materials: 16,
        description: "Panduan lengkap membangun toko online. Platform selection, payment gateway, logistik, dan marketing strategy.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.7, reviews: 76, learners: 1200, status: "available", badges: ["🛒 POPULAR"],
        keywords: ["e-commerce", "toko online", "online shop", "digital", "website", "platform"]
    },
    {
        id: 14, title: "Business Idea Validation", category: "pemula", level: "pemula", duration: "1.5 Jam", materials: 6,
        description: "Validasi ide bisnis sebelum eksekusi. Market research, customer interview, MVP testing, dan pivot strategy.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
        rating: 4.5, reviews: 134, learners: 2800, status: "available", badges: ["🚀 STARTER"],
        keywords: ["validation", "ide bisnis", "market research", "mvp", "startup", "fundamental", "dasar"]
    }
];

// Extended Mood Data dengan properties tambahan
const moodDataExtended = {
    semangat: {
        desc: "Luar biasa! Semangat tinggi kamu akan membantu dalam pembelajaran advanced. Mari fokus pada strategi scaling dan leadership bisnis!",
        materi: "Advanced Business Strategy & Leadership",
        icon: "fas fa-fire",
        color: "from-red-500 to-orange-500",
        label: "Semangat",
        subtitle: "Energy Tinggi"
    },
    santai: {
        desc: "Perfect! Mood santai sangat cocok untuk pembelajaran fundamental. Mari mulai dengan dasar-dasar bisnis yang solid.",
        materi: "Fundamental Bisnis & Mindset Entrepreneur",
        icon: "fas fa-coffee",
        color: "from-blue-500 to-cyan-500",
        label: "Santai",
        subtitle: "Rileks"
    },
    bingung: {
        desc: "Tidak apa-apa, setiap entrepreneur pernah mengalami fase ini. Mari mulai dengan panduan step-by-step yang mudah diikuti.",
        materi: "Panduan Lengkap: Dari Ide ke Eksekusi",
        icon: "fas fa-question",
        color: "from-amber-500 to-yellow-500",
        label: "Bingung",
        subtitle: "Butuh Arahan"
    },
    fokus: {
        desc: "Mantap! Fokus tinggi akan memaksimalkan hasil pembelajaran. Saatnya deep dive ke analisis dan strategi detail.",
        materi: "Deep Dive Analytics & Strategic Planning",
        icon: "fas fa-crosshairs",
        color: "from-emerald-500 to-green-500",
        label: "Fokus",
        subtitle: "Konsentrasi"
    },
    optimis: {
        desc: "Mindset optimis adalah asset terbesar entrepreneur! Mari belajar cara membangun brand yang kuat dan memorable.",
        materi: "Brand Building & Customer Experience",
        icon: "fas fa-star",
        color: "from-pink-500 to-rose-500",
        label: "Optimis",
        subtitle: "Positif"
    },
    serius: {
        desc: "Komitmen tinggi adalah kunci sukses! Saatnya menguasai financial planning dan business model yang profitable.",
        materi: "Financial Mastery & Business Modeling",
        icon: "fas fa-briefcase",
        color: "from-slate-600 to-slate-700",
        label: "Serius",
        subtitle: "Profesional"
    }
};

// Categories Data untuk learning paths
const categoriesData = [
    {
        id: "pemula", title: "Untuk Pemula", icon: "fas fa-play-circle", color: "from-primary-500 to-primary-700",
        description: "Mulai dari nol hingga memahami dasar-dasar bisnis. Foundation yang solid untuk perjalanan entrepreneurship Anda.",
        materials: 25, status: "Gratis"
    },
    {
        id: "pemasaran", title: "Pemasaran & Promosi", icon: "fas fa-bullhorn", color: "from-accent-500 to-accent-600",
        description: "Strategi marketing digital dan konvensional. Dari social media marketing hingga traditional advertising.",
        materials: 18, status: "Gratis"
    },
    {
        id: "keuangan", title: "Keuangan & Akuntansi", icon: "fas fa-calculator", color: "from-emerald-500 to-emerald-600",
        description: "Mengelola keuangan bisnis dengan baik. Pembukuan, cash flow, pajak, dan perencanaan finansial.",
        materials: 22, status: "Gratis"
    },
    {
        id: "digital", title: "Transformasi Digital", icon: "fas fa-laptop-code", color: "from-purple-500 to-purple-700",
        description: "Digitalisasi bisnis untuk era modern. Website, e-commerce, automation, dan teknologi terkini.",
        materials: 15, status: "Gratis"
    },
    {
        id: "operasional", title: "Operasional & Produksi", icon: "fas fa-cogs", color: "from-blue-500 to-blue-700",
        description: "Efisiensi operasional bisnis. Supply chain management, quality control, dan process optimization.",
        materials: 12, status: "Gratis"
    },
    {
        id: "leadership", title: "Manajemen & Leadership", icon: "fas fa-users", color: "from-orange-500 to-orange-700",
        description: "Memimpin tim dan mengelola SDM. Team building, motivasi, performance management, dan company culture.",
        materials: 8, status: "Gratis"
    }
];

// Tools Data untuk interactive tools
const toolsData = [
    {
        id: 1, title: "Financial Calculator", subtitle: "Hitung ROI, Break Even Point, dan proyeksi keuangan",
        icon: "fas fa-calculator", color: "from-primary-500 to-primary-700",
        description: "Tool perhitungan keuangan bisnis yang membantu Anda membuat keputusan investasi dan perencanaan modal yang tepat.",
        status: "Gratis", available: true
    },
    {
        id: 2, title: "Marketing Simulator", subtitle: "Simulasi strategi pemasaran dan budget allocation",
        icon: "fas fa-chart-line", color: "from-accent-500 to-accent-600",
        description: "Coba berbagai strategi marketing dalam lingkungan simulasi untuk melihat dampaknya pada bisnis tanpa risiko kerugian.",
        status: "Gratis", available: true
    },
    {
        id: 3, title: "Business Plan Generator", subtitle: "Buat business plan profesional dengan mudah",
        icon: "fas fa-clipboard-check", color: "from-blue-500 to-blue-700",
        description: "Template dan wizard interaktif untuk membuat business plan yang comprehensive dan investor-ready.",
        status: "Gratis", available: false
    },
    {
        id: 4, title: "Business Assessment", subtitle: "Evaluasi kesehatan dan potensi bisnis Anda",
        icon: "fas fa-brain", color: "from-purple-500 to-purple-700",
        description: "Kuis komprehensif untuk menganalisis strength, weakness, dan opportunity bisnis Anda dengan rekomendasi actionable.",
        status: "Gratis", available: true
    }
];

// Statistics Data untuk hero dan community
const statsDataPelatihan = {
    hero: [
        { value: "500+", label: "Materi Gratis" },
        { value: "50+", label: "Video Tutorial" },
        { value: "25+", label: "Simulasi Bisnis" }
    ],
    community: [
        { value: "12.5k", label: "Active Learners" },
        { value: "850+", label: "Success Stories" },
        { value: "95%", label: "Satisfaction Rate" }
    ]
};

// ==================== RENDER FUNCTIONS FOR PELATIHAN MATERI ====================

function renderHeroStatsPelatihan() {
    const container = document.getElementById('heroStats');
    if (!container) return;
    
    container.innerHTML = statsDataPelatihan.hero.map(stat => `
        <div class="glass rounded-2xl p-6 text-center card-hover">
            <div class="text-3xl font-bold gradient-text mb-2">${stat.value}</div>
            <div class="text-slate-600 text-sm">${stat.label}</div>
        </div>
    `).join('');
}

function renderMoodButtonsPelatihan() {
    const container = document.getElementById('moodButtons');
    if (!container) return;
    
    container.innerHTML = Object.keys(moodDataExtended).map(mood => {
        const data = moodDataExtended[mood];
        return `
            <button onclick="selectMoodPelatihan('${mood}')" class="mood-btn glass rounded-2xl p-6 text-center card-hover group" data-mood="${mood}">
                <div class="w-16 h-16 bg-gradient-to-br ${data.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <i class="${data.icon} text-2xl text-white"></i>
                </div>
                <div class="font-semibold text-slate-900 mb-1">${data.label}</div>
                <div class="text-sm text-slate-600">${data.subtitle}</div>
            </button>
        `;
    }).join('');
}

function renderLearningPathsPelatihan() {
    const container = document.getElementById('learningPaths');
    if (!container) return;
    
    container.innerHTML = courseData.map(course => {
        const levelColor = course.level === 'pemula' ? 'emerald' : course.level === 'menengah' ? 'amber' : 'red';
        const statusButton = course.status === 'available'
            ? `<a href="detail-course.html" class="btn-primary px-6 py-3 text-white rounded-xl hover:-translate-y-1 transition-all font-medium">${course.progress > 0 ? 'Lanjutkan' : 'Mulai Belajar'}</a>`
            : `<button class="px-6 py-3 border-2 border-slate-300 text-slate-500 rounded-xl cursor-not-allowed font-medium">Coming Soon</button>`;

        return `
            <div class="step-card rounded-3xl shadow-xl overflow-hidden card-hover h-full">
                <div class="relative h-48 overflow-hidden">
                    <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <span class="absolute top-4 left-4 px-3 py-1 bg-${levelColor}-500 text-white text-sm font-medium rounded-full">${course.badges[0]}</span>
                </div>
                <div class="p-6">
                    <h3 class="font-outfit text-xl font-bold mb-2 text-slate-900">${course.title}</h3>
                    <div class="flex items-center gap-4 text-sm text-slate-600 mb-3">
                        <span><i class="fas fa-book mr-1"></i>${course.materials} Materi</span>
                        <span><i class="fas fa-clock mr-1"></i>${course.duration}</span>
                    </div>
                    <p class="text-slate-600 mb-4">${course.description}</p>
                    <div class="mb-4">
                        <div class="flex justify-between text-sm mb-2 text-slate-700">
                            <span>Progress</span>
                            <span>${course.progress}%</span>
                        </div>
                        <div class="w-full bg-slate-200 rounded-full h-2">
                            <div class="bg-${levelColor}-500 h-2 rounded-full progress-bar" style="width: ${course.progress}%"></div>
                        </div>
                    </div>
                    <div class="flex justify-between items-center">
                        ${statusButton}
                        <span class="text-sm ${course.status === 'available' ? 'text-emerald-600' : 'text-slate-500'} font-semibold">
                            ${course.status === 'available' ? 'Gratis' : 'Coming Soon'}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderPopularMaterialsPelatihan() {
    const container = document.getElementById('popularMaterials');
    if (!container) return;
    
    container.innerHTML = popularMaterials.map(material => {
        const levelColor = material.level === 'pemula' ? 'emerald' : material.level === 'menengah' ? 'amber' : 'red';
        const badgeColor = material.badges[0].includes('TOP') ? 'emerald' : 
                          material.badges[0].includes('TRENDING') ? 'red' : 
                          material.badges[0].includes('NEW') ? 'blue' : 'purple';

        return `
            <div class="step-card rounded-3xl shadow-xl overflow-hidden card-hover">
                <div class="md:flex">
                    <div class="md:w-2/5 relative">
                        <img src="${material.image}" alt="${material.title}" class="w-full h-48 md:h-full object-cover">
                        <span class="absolute top-4 left-4 px-3 py-1 bg-${levelColor}-500 text-white text-sm font-medium rounded-full">${material.level.charAt(0).toUpperCase() + material.level.slice(1)}</span>
                        <div class="absolute top-4 right-4 bg-${badgeColor}-500 text-white px-2 py-1 rounded text-xs font-bold">${material.badges[0]}</div>
                    </div>
                    <div class="md:w-3/5 p-6">
                        <h3 class="font-outfit text-xl font-bold mb-2 text-slate-900">${material.title}</h3>
                        <p class="text-slate-600 mb-4">${material.description}</p>
                        <div class="flex items-center gap-4 text-sm mb-4">
                            <span class="px-2 py-1 bg-${levelColor}-100 text-${levelColor}-800 rounded-full">${material.level.charAt(0).toUpperCase() + material.level.slice(1)}</span>
                            <span class="text-slate-600"><i class="fas fa-clock mr-1"></i>${material.duration}</span>
                            <span class="text-slate-600"><i class="fas fa-users mr-1"></i>${(material.learners / 1000).toFixed(1)}k learners</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <div class="flex items-center">
                                <div class="text-accent-500">★★★★★</div>
                                <span class="ml-2 text-sm text-slate-600">${material.rating} (${material.reviews} reviews)</span>
                            </div>
                            <a href="detail-course.html" class="btn-primary px-4 py-2 text-white rounded-lg hover:-translate-y-1 transition-all font-medium">Mulai Belajar</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderToolsPelatihan() {
    const container = document.getElementById('toolsGrid');
    if (!container) return;
    
    container.innerHTML = toolsData.map(tool => `
        <div class="step-card rounded-3xl shadow-xl p-8 card-hover h-full">
            <div class="flex items-start gap-4 mb-6">
                <div class="w-16 h-16 bg-gradient-to-br ${tool.color} rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i class="${tool.icon} text-2xl text-white"></i>
                </div>
                <div>
                    <h3 class="font-outfit text-xl font-bold mb-2 text-slate-900">${tool.title}</h3>
                    <p class="text-slate-600">${tool.subtitle}</p>
                </div>
            </div>
            <p class="text-slate-600 mb-6">${tool.description}</p>
            <div class="flex justify-between items-center">
                <span class="px-3 py-1 ${tool.status === 'Gratis' ? 'bg-emerald-100 text-emerald-800' : 'bg-accent-100 text-accent-800'} rounded-full text-sm font-medium">${tool.status}</span>
                ${tool.available
            ? `<a href="detail-course.html" class="btn-secondary px-6 py-3 rounded-xl hover:-translate-y-1 transition-all font-medium">Coba Sekarang</a>`
            : `<button class="px-6 py-3 border-2 border-slate-300 text-slate-500 rounded-xl cursor-not-allowed font-medium">Coming Soon</button>`
        }
            </div>
        </div>
    `).join('');
}

function renderCommunityStatsPelatihan() {
    const container = document.getElementById('communityStats');
    if (!container) return;
    
    container.innerHTML = statsDataPelatihan.community.map(stat => `
        <div class="text-center">
            <div class="text-3xl font-bold gradient-text">${stat.value}</div>
            <div class="text-sm text-slate-600">${stat.label}</div>
        </div>
    `).join('');
}

// ==================== MOOD SELECTION FUNCTIONS ====================

function selectMoodPelatihan(mood) {
    // Remove active class from all mood buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.classList.remove('ring-4', 'ring-primary-300', 'bg-primary-50');
        btn.style.transform = '';
        btn.style.boxShadow = '';
    });

    // Add active class to selected mood
    const selectedBtn = document.querySelector(`[data-mood="${mood}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('ring-4', 'ring-primary-300', 'bg-primary-50');
        selectedBtn.style.transform = 'translateY(-2px) scale(1.05)';
        selectedBtn.style.boxShadow = '0 15px 30px rgba(14, 165, 233, 0.3)';
    }

    // Show mood result with enhanced loading
    const moodResult = document.getElementById('moodResult');
    const moodIcon = document.getElementById('moodIcon');
    const moodTitle = document.getElementById('moodTitle');
    const moodDescription = document.getElementById('moodDescription');
    const moodMaterial = document.getElementById('moodMaterial');

    if (!moodResult) return;

    const selectedMood = moodDataExtended[mood];
    moodResult.classList.remove('hidden');

    // Show loading state
    if (moodIcon) {
        moodIcon.className = `w-20 h-20 bg-gradient-to-br ${selectedMood.color} rounded-2xl flex items-center justify-center flex-shrink-0`;
        moodIcon.innerHTML = `<i class="fas fa-spinner fa-spin text-3xl text-white"></i>`;
    }

    if (moodTitle) moodTitle.textContent = `Mempersiapkan rekomendasi untuk mood: ${selectedMood.label}...`;
    if (moodDescription) moodDescription.textContent = 'Sedang menganalisis dan mencocokkan materi terbaik untuk Anda...';
    if (moodMaterial) moodMaterial.textContent = '⏳ Loading...';

    // Show loading skeleton
    showLoadingStatePelatihan();

    // Simulate analysis time
    setTimeout(() => {
        if (moodIcon) moodIcon.innerHTML = `<i class="${selectedMood.icon} text-3xl text-white"></i>`;
        if (moodTitle) moodTitle.textContent = `Rekomendasi untuk Mood: ${selectedMood.label}`;
        if (moodDescription) moodDescription.textContent = selectedMood.desc;
        if (moodMaterial) moodMaterial.textContent = selectedMood.materi;

        // Use enhanced filtering
        const filteredMaterials = enhanceFilterMaterialsByMoodPelatihan(mood);
        renderMoodMaterialsPelatihan(filteredMaterials);

        // Smooth scroll to result
        setTimeout(() => {
            moodResult.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);

        // Track mood selection
        trackMoodSelectionPelatihan(mood, filteredMaterials.length);
    }, 1200);
}

function showLoadingStatePelatihan() {
    const container = document.getElementById('moodMaterialsList');
    if (!container) return;
    
    container.innerHTML = Array.from({ length: 4 }, () => `
        <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
            <div class="flex items-start gap-4 mb-4">
                <div class="w-16 h-16 rounded-xl bg-slate-200 shimmer"></div>
                <div class="flex-1">
                    <div class="h-4 bg-slate-200 rounded shimmer mb-2"></div>
                    <div class="h-3 bg-slate-200 rounded shimmer w-3/4 mb-2"></div>
                    <div class="h-3 bg-slate-200 rounded shimmer w-1/2"></div>
                </div>
            </div>
            <div class="h-3 bg-slate-200 rounded shimmer mb-4"></div>
            <div class="flex justify-between items-center">
                <div class="h-6 bg-slate-200 rounded shimmer w-20"></div>
                <div class="h-8 bg-slate-200 rounded shimmer w-24"></div>
            </div>
        </div>
    `).join('');
}

function addMoodRecommendationEnginePelatihan() {
    // Advanced mood-based recommendation engine
    const moodPreferences = {
        semangat: {
            preferredDuration: 'long',
            preferredComplexity: 'high',
            categories: ['leadership', 'operasional', 'digital']
        },
        santai: {
            preferredDuration: 'short',
            preferredComplexity: 'low',
            categories: ['pemula', 'keuangan']
        },
        bingung: {
            preferredDuration: 'medium',
            preferredComplexity: 'low',
            categories: ['pemula', 'keuangan']
        },
        fokus: {
            preferredDuration: 'long',
            preferredComplexity: 'high',
            categories: ['digital', 'keuangan', 'operasional']
        },
        optimis: {
            preferredDuration: 'medium',
            preferredComplexity: 'medium',
            categories: ['pemasaran', 'digital']
        },
        serius: {
            preferredDuration: 'long',
            preferredComplexity: 'high',
            categories: ['keuangan', 'operasional', 'leadership']
        }
    };

    return moodPreferences;
}

function enhanceFilterMaterialsByMoodPelatihan(mood) {
    const allMaterials = [...courseData, ...popularMaterials];
    const preferences = addMoodRecommendationEnginePelatihan()[mood];

    if (!preferences) return allMaterials.slice(0, 6);

    // Score-based filtering
    const scoredMaterials = allMaterials
        .filter(m => m.status === 'available')
        .map(material => {
            let score = 0;

            // Category preference
            if (preferences.categories.includes(material.category)) score += 3;

            // Complexity preference  
            const complexityLevel = { 'pemula': 1, 'menengah': 2, 'lanjut': 3 }[material.level];
            const preferredComplexity = { 'low': 1, 'medium': 2, 'high': 3 }[preferences.preferredComplexity];
            if (complexityLevel === preferredComplexity) score += 2;

            // Duration preference
            const duration = parseInt(material.duration);
            const durationScore = preferences.preferredDuration === 'short' ? (duration <= 3 ? 2 : 0) :
                preferences.preferredDuration === 'medium' ? (duration >= 3 && duration <= 8 ? 2 : 0) :
                    preferences.preferredDuration === 'long' ? (duration > 8 ? 2 : 0) : 0;
            score += durationScore;

            // Rating bonus
            score += (material.rating || 0) / 5;

            // Progress bonus (prioritize partially completed)
            if (material.progress > 0 && material.progress < 100) score += 1;

            return { ...material, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);

    return scoredMaterials;
}

function renderMoodMaterialsPelatihan(materials) {
    const container = document.getElementById('moodMaterialsList');
    const countContainer = document.getElementById('materialCount');

    if (!container) return;
    if (countContainer) countContainer.textContent = `${materials.length} Materi`;

    container.innerHTML = materials.map(material => {
        const levelColor = material.level === 'pemula' ? 'emerald' : material.level === 'menengah' ? 'amber' : 'red';
        const difficultyIcon = material.level === 'pemula' ? 'fa-seedling' : material.level === 'menengah' ? 'fa-chart-line' : 'fa-rocket';

        return `
            <div class="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group material-card">
                <div class="flex items-start gap-4 mb-4">
                    <div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <img src="${material.image}" alt="${material.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
                    </div>
                    <div class="flex-1 min-w-0">
                        <h5 class="font-outfit text-lg font-bold text-slate-900 mb-2 line-clamp-2">${material.title}</h5>
                        <div class="flex items-center gap-3 text-sm text-slate-600 mb-2">
                            <span class="flex items-center">
                                <i class="fas ${difficultyIcon} text-${levelColor}-500 mr-1"></i>
                                ${material.level.charAt(0).toUpperCase() + material.level.slice(1)}
                            </span>
                            <span class="flex items-center">
                                <i class="fas fa-clock text-slate-400 mr-1"></i>
                                ${material.duration}
                            </span>
                            <span class="flex items-center">
                                <i class="fas fa-book text-slate-400 mr-1"></i>
                                ${material.materials} materi
                            </span>
                        </div>
                        ${material.rating > 0 ? `
                            <div class="flex items-center gap-2 text-sm">
                                <div class="flex text-accent-500">
                                    ${'★'.repeat(Math.floor(material.rating))}${'☆'.repeat(5 - Math.floor(material.rating))}
                                </div>
                                <span class="text-slate-500">${material.rating} (${material.reviews} reviews)</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
                
                <p class="text-slate-600 text-sm mb-4 line-clamp-2">${material.description}</p>
                
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        ${material.progress > 0 ? `
                            <div class="flex items-center gap-2">
                                <div class="w-20 bg-slate-200 rounded-full h-2">
                                    <div class="bg-${levelColor}-500 h-2 rounded-full" style="width: ${material.progress}%"></div>
                                </div>
                                <span class="text-xs text-slate-500">${material.progress}%</span>
                            </div>
                        ` : `
                            <span class="px-2 py-1 bg-${levelColor}-100 text-${levelColor}-800 rounded-full text-xs font-semibold">
                                ${material.status === 'available' ? 'Tersedia' : material.status === 'coming_soon' ? 'Segera' : 'Gratis'}
                            </span>
                        `}
                    </div>
                    
                    ${material.status === 'available' ? `
                        <button onclick="startLearningPelatihan(${material.id})" class="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2 btn-start">
                            <i class="fas fa-play text-xs"></i>
                            ${material.progress > 0 ? 'Lanjutkan' : 'Mulai Belajar'}
                        </button>
                    ` : material.status === 'coming_soon' ? `
                        <button class="px-4 py-2 bg-slate-300 text-slate-500 rounded-lg cursor-not-allowed text-sm font-semibold">
                            Coming Soon
                        </button>
                    ` : `
                        <button class="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg text-sm font-semibold">
                            Upgrade Gratis
                        </button>
                    `}
                </div>
            </div>
        `;
    }).join('');

    // Add empty state if no materials
    if (materials.length === 0) {
        container.innerHTML = `
            <div class="col-span-2 text-center py-12">
                <div class="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i class="fas fa-search text-2xl text-slate-400"></i>
                </div>
                <h5 class="font-outfit text-lg font-semibold text-slate-900 mb-2">Belum Ada Materi</h5>
                <p class="text-slate-600">Materi untuk mood ini sedang dalam pengembangan. Coba mood lainnya!</p>
            </div>
        `;
    }
}

function startLearningPelatihan(materialId) {
    const material = [...courseData, ...popularMaterials].find(m => m.id === materialId);
    if (material) {
        // Update button to loading state
        const button = event.target.closest('button');
        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Mempersiapkan...';
        button.disabled = true;

        // Track learning start
        trackLearningStartPelatihan(material);

        // Simulate course preparation
        setTimeout(() => {
            // Restore button (in case user is still on page)
            button.innerHTML = originalContent;
            button.disabled = false;

            // Navigate to course detail
            window.location.href = `detail-course.html?id=${materialId}&mood=${getCurrentMoodPelatihan()}`;
        }, 1500);
    }
}

function getCurrentMoodPelatihan() {
    const activeBtn = document.querySelector('.mood-btn.ring-4');
    return activeBtn ? activeBtn.getAttribute('data-mood') : null;
}

function trackLearningStartPelatihan(material) {
    // Learning analytics
    const analytics = {
        event: 'learning_started_pelatihan',
        material_id: material.id,
        material_title: material.title,
        category: material.category,
        level: material.level,
        mood: getCurrentMoodPelatihan(),
        timestamp: new Date().toISOString(),
        user_session: generateSessionId()
    };
    console.log('Learning Analytics:', analytics);
}

function trackMoodSelectionPelatihan(mood, materialCount) {
    const analytics = {
        event: 'mood_selected_pelatihan',
        mood: mood,
        materials_found: materialCount,
        timestamp: new Date().toISOString(),
        user_session: generateSessionId()
    };
    console.log('Mood Analytics:', analytics);
}

// ==================== FILTER MATERIALS BY MOOD ====================

function filterMaterialsByMoodPelatihan(mood) {
    const allMaterials = [...courseData, ...popularMaterials];
    let filteredMaterials = [];

    switch (mood) {
        case 'semangat':
            // Untuk semangat tinggi - materi advanced dan leadership
            filteredMaterials = allMaterials.filter(m =>
                m.level === 'lanjut' ||
                m.category === 'leadership' ||
                m.keywords.includes('scaling') ||
                m.keywords.includes('growth') ||
                m.keywords.includes('strategic')
            );
            break;

        case 'santai':
            // Untuk mood santai - materi fundamental dan pemula
            filteredMaterials = allMaterials.filter(m =>
                m.level === 'pemula' ||
                m.keywords.includes('fundamental') ||
                m.keywords.includes('dasar')
            );
            break;

        case 'bingung':
            // Untuk yang bingung - panduan step-by-step
            filteredMaterials = allMaterials.filter(m =>
                m.keywords.includes('dasar') ||
                m.keywords.includes('fundamental') ||
                m.keywords.includes('pemula') ||
                m.keywords.includes('planning') ||
                m.title.toLowerCase().includes('panduan')
            );
            break;

        case 'fokus':
            // Untuk fokus tinggi - materi analytical dan detailed
            filteredMaterials = allMaterials.filter(m =>
                m.keywords.includes('data') ||
                m.keywords.includes('planning') ||
                m.keywords.includes('strategic') ||
                m.keywords.includes('financial') ||
                m.keywords.includes('analytics')
            );
            break;

        case 'optimis':
            // Untuk optimis - branding dan marketing
            filteredMaterials = allMaterials.filter(m =>
                m.category === 'pemasaran' ||
                m.keywords.includes('branding') ||
                m.keywords.includes('marketing') ||
                m.keywords.includes('social media')
            );
            break;

        case 'serius':
            // Untuk serius - financial dan business modeling
            filteredMaterials = allMaterials.filter(m =>
                m.category === 'keuangan' ||
                m.keywords.includes('financial') ||
                m.keywords.includes('budgeting') ||
                m.keywords.includes('business')
            );
            break;

        default:
            filteredMaterials = allMaterials.slice(0, 4); // Default fallback
    }

    // Limit to top 6 materials and prioritize available ones
    return filteredMaterials
        .filter(m => m.status === 'available')
        .sort((a, b) => (b.rating || 0) - (a.rating || 0))
        .slice(0, 6);
}

// ==================== MATERIAL INTERACTION TRACKING ====================

function addMaterialInteractionTrackingPelatihan() {
    // Track material card views
    const materialObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const materialElement = entry.target;
                const materialTitle = materialElement.querySelector('h5')?.textContent;
                if (materialTitle) {
                    console.log('Material viewed:', materialTitle);
                }
            }
        });
    }, { threshold: 0.7 });

    // Observe material cards when they're rendered
    setTimeout(() => {
        document.querySelectorAll('.material-card, [class*="bg-white rounded-2xl"]').forEach(card => {
            materialObserver.observe(card);
        });
    }, 2000);
}

// ==================== PELATIHAN MATERI PAGE INITIALIZATION ====================

function initPelatihanMateriPage() {
    // Check if we're on the pelatihan materi page
    if (!document.getElementById('learningPaths')) return;

    // Render all components
    renderHeroStatsPelatihan();
    renderMoodButtonsPelatihan();
    renderLearningPathsPelatihan();
    renderPopularMaterialsPelatihan();
    renderToolsPelatihan();
    renderCommunityStatsPelatihan();

    // Enhanced progress bar animations
    const progressBars = document.querySelectorAll('.progress-bar');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.style.width;
                progressBar.style.width = '0%';

                setTimeout(() => {
                    progressBar.style.width = width;
                }, 200);

                progressObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => progressObserver.observe(bar));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 120,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Keyboard shortcuts for mood selection
    document.addEventListener('keydown', function (e) {
        // 1-6: Select mood
        if (e.key >= '1' && e.key <= '6') {
            const moodKeys = Object.keys(moodDataExtended);
            const index = parseInt(e.key) - 1;
            if (moodKeys[index]) {
                selectMoodPelatihan(moodKeys[index]);
            }
        }

        // Ctrl/Cmd + K for quick search focus
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('searchMaterial');
            if (searchInput) searchInput.focus();
        }

        // Escape to clear search
        if (e.key === 'Escape') {
            const searchInput = document.getElementById('searchMaterial');
            if (searchInput && searchInput.value) {
                searchInput.value = '';
                searchInput.blur();
            }
        }
    });

    // Initialize material tracking
    addMaterialInteractionTrackingPelatihan();

    // Add Easter egg for power users
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

    document.addEventListener('keydown', function (e) {
        konamiCode.push(e.code);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }

        if (konamiCode.length === konamiSequence.length &&
            konamiCode.every((code, index) => code === konamiSequence[index])) {
            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 5000);
        }
    });

    // Add rainbow animation for easter egg
    const rainbowCSS = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    const style = document.createElement('style');
    style.textContent = rainbowCSS;
    document.head.appendChild(style);
}
// ===== HUBUNGI PAGE FUNCTIONALITY =====

// Contact page initialization
function initContactPage() {
    initContactForm();
    initFAQSystem();
    initContactAnimations();
}

// Contact form functionality
function initContactForm() {
    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            event.preventDefault();
            
            if (!form.checkValidity()) {
                event.stopPropagation();
                handleFormValidationErrors(form);
            } else {
                handleFormSubmission(form);
            }

            form.classList.add('was-validated');
        }, false);
    });

    // Real-time validation
    initRealTimeValidation();
}

// Handle form validation errors
function handleFormValidationErrors(form) {
    const invalidInputs = form.querySelectorAll(':invalid');
    
    invalidInputs.forEach(input => {
        input.classList.add('border-red-500', 'shake');
        input.classList.remove('border-slate-300', 'border-emerald-500');
        
        // Remove shake animation after it completes
        setTimeout(() => input.classList.remove('shake'), 500);
    });

    // Focus on first invalid input
    if (invalidInputs.length > 0) {
        invalidInputs[0].focus();
    }
}

// Handle successful form submission
function handleFormSubmission(form) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Mengirim...';
    submitBtn.disabled = true;
    submitBtn.classList.add('btn-loading');

    // Simulate form submission
    setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.disabled = false;
        submitBtn.classList.remove('btn-loading');
        
        showFormSuccess(form);
    }, 2000);
}

// Show form success message
function showFormSuccess(form) {
    form.style.display = 'none';

    const successMessage = document.createElement('div');
    successMessage.className = 'success-message rounded-xl p-6 mt-4';
    successMessage.innerHTML = `
        <div class="flex items-center mb-4">
            <div class="flex-shrink-0">
                <i class="fas fa-check-circle text-emerald-500 text-2xl"></i>
            </div>
            <div class="ml-4">
                <h4 class="text-lg font-semibold text-emerald-800">Terima kasih!</h4>
                <p class="text-emerald-700">Pesan Anda telah kami terima dengan baik.</p>
            </div>
        </div>
        <div class="bg-emerald-50 rounded-lg p-4 mb-4">
            <p class="text-emerald-700 text-sm">
                <i class="fas fa-info-circle mr-2"></i>
                Tim kami akan menghubungi Anda dalam 1-2 hari kerja. 
                Silakan cek email Anda secara berkala.
            </p>
        </div>
        <button onclick="resetContactForm()" 
                class="btn-primary text-white px-6 py-3 rounded-lg hover:-translate-y-0.5 transition-all font-semibold">
            <i class="fas fa-paper-plane mr-2"></i>Kirim Pesan Lain
        </button>
    `;

    form.parentNode.insertBefore(successMessage, form.nextSibling);
    
    // Scroll to success message
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Reset contact form
function resetContactForm() {
    const form = document.querySelector('.needs-validation');
    const successMessage = document.querySelector('.success-message');

    if (successMessage) {
        successMessage.remove();
    }

    form.reset();
    form.style.display = 'block';
    form.classList.remove('was-validated');

    // Reset all input styles
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.classList.remove('border-red-500', 'border-emerald-500');
        input.classList.add('border-slate-300');
    });

    // Focus on first input
    const firstInput = form.querySelector('input');
    if (firstInput) {
        firstInput.focus();
    }
}

// Real-time form validation
function initRealTimeValidation() {
    document.querySelectorAll('.contact-input').forEach(input => {
        input.addEventListener('input', function() {
            if (this.checkValidity()) {
                this.classList.remove('border-red-500');
                this.classList.add('border-emerald-500');
            } else if (this.value.length > 0) {
                this.classList.remove('border-emerald-500');
                this.classList.add('border-red-500');
            } else {
                this.classList.remove('border-red-500', 'border-emerald-500');
                this.classList.add('border-slate-300');
            }
        });

        input.addEventListener('blur', function() {
            if (this.hasAttribute('required') && !this.checkValidity()) {
                this.classList.add('border-red-500');
                this.classList.remove('border-emerald-500');
            }
        });

        input.addEventListener('focus', function() {
            this.parentElement.classList.add('transform', 'scale-105');
        });

        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('transform', 'scale-105');
        });
    });
}

// FAQ System
function initFAQSystem() {
    // Add FAQ numbers
    document.querySelectorAll('.faq-item').forEach((item, index) => {
        const button = item.querySelector('button');
        const iconContainer = button.querySelector('.w-8, .w-10');
        
        if (iconContainer) {
            iconContainer.innerHTML = `<span class="font-bold text-sm">${index + 1}</span>`;
        }
    });

    // Add keyboard navigation for FAQ
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeFAQ();
        }
        
        if (e.key === 'ArrowDown' && e.target.closest('.faq-item')) {
            e.preventDefault();
            navigateFAQ('down');
        }
        
        if (e.key === 'ArrowUp' && e.target.closest('.faq-item')) {
            e.preventDefault();
            navigateFAQ('up');
        }
    });
}

// FAQ toggle function (global function called from HTML)
function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    const content = faqItem.querySelector('.faq-content');
    const toggle = faqItem.querySelector('.faq-toggle');
    const isActive = faqItem.classList.contains('active');

    // Close all other FAQ items
    document.querySelectorAll('.faq-item.active').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
            const otherContent = item.querySelector('.faq-content');
            const otherToggle = item.querySelector('.faq-toggle');
            if (otherContent) otherContent.style.maxHeight = '0';
            if (otherToggle) otherToggle.classList.remove('rotate-180');
        }
    });

    // Toggle current FAQ item
    if (isActive) {
        faqItem.classList.remove('active');
        content.style.maxHeight = '0';
        toggle.classList.remove('rotate-180');
    } else {
        faqItem.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        toggle.classList.add('rotate-180');
        
        // Scroll to FAQ item
        setTimeout(() => {
            faqItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
    }
}

// Close all FAQ items
function closeFAQ() {
    document.querySelectorAll('.faq-item.active').forEach(item => {
        item.classList.remove('active');
        const content = item.querySelector('.faq-content');
        const toggle = item.querySelector('.faq-toggle');
        if (content) content.style.maxHeight = '0';
        if (toggle) toggle.classList.remove('rotate-180');
    });
}

// Navigate FAQ with keyboard
function navigateFAQ(direction) {
    const currentFAQ = document.activeElement.closest('.faq-item');
    if (!currentFAQ) return;

    const allFAQs = Array.from(document.querySelectorAll('.faq-item'));
    const currentIndex = allFAQs.indexOf(currentFAQ);
    
    let nextIndex;
    if (direction === 'down') {
        nextIndex = currentIndex + 1;
        if (nextIndex >= allFAQs.length) nextIndex = 0;
    } else {
        nextIndex = currentIndex - 1;
        if (nextIndex < 0) nextIndex = allFAQs.length - 1;
    }

    const nextFAQ = allFAQs[nextIndex];
    const nextButton = nextFAQ.querySelector('button');
    if (nextButton) {
        nextButton.focus();
    }
}

// Contact animations
function initContactAnimations() {
    // Add hover effects to contact cards
    document.querySelectorAll('.contact-info-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = '';
            }
        });
    });

    // Add form animation enhancements
    const formInputs = document.querySelectorAll('.contact-input');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.closest('.form-group')?.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            this.closest('.form-group')?.classList.remove('focused');
        });
    });
}

// Contact page specific keyboard shortcuts
function initContactKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to submit form
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const form = document.querySelector('.needs-validation');
            if (form && document.activeElement.tagName !== 'TEXTAREA') {
                e.preventDefault();
                form.dispatchEvent(new Event('submit'));
            }
        }

        // Alt + 1-4 to jump to contact methods
        if (e.altKey && e.key >= '1' && e.key <= '4') {
            e.preventDefault();
            const contactMethods = document.querySelectorAll('.contact-info-card');
            const index = parseInt(e.key) - 1;
            if (contactMethods[index]) {
                contactMethods[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
                contactMethods[index].classList.add('ring-4', 'ring-primary-300');
                setTimeout(() => {
                    contactMethods[index].classList.remove('ring-4', 'ring-primary-300');
                }, 2000);
            }
        }
    });
}

// Enhanced form submission with better UX
function enhancedFormSubmission(formData) {
    // Create FormData object
    const data = new FormData();
    
    // Add form fields
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('phone', formData.phone || '');
    data.append('subject', formData.subject);
    data.append('message', formData.message);
    data.append('newsletter', formData.newsletter || false);
    
    // Add metadata
    data.append('timestamp', new Date().toISOString());
    data.append('page_url', window.location.href);
    data.append('user_agent', navigator.userAgent);

    // Log form submission (replace with actual API call)
    console.log('Form submission:', Object.fromEntries(data));
    
    return Promise.resolve({ success: true });
}

// Initialize contact page functionality
function initContactPageFull() {
    if (document.querySelector('.needs-validation') || document.querySelector('.faq-item')) {
        initContactPage();
        initContactKeyboardShortcuts();
        
        // Add custom validation messages
        setCustomValidationMessages();
    }
}

// Set custom validation messages
function setCustomValidationMessages() {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectSelect = document.getElementById('subject');
    const messageTextarea = document.getElementById('message');

    if (nameInput) {
        nameInput.addEventListener('invalid', function() {
            if (this.value === '') {
                this.setCustomValidity('Nama lengkap harus diisi');
            } else {
                this.setCustomValidity('');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('invalid', function() {
            if (this.value === '') {
                this.setCustomValidity('Email harus diisi');
            } else if (!this.value.includes('@')) {
                this.setCustomValidity('Format email tidak valid');
            } else {
                this.setCustomValidity('');
            }
        });
    }

    if (subjectSelect) {
        subjectSelect.addEventListener('invalid', function() {
            this.setCustomValidity('Silakan pilih subjek pesan');
        });
    }

    if (messageTextarea) {
        messageTextarea.addEventListener('invalid', function() {
            if (this.value === '') {
                this.setCustomValidity('Pesan harus diisi');
            } else if (this.value.length < 10) {
                this.setCustomValidity('Pesan minimal 10 karakter');
            } else {
                this.setCustomValidity('');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    initPelatihanMateriPage();
    initMobileMenu();
    initNavbarScroll();
    initMateriCards();
    initMoodSelection();
    initializeModalEvents();
    initContactPageFull();

    if (document.querySelector('a[href^="#"]')) {
        initSmoothScrolling();
    }

    if (document.querySelector('.sidebar-link')) {
        initSidebarNavigation();
        initScrollSpy();
    }
    
    if (document.getElementById('checkResult')) {
        initChecklistFunctionality();
    }

    if (document.querySelector('.feature-item')) {
        initializeFeatureAccordion();
    }

    if (document.getElementById('financialCalculator')) {
        initFinancialPage();
    }

    if (document.querySelector('.filter-btn') || document.querySelector('.flip-card')) {
        initKisahSuksesPage();
    }
});