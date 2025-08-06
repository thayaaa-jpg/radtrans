const vitaData = {
  "website_basic_info": {
    "name": "Vita",
    "tagline": "Naikkan Level Bisnismu!",
    "description": "Platform edukasi interaktif untuk membantu UMKM lokal belajar bisnis secara mandiri, gratis, dan efektif",
    "target_audience": "UMKM Indonesia",
    "location": "Yogyakarta, Indonesia",
    "email": "support@vita.com",
    "phone": "+62 859 1264 62972"
  },

  "main_features": {
    "learning_platform": "Platform pembelajaran bisnis online gratis untuk UMKM",
    "mood_based_learning": "Sistem rekomendasi materi berdasarkan mood pengguna",
    "interactive_tools": "Tools simulasi bisnis dan kalkulator finansial",
    "success_stories": "Kisah sukses nyata dari UMKM yang sudah berkembang",
    "community": "Komunitas pembelajaran dengan 12.5k+ active learners"
  },

  "available_pages": [
    {
      "page": "Beranda",
      "url": "index.html",
      "content": "Halaman utama dengan overview platform dan statistik"
    },
    {
      "page": "Tentang Kami",
      "url": "tentang.html",
      "content": "Informasi tentang tim, misi, visi, dan tujuan Vita"
    },
    {
      "page": "Panduan Memulai",
      "url": "panduan-memulai.html",
      "content": "Panduan step-by-step memulai usaha dari nol dengan checklist lengkap"
    },
    {
      "page": "Pelatihan & Materi",
      "url": "pelatihan-materi.html",
      "content": "Katalog lengkap semua materi pembelajaran dan tools interaktif"
    },
    {
      "page": "Kisah Sukses",
      "url": "kisah-sukses.html",
      "content": "Studi kasus UMKM sukses dengan detail strategi dan hasil"
    },
    {
      "page": "Hubungi Kami",
      "url": "hubungi.html",
      "content": "Informasi kontak dan cara menghubungi tim Vita"
    }
  ],

  "learning_categories": [
    {
      "id": "pemula",
      "category": "Untuk Pemula",
      "description": "Mulai dari nol hingga memahami dasar-dasar bisnis. Foundation yang solid untuk perjalanan entrepreneurship",
      "topics": ["Ide bisnis", "Analisis pasar", "Izin usaha", "Modal awal"],
      "icon": "fas fa-play-circle",
      "level": "Pemula",
      "materials": 25,
      "status": "Gratis"
    },
    {
      "id": "pemasaran",
      "category": "Pemasaran & Promosi",
      "description": "Strategi marketing digital dan konvensional. Dari social media marketing hingga traditional advertising",
      "topics": ["Social media marketing", "Content creation", "Branding", "Promosi"],
      "icon": "fas fa-bullhorn",
      "level": "Menengah",
      "materials": 18,
      "status": "Gratis",
      "detailed_content": {
        "why_digital_marketing": {
          "importance": "78% konsumen Indonesia mencari informasi produk secara online sebelum membeli",
          "benefits": [
            "Jangkauan tanpa batas - bisa menjangkau seluruh Indonesia bahkan dunia",
            "Biaya efektif - mulai dari Rp 50.000 sudah bisa beriklan di Facebook dan Instagram",
            "Data & Analytics - pantau performa promosi secara real-time",
            "Target yang tepat - iklan berdasarkan usia, lokasi, minat, dan perilaku"
          ]
        },
        "social_media_platforms": [
          {
            "platform": "Instagram",
            "best_for": ["Fashion", "Makanan", "Kerajinan", "Desain"],
            "target_age": "18-34 tahun",
            "key_features": ["Reels", "Shopping Tag", "Stories"],
            "tips": ["Gunakan Reels untuk reach maksimal", "Aktifkan Instagram Shopping", "Tampilkan behind-the-scenes", "Gunakan hashtag lokal"]
          },
          {
            "platform": "TikTok",
            "best_for": ["Tutorial", "Hiburan", "Demo Produk"],
            "target_age": "16-24 tahun",
            "key_features": ["TikTok Shop", "Viral Content"],
            "tips": ["Buat konten tutorial produk", "Manfaatkan tren dan lagu populer", "Tampilkan testimoni kreatif", "Gunakan TikTok Live untuk Q&A"]
          },
          {
            "platform": "Facebook",
            "best_for": ["Target pasar luas 25-54 tahun", "Produk/jasa untuk segala usia", "Komunitas dan grup diskusi"],
            "key_features": ["Facebook Page", "Groups", "Marketplace", "Events"],
            "tips": ["Buat Facebook Group untuk komunitas", "Gunakan Facebook Marketplace", "Manfaatkan fitur polling", "Posting konsisten 1-2x sehari"]
          },
          {
            "platform": "WhatsApp",
            "best_for": ["Komunikasi langsung dengan pelanggan", "Customer service personal", "Konfirmasi pesanan dan pembayaran"],
            "key_features": ["WhatsApp Business", "Katalog", "Status", "Auto Reply"],
            "tips": ["Gunakan WhatsApp Business", "Siapkan template pesan FAQ", "Buat katalog produk lengkap", "Gunakan Status untuk promosi"]
          }
        ]
      }
    },
    {
      "id": "keuangan", 
      "category": "Manajemen Keuangan",
      "description": "Mengelola keuangan bisnis dengan baik. Pembukuan, cash flow, pajak, dan perencanaan finansial",
      "topics": ["Pembukuan", "Cash flow", "Budgeting", "Pajak"],
      "icon": "fas fa-calculator",
      "level": "Menengah",
      "materials": 22,
      "status": "Gratis",
      "detailed_content": {
        "importance": {
          "statistics": "70% UMKM tutup dalam 5 tahun pertama karena masalah pengelolaan keuangan",
          "main_problems": [
            "Cash flow negatif - kehabisan uang tunai meskipun bisnis menguntungkan",
            "Tidak ada visibilitas - pemilik tidak tahu kondisi keuangan real-time bisnisnya"
          ]
        },
        "five_pillars": [
          {
            "pillar": "Pisahkan Keuangan Pribadi & Bisnis",
            "description": "Buka rekening bank khusus bisnis, tetapkan gaji bulanan untuk diri sendiri"
          },
          {
            "pillar": "Pahami Cash Flow (Arus Kas)", 
            "description": "Formula: Kas Masuk - Kas Keluar = Sisa Kas untuk operasional bulan depan"
          },
          {
            "pillar": "Dana Darurat Bisnis",
            "description": "Minimal 3-6 bulan biaya operasional. Sisihkan 10-20% keuntungan bulanan"
          },
          {
            "pillar": "Pahami Unit Economics",
            "description": "Tahu untung/rugi per unit produk yang dijual"
          },
          {
            "pillar": "Review Keuangan Berkala", 
            "description": "Harian: cek saldo kas. Mingguan: rekonsiliasi bank. Bulanan: laporan laba rugi"
          }
        ]
      }
    },
    {
      "id": "digital",
      "category": "Transformasi Digital",
      "description": "Digitalisasi bisnis untuk era modern. Website, e-commerce, automation, dan teknologi terkini",
      "topics": ["Website", "E-commerce", "Automation", "Digital Tools"],
      "icon": "fas fa-laptop-code",
      "level": "Lanjut", 
      "materials": 15,
      "status": "Gratis"
    },
    {
      "id": "operasional",
      "category": "Operasional & Produksi", 
      "description": "Efisiensi operasional bisnis. Supply chain management, quality control, dan process optimization",
      "topics": ["Supply Chain", "Quality Control", "Process Optimization", "Customer Service"],
      "icon": "fas fa-cogs",
      "level": "Menengah",
      "materials": 12,
      "status": "Gratis"
    },
    {
      "id": "leadership",
      "category": "Manajemen & Leadership",
      "description": "Memimpin tim dan mengelola SDM. Team building, motivasi, performance management, dan company culture",
      "topics": ["Team Building", "Leadership", "HR Management", "Company Culture"],
      "icon": "fas fa-users", 
      "level": "Lanjut",
      "materials": 8,
      "status": "Gratis"
    }
  ],

  "main_courses": [
    {
      "id": 1,
      "title": "Pemula Total",
      "category": "pemula",
      "level": "pemula", 
      "duration": "8 Jam",
      "materials": 12,
      "rating": 4.8,
      "reviews": 124,
      "learners": 3200,
      "description": "Mulai dari nol hingga memahami dasar-dasar bisnis. Cocok untuk yang baru memulai atau ingin memantapkan fondasi",
      "status": "available"
    },
    {
      "id": 2,
      "title": "Marketing Master", 
      "category": "pemasaran",
      "level": "menengah",
      "duration": "12 Jam",
      "materials": 18,
      "rating": 4.9,
      "reviews": 89,
      "learners": 2400,
      "description": "Kuasai semua aspek pemasaran digital dan konvensional. Dari media sosial hingga strategi branding yang efektif",
      "status": "available"
    },
    {
      "id": 3,
      "title": "Digital Transformation",
      "category": "digital",
      "level": "lanjut",
      "duration": "10 Jam", 
      "materials": 15,
      "rating": 5.0,
      "reviews": 23,
      "learners": 945,
      "description": "Transformasi bisnis ke era digital. Otomatisasi, analitik data, dan strategi teknologi untuk skala bisnis",
      "status": "available"
    },
    {
      "id": 4,
      "title": "Financial Management",
      "category": "keuangan",
      "level": "menengah",
      "duration": "9 Jam",
      "materials": 14,
      "rating": 4.7,
      "reviews": 156, 
      "learners": 1800,
      "description": "Mengelola keuangan bisnis dengan baik. Pembukuan, cash flow, investasi, dan perencanaan keuangan jangka panjang",
      "status": "available"
    },
    {
      "id": 5,
      "title": "Scale & Growth",
      "category": "operasional",
      "level": "lanjut",
      "duration": "15 Jam",
      "materials": 20,
      "rating": 4.6,
      "reviews": 67,
      "learners": 1200,
      "description": "Strategi scaling bisnis dari UMKM ke enterprise. Manajemen tim, ekspansi pasar, dan sustainable growth",
      "status": "available"
    },
    {
      "id": 6,
      "title": "Leadership & Management",
      "category": "leadership", 
      "level": "lanjut",
      "duration": "11 Jam",
      "materials": 16,
      "rating": 0,
      "reviews": 0,
      "learners": 0,
      "description": "Kembangkan skill leadership dan manajemen tim. Building culture, motivasi karyawan, dan strategic planning",
      "status": "coming_soon"
    }
  ],

  "popular_materials": [
    {
      "id": 7,
      "title": "Social Media Marketing untuk UMKM",
      "category": "pemasaran",
      "level": "menengah",
      "duration": "2.5 Jam",
      "materials": 8,
      "rating": 4.9,
      "reviews": 89,
      "learners": 2431,
      "description": "Strategi lengkap mengelola media sosial untuk bisnis. Dari content planning hingga engagement optimization",
      "status": "available",
      "badges": ["⭐ TOP RATED"],
      "detailed_modules": [
        {
          "module": 1,
          "title": "Pengantar Instagram Marketing",
          "duration": "12 min",
          "description": "Memahami potensi Instagram untuk bisnis UMKM"
        },
        {
          "module": 2,
          "title": "Setup Profil Instagram Business", 
          "duration": "15 min",
          "description": "Mengoptimalkan profil untuk menarik followers"
        },
        {
          "module": 3,
          "title": "Content Strategy & Planning",
          "duration": "18 min", 
          "description": "Membuat rencana konten yang engaging"
        },
        {
          "module": 4,
          "title": "Instagram Reels untuk UMKM",
          "duration": "22 min",
          "description": "Membuat video pendek yang viral"
        },
        {
          "module": 5,
          "title": "Instagram Stories Strategy",
          "duration": "16 min",
          "description": "Maksimalkan fitur Stories untuk engagement"
        },
        {
          "module": 6,
          "title": "Instagram Shopping & Product Tags",
          "duration": "20 min",
          "description": "Menjual langsung melalui Instagram"
        },
        {
          "module": 7,
          "title": "Analytics & Performance Tracking",
          "duration": "14 min",
          "description": "Mengukur keberhasilan strategi marketing"
        },
        {
          "module": 8,
          "title": "Quiz & Sertifikat",
          "duration": "10 min",
          "description": "Uji pemahaman dan dapatkan sertifikat"
        }
      ]
    },
    {
      "id": 8,
      "title": "Financial Planning & Budgeting",
      "category": "keuangan",
      "level": "pemula", 
      "duration": "3 Jam",
      "materials": 10,
      "rating": 4.7,
      "reviews": 156,
      "learners": 1800,
      "description": "Perencanaan keuangan bisnis yang solid. Cash flow management, budgeting, dan investment planning",
      "status": "available",
      "badges": ["🔥 TRENDING"]
    },
    {
      "id": 9,
      "title": "Digital Transformation Roadmap",
      "category": "digital",
      "level": "lanjut",
      "duration": "4 Jam",
      "materials": 12,
      "rating": 5.0,
      "reviews": 23,
      "learners": 945, 
      "description": "Panduan step-by-step transformasi bisnis ke digital. Dari website hingga e-commerce dan automation",
      "status": "available",
      "badges": ["🆕 NEW"]
    },
    {
      "id": 10,
      "title": "Customer Service Excellence",
      "category": "operasional",
      "level": "menengah",
      "duration": "2 Jam",
      "materials": 6,
      "rating": 4.8,
      "reviews": 67,
      "learners": 1500,
      "description": "Membangun customer service yang luar biasa. Handling complaints, building loyalty, dan customer retention",
      "status": "available",
      "badges": ["💎 ESSENTIAL"]
    }
  ],

  "mood_learning_system": {
    "description": "Sistem yang memberikan rekomendasi materi berdasarkan mood/perasaan pengguna",
    "available_moods": [
      {
        "mood": "semangat",
        "label": "Semangat",
        "subtitle": "Energy Tinggi",
        "description": "Luar biasa! Semangat tinggi kamu akan membantu dalam pembelajaran advanced. Mari fokus pada strategi scaling dan leadership bisnis!",
        "recommendation": "Advanced Business Strategy & Leadership",
        "icon": "fas fa-fire",
        "color": "from-red-500 to-orange-500"
      },
      {
        "mood": "santai",
        "label": "Santai", 
        "subtitle": "Rileks",
        "description": "Perfect! Mood santai sangat cocok untuk pembelajaran fundamental. Mari mulai dengan dasar-dasar bisnis yang solid.",
        "recommendation": "Fundamental Bisnis & Mindset Entrepreneur",
        "icon": "fas fa-coffee",
        "color": "from-blue-500 to-cyan-500"
      },
      {
        "mood": "bingung",
        "label": "Bingung",
        "subtitle": "Butuh Arahan", 
        "description": "Tidak apa-apa, setiap entrepreneur pernah mengalami fase ini. Mari mulai dengan panduan step-by-step yang mudah diikuti.",
        "recommendation": "Panduan Lengkap: Dari Ide ke Eksekusi",
        "icon": "fas fa-question",
        "color": "from-amber-500 to-yellow-500"
      },
      {
        "mood": "fokus",
        "label": "Fokus",
        "subtitle": "Konsentrasi",
        "description": "Mantap! Fokus tinggi akan memaksimalkan hasil pembelajaran. Saatnya deep dive ke analisis dan strategi detail.",
        "recommendation": "Deep Dive Analytics & Strategic Planning", 
        "icon": "fas fa-crosshairs",
        "color": "from-emerald-500 to-green-500"
      },
      {
        "mood": "optimis",
        "label": "Optimis",
        "subtitle": "Positif",
        "description": "Mindset optimis adalah asset terbesar entrepreneur! Mari belajar cara membangun brand yang kuat dan memorable.",
        "recommendation": "Brand Building & Customer Experience",
        "icon": "fas fa-star",
        "color": "from-pink-500 to-rose-500"
      },
      {
        "mood": "serius",
        "label": "Serius",
        "subtitle": "Profesional", 
        "description": "Komitmen tinggi adalah kunci sukses! Saatnya menguasai financial planning dan business model yang profitable.",
        "recommendation": "Financial Mastery & Business Modeling",
        "icon": "fas fa-briefcase",
        "color": "from-slate-600 to-slate-700"
      }
    ]
  },

  "interactive_tools": [
    {
      "id": 1,
      "title": "Financial Calculator",
      "subtitle": "Hitung ROI, Break Even Point, dan proyeksi keuangan",
      "function": "Hitung ROI, Break Even Point, proyeksi keuangan, analisis kesehatan finansial",
      "description": "Tool perhitungan keuangan bisnis yang membantu Anda membuat keputusan investasi dan perencanaan modal yang tepat",
      "icon": "fas fa-calculator", 
      "color": "from-primary-500 to-primary-700",
      "status": "Tersedia Gratis",
      "available": true
    },
    {
      "id": 2,
      "title": "Marketing Simulator",
      "subtitle": "Simulasi strategi pemasaran dan budget allocation",
      "function": "Simulasi strategi pemasaran dan budget allocation",
      "description": "Coba berbagai strategi marketing dalam lingkungan simulasi untuk melihat dampaknya pada bisnis tanpa risiko kerugian",
      "icon": "fas fa-chart-line",
      "color": "from-accent-500 to-accent-600",
      "status": "Tersedia Gratis",
      "available": true
    },
    {
      "id": 3,
      "title": "Business Assessment",
      "subtitle": "Evaluasi kesehatan dan potensi bisnis Anda",
      "function": "Evaluasi kesehatan dan potensi bisnis",
      "description": "Kuis komprehensif untuk menganalisis strength, weakness, dan opportunity bisnis Anda dengan rekomendasi actionable",
      "icon": "fas fa-brain",
      "color": "from-purple-500 to-purple-700", 
      "status": "Tersedia Gratis",
      "available": true
    },
    {
      "id": 4,
      "title": "Business Plan Generator",
      "subtitle": "Buat business plan profesional dengan mudah",
      "function": "Buat business plan profesional",
      "description": "Template dan wizard interaktif untuk membuat business plan yang comprehensive dan investor-ready",
      "icon": "fas fa-clipboard-check",
      "color": "from-blue-500 to-blue-700",
      "status": "Coming Soon",
      "available": false
    }
  ],

  "success_stories": [
    {
      "name": "Bu Darmi",
      "business": "Bakso Legendaris",
      "location": "Yogyakarta",
      "improvement": "300% peningkatan omset",
      "key_strategy": "Branding konsisten dan optimasi GoFood",
      "results": "2 outlet, 1000+ order/hari, rating 4.8 di GoFood"
    },
    {
      "name": "Mas Fikri",
      "business": "Laundry Sukses",
      "location": "Jakarta", 
      "improvement": "400% peningkatan omset",
      "key_strategy": "Sistem pelayanan standar dan digitalisasi",
      "results": "4 cabang, 500+ pelanggan tetap, 15 karyawan"
    },
    {
      "name": "Mbak Siti",
      "business": "Hijab Handmade",
      "location": "Bandung",
      "improvement": "600% peningkatan penjualan",
      "key_strategy": "Fokus handmade dan ekspor ke luar negeri",
      "results": "Ekspor ke 3 negara, 1000+ produk terjual, 50K+ followers IG"
    }
  ],

  "website_statistics": {
    "active_learners": "12.5k+",
    "success_stories": "850+",
    "satisfaction_rate": "95%",
    "total_materials": "500+",
    "video_tutorials": "50+",
    "simulation_tools": "25+",
    "provinces_reached": "34 provinsi",
    "total_students": "10k+"
  },

  "pricing_model": {
    "basic_access": "100% Gratis",
    "premium_features": "Semua fitur gratis",
    "tools": "Semua tools gratis",
    "community": "Akses komunitas gratis",
    "support": "Customer support gratis"
  },

  "team_info": [
    {
      "name": "Rasya Athaya Dezukra",
      "role": "UI/UX Designer & Marketing",
      "expertise": "Desain interaktif dan strategi marketing digital"
    },
    {
      "name": "Heru Kristanto", 
      "role": "Web Developer",
      "expertise": "Pengembangan web interaktif dan responsif"
    }
  ],

  "community_features": {
    "whatsapp_group": "Grup diskusi aktif",
    "facebook_community": "Komunitas Facebook",
    "live_sessions": "Webinar mingguan dengan expert",
    "forum_discussion": "Forum tanya jawab dengan mentor",
    "networking": "Connect dengan business partners"
  },

  "business_checklist": {
    "description": "Checklist lengkap untuk memulai usaha",
    "total_items": 10,
    "categories": [
      "Persiapan awal (ide, target market, analisis pesaing)",
      "Validasi & testing (uji produk, penetapan harga)",
      "Branding & marketing (logo, media sosial)",
      "Legal & operasional (izin, pembukuan, modal)"
    ]
  },

  "common_questions_answers": [
    {
      "question": "Apakah semua materi di Vita benar-benar gratis?",
      "answer": "Ya, 100% gratis. Semua materi pembelajaran, tools, dan akses komunitas tidak dikenakan biaya."
    },
    {
      "question": "Siapa yang bisa belajar di Vita?",
      "answer": "Vita didesain khusus untuk pelaku UMKM Indonesia, mulai dari yang baru mau memulai usaha hingga yang sudah berjalan dan ingin berkembang."
    },
    {
      "question": "Bagaimana cara memulai belajar di Vita?",
      "answer": "Cukup pilih mood Anda saat ini untuk mendapat rekomendasi materi yang sesuai, atau langsung pilih kategori yang diminati di halaman Pelatihan & Materi."
    },
    {
      "question": "Platform media sosial mana yang paling cocok untuk bisnis saya?",
      "answer": "Instagram cocok untuk fashion, makanan, kerajinan (target 18-34 tahun). TikTok untuk tutorial dan demo produk (target 16-24 tahun). Facebook untuk target luas 25-54 tahun. WhatsApp untuk customer service personal."
    },
    {
      "question": "Bagaimana cara mengelola keuangan bisnis yang benar?",
      "answer": "Terapkan 5 pilar: pisahkan keuangan pribadi & bisnis, pahami cash flow, siapkan dana darurat 3-6 bulan, pahami unit economics, dan review keuangan berkala. Gunakan aplikasi seperti BukuWarung atau Si Apik untuk pencatatan."
    },
    {
      "question": "Tools gratis apa saja yang bisa saya gunakan untuk marketing?",
      "answer": "Canva untuk desain konten, CapCut untuk edit video, Meta Business Suite untuk manage Instagram & Facebook, Google Business Profile untuk tampil di Google Maps."
    },
    {
      "question": "Bagaimana cara bergabung dengan komunitas?",
      "answer": "Anda bisa join WhatsApp Group atau Facebook Community melalui link yang tersedia di website."
    }
  ]
}
const GEMINI_API_KEY = 'AIzaSyCqiDih6hR-GelMuclkkA0DJfFoUU-k6_c'; 
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

class VitaAIAssistant {
    constructor() {
        this.chatOpen = false;
        this.isTyping = false;
        this.initializeElements();
        this.attachEventListeners();
        this.showTooltipAfterDelay();
    }

    initializeElements() {
        this.assistantBtn = document.getElementById('aiAssistantBtn');
        this.chatPopup = document.getElementById('chatPopup');
        this.closeChatBtn = document.getElementById('closeChatBtn');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.helperTooltip = document.getElementById('helperTooltip');
    }

    attachEventListeners() {
        this.assistantBtn.addEventListener('click', () => this.toggleChat());
        this.closeChatBtn.addEventListener('click', () => this.closeChat());
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Hide tooltip on interaction
        this.assistantBtn.addEventListener('mouseenter', () => {
            this.helperTooltip.classList.remove('opacity-0', 'translate-y-2');
            this.helperTooltip.classList.add('opacity-100', 'translate-y-0');
        });

        this.assistantBtn.addEventListener('mouseleave', () => {
            this.helperTooltip.classList.remove('opacity-100', 'translate-y-0');
            this.helperTooltip.classList.add('opacity-0', 'translate-y-2');
        });
    }

    showTooltipAfterDelay() {
        setTimeout(() => {
            if (!this.chatOpen) {
                this.helperTooltip.classList.remove('opacity-0', 'translate-y-2');
                this.helperTooltip.classList.add('opacity-100', 'translate-y-0');

                setTimeout(() => {
                    this.helperTooltip.classList.remove('opacity-100', 'translate-y-0');
                    this.helperTooltip.classList.add('opacity-0', 'translate-y-2');
                }, 3000);
            }
        }, 5000);
    }

    toggleChat() {
        if (this.chatOpen) {
            this.closeChat();
        } else {
            this.openChat();
        }
    }

    openChat() {
        this.chatPopup.classList.remove('hidden');
        setTimeout(() => {
            this.chatPopup.classList.remove('translate-y-full', 'opacity-0');
            this.chatPopup.classList.add('translate-y-0', 'opacity-100');
        }, 10);
        this.chatOpen = true;
        this.chatInput.focus();

        // Hide tooltip
        this.helperTooltip.classList.remove('opacity-100', 'translate-y-0');
        this.helperTooltip.classList.add('opacity-0', 'translate-y-2');
    }

    closeChat() {
        this.chatPopup.classList.remove('translate-y-0', 'opacity-100');
        this.chatPopup.classList.add('translate-y-full', 'opacity-0');
        setTimeout(() => {
            this.chatPopup.classList.add('hidden');
        }, 500);
        this.chatOpen = false;
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message || this.isTyping) return;

        // Add user message
        this.addMessage(message, 'user');
        this.chatInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        try {
            const response = await this.callGeminiAPI(message);
            this.hideTypingIndicator();
            await this.typeMessage(response, 'ai');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage('Maaf, terjadi kesalahan. Silakan coba lagi.', 'ai');
            console.error('Error:', error);
        }
    }

    addMessage(content, sender, isTyping = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `flex items-start space-x-3 message-bubble ${sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`;

        const avatar = document.createElement('div');
        if (sender === 'user') {
            avatar.className = 'w-10 h-10 bg-gradient-to-r from-accent-400 to-accent-500 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-accent-300';
            avatar.innerHTML = '<i class="fas fa-user text-primary-900 text-sm"></i>';
        } else {
            avatar.className = 'w-10 h-10 bg-gradient-to-r from-primary-100 to-primary-200 rounded-full flex items-center justify-center flex-shrink-0 border-2 border-primary-300';
            avatar.innerHTML = '<i class="fas fa-robot text-primary-600 text-sm"></i>';
        }

        const bubble = document.createElement('div');
        if (sender === 'user') {
            bubble.className = 'bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl rounded-tr-md p-4 max-w-xs shadow-lg';
        } else {
            bubble.className = 'bg-gradient-to-r from-gray-50 to-gray-100 text-gray-800 rounded-2xl rounded-tl-md p-4 max-w-xs shadow-sm border border-gray-200';
        }

        const textContent = document.createElement('p');
        textContent.className = 'text-sm leading-relaxed';

        if (isTyping) {
            textContent.innerHTML = '';
            bubble.appendChild(textContent);
        } else {
            textContent.innerHTML = this.formatMessage(content);
            bubble.appendChild(textContent);
        }

        messageDiv.appendChild(avatar);
        messageDiv.appendChild(bubble);
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();

        return { messageDiv, textContent };
    }

    async typeMessage(content, sender) {
        this.isTyping = true;
        const { textContent } = this.addMessage('', sender, true);
        const formattedContent = this.formatMessage(content);

        // Simple typing effect - add content gradually
        const words = formattedContent.split(' ');
        let currentText = '';

        for (let i = 0; i < words.length; i++) {
            currentText += (i > 0 ? ' ' : '') + words[i];
            textContent.innerHTML = currentText + '<span class="animate-pulse">|</span>';
            this.scrollToBottom();

            // Variable delay for more natural typing
            const delay = Math.random() * 100 + 50;
            await new Promise(resolve => setTimeout(resolve, delay));
        }

        // Remove cursor and finalize
        textContent.innerHTML = currentText;
        this.isTyping = false;
    }

    showTypingIndicator() {
        this.typingIndicator.classList.remove('hidden');
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.typingIndicator.classList.add('hidden');
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 10);
    }

    formatMessage(content) {
        // Clean and convert markdown-style formatting to HTML
        return content
            // Handle bold text **text**
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            // Handle italic text *text* (but not bold that wasn't caught)
            .replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>')
            // Remove any remaining ** or * that weren't formatted
            .replace(/\*\*/g, '')
            .replace(/\*/g, '')
            // Convert numbered lists
            .replace(/^\d+\.\s/gm, '• ')
            // Convert bullet points
            .replace(/^[-•]\s/gm, '• ')
            // Convert line breaks
            .replace(/\n\n/g, '<br><br>')
            .replace(/\n/g, '<br>')
            // Clean up extra spaces
            .replace(/\s+/g, ' ')
            .trim();
    }

    createSystemPrompt() {
        return `Anda adalah AI Assistant untuk platform Vita - platform edukasi bisnis untuk UMKM Indonesia. 

INFORMASI VITA:
- Nama: Vita - "Naikkan Level Bisnismu!"
- Platform edukasi interaktif GRATIS untuk UMKM Indonesia
- Lokasi: Yogyakarta, Indonesia
- Email: support@vita.com
- Phone: +62 859 1264 62972

FITUR UTAMA:
- 500+ materi pembelajaran bisnis GRATIS
- Sistem rekomendasi berdasarkan mood
- Tools interaktif (kalkulator keuangan, simulator bisnis)
- Komunitas 12.5k+ learners aktif
- Kisah sukses 850+ UMKM

KATEGORI PEMBELAJARAN:
1. Untuk Pemula (25 materi): Ide bisnis, analisis pasar, izin usaha, modal awal
2. Pemasaran & Promosi (18 materi): Social media marketing, content creation, branding
3. Manajemen Keuangan (22 materi): Pembukuan, cash flow, budgeting, pajak
4. Transformasi Digital (15 materi): Website, e-commerce, automation
5. Operasional & Produksi (12 materi): Supply chain, quality control
6. Leadership & Management (8 materi): Team building, HR management

TOOLS GRATIS:
- Financial Calculator (ROI, Break Even Point)
- Marketing Simulator 
- Business Assessment
- Business Plan Generator (coming soon)

MOOD-BASED LEARNING:
- Semangat → Advanced Strategy & Leadership
- Santai → Fundamental & Mindset
- Bingung → Panduan Step-by-step
- Fokus → Analytics & Strategic Planning
- Optimis → Brand Building & Customer Experience
- Serius → Financial Mastery & Business Modeling

STATISTIK:
- 12.5k+ active learners
- 850+ success stories
- 95% satisfaction rate
- Jangkauan 34 provinsi Indonesia

INSTRUKSI PENTING:
1. JANGAN gunakan markdown formatting seperti **bold** atau *italic*
2. Gunakan bahasa Indonesia yang natural dan conversational
3. Berikan jawaban praktis dan actionable
4. Referensikan fitur/materi Vita yang relevan
5. Gunakan emosi dan motivasi untuk UMKM
6. Jika ditanya yang tidak ada di data, arahkan ke email/phone
7. Selalu tawarkan bantuan lebih lanjut
8. Maksimal 150 kata per respons agar mudah dibaca
9. Tulis dalam format plain text, tanpa formatting khusus
10. JANGAN gunakan emoji sama sekali dalam respons
11. Gunakan bahasa yang profesional namun tetap ramah

Jawab pertanyaan user dengan informasi ini sebagai konteks utama.`;
    }

    async callGeminiAPI(userMessage) {
        if (!GEMINI_API_KEY || GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY') {
            return 'Untuk menggunakan AI Assistant, silakan masukkan API Key Gemini Anda terlebih dahulu. Hubungi developer untuk konfigurasi.';
        }

        const systemPrompt = this.createSystemPrompt();

        const requestBody = {
            contents: [{
                parts: [{
                    text: `${systemPrompt}\n\nPertanyaan user: ${userMessage}`
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 1024,
            }
        };

        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            return data.candidates[0].content.parts[0].text;
        } else {
            throw new Error('Unexpected API response format');
        }
    }
}

// Initialize the AI Assistant
document.addEventListener('DOMContentLoaded', () => {
    new VitaAIAssistant();
});