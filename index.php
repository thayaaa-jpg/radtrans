<?php
// Koneksi ke database
$servername = "localhost";
$username = "root";
$password = "admin123";
$dbname = "radtrans";

// Buat koneksi
$conn = new mysqli($servername, $username, $password, $dbname);

// Cek koneksi
if ($conn->connect_error) {
    die("Koneksi gagal: " . $conn->connect_error);
}

// Ambil 3 ulasan testimoni terbaru dari database
$sql = "SELECT nama, pesan, foto_path FROM testimoni ORDER BY created_at DESC LIMIT 3";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html lang="id" class="scroll-smooth">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>RAD Trans</title>

    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <link rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&family=Outfit:wght@100;200;300;400;500;600;700;800;900&display=swap">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
    <link rel="stylesheet" href="asset/css/style.css">

    <link href="asset/img/logo RAD Trans.png" rel="icon">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f0f9ff',
                            100: '#B6C1F4',
                            500: '#1335CD',
                            600: '#1335CD',
                            700: '#1335CD',
                            900: '#081449',
                            1000: '#040A25'
                        },
                        accent: {
                            50: '#FFF6D4',
                            100: '#FFF2C0',
                            500: '#fdc500',
                            600: '#fdc500'
                        }
                    },
                    fontFamily: {
                        'inter': ['Inter', 'sans-serif'],
                        'outfit': ['Outfit', 'sans-serif']
                    },
                    animation: {
                        'float': 'float 6s ease-in-out infinite',
                        'pulse-ring': 'pulse-ring 2s infinite',
                        'slide-up': 'slide-up 0.6s ease-out',
                        'fade-in': 'fade-in 0.8s ease-out',
                        'scale-in': 'scale-in 0.5s ease-out',
                        'shimmer': 'shimmer 2s linear infinite'
                    }
                }
            }
        }
    </script>

    <style>
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes pulse-ring {
            0% { box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.4); }
            70% { box-shadow: 0 0 0 15px rgba(14, 165, 233, 0); }
            100% { box-shadow: 0 0 0 0 rgba(14, 165, 233, 0); }
        }
        @keyframes slide-up {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scale-in {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        @keyframes shimmer {
            0% { background-position: -468px 0; }
            100% { background-position: 468px 0; }
        }

        .glass {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .gradient-text {
            background: linear-gradient(135deg, #0369a1, #1335CD);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .nav-link {
            position: relative;
            overflow: hidden;
        }

        .nav-link::before {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background: linear-gradient(135deg, #0369a1, #f59e0b);
            transition: all 0.3s ease;
            transform: translateX(-50%);
        }

        .nav-link:hover::before,
        .nav-link.active::before {
            width: 100%;
        }

        .btn-primary {
            background: linear-gradient(135deg, #0369a1, #1335CD);
            position: relative;
            overflow: hidden;
        }

        .btn-primary::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: left 0.5s;
        }

        .btn-primary:hover::before {
            left: 100%;
        }

        .btn-secondary {
            background: white;
            color: #1335CD;
            border: 2px solid #0369a1;
        }

        .btn-secondary:hover {
            background: #0369a1;
            color: white;
        }

        .card-hover {
            transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .card-hover:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .step-card {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(248, 250, 252, 0.8) 100%);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .checklist-item {
            transition: all 0.3s ease;
        }

        .checklist-item:hover {
            background: linear-gradient(135deg, rgba(14, 165, 233, 0.05) 0%, rgba(245, 158, 11, 0.05) 100%);
            transform: translateX(4px);
        }

        .progress-ring {
            transform: rotate(-90deg);
        }

        .sidebar-sticky {
            position: sticky;
            top: 100px;
            max-height: calc(100vh - 120px);
            overflow-y: auto;
        }

        #mobileMenu {
            max-height: 0;
            overflow: hidden;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            opacity: 0;
            transform: translateY(-10px);
        }

        #mobileMenu.active {
            max-height: 500px;
            opacity: 1;
            transform: translateY(0);
        }

        .dropdown-menu {
            transform: translateY(-10px);
            transition: all 0.3s ease;
        }

        .group:hover .dropdown-menu {
            transform: translateY(0);
        }

        .animate-float {
            animation: float 6s ease-in-out infinite;
        }

        .animate-float-delay {
            animation: float 6s ease-in-out infinite -2s;
        }

        .animate-slide-up {
            animation: slide-up 0.6s ease-out;
        }

        .animate-fade-in {
            animation: fade-in 0.8s ease-out;
        }

        /* Styles for Flip Card */
        .flip-card-inner {
            transition: transform 0.6s;
            transform-style: preserve-3d;
        }
        .flip-card:hover .flip-card-inner,
        .flip-card.flipped .flip-card-inner {
            transform: rotateY(180deg);
        }
        .flip-card-front,
        .flip-card-back {
            backface-visibility: hidden;
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
        }
        .flip-card-back {
            transform: rotateY(180deg);
            background-position: center;
            background-size: cover;
            background-repeat: no-repeat;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
        }
    </style>
</head>

<body class="font-inter bg-gradient-to-b from-white to-slate-50 text-slate-800 scroll-smooth">
    <nav id="mainNav"
        class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-white/20 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-6">
            <div class="flex items-center justify-between h-16">
                <div class="flex items-center space-x-3">
                    <div class="w-20 h-20 rounded-xl flex items-center justify-center">
                        <img src="asset/img/radtrans.png" alt="logo radtrans">
                    </div>
                </div>

                <div class="hidden md:flex items-center space-x-8">
                    <a href="index.php"
                        class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full">Beranda
                    </a>
                    <a href="#tentangkami"
                        class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full">Tentang
                        Kami
                    </a>
                    <a href="#visimisi"
                        class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full">Visi
                        & Misi
                    </a>
                    <div class="relative group">
                        <button
                            class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors flex items-center after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 group-hover:after:w-full">
                            Artikel
                            <i class="fas fa-chevron-down ml-1 text-xs group-hover:rotate-180 transition-transform duration-300"></i>
                        </button>
                        <div
                            class="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform -translate-y-2 group-hover:translate-y-0">
                            <div class="py-3">
                                <a href="#kenyamanan"
                                    class="block px-4 py-3 text-primary-600 bg-primary-50 font-medium transition-colors">
                                    <i class="fas fa-rocket text-primary-500 mr-3 w-4"></i>
                                    Kenyamanan dan Efisiensi
                                </a>
                                <a href="#sewamobil"
                                    class="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-slate-50 transition-colors">
                                    <i class="fas fa-bullhorn text-accent-500 mr-3 w-4"></i>
                                    Sewa Mobil dengan Sopir
                                </a>
                            </div>
                        </div>
                    </div>
                    <a href="#produkami"
                        class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full">Produk
                        Kami
                    </a>
                    <a href="#kontak"
                        class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 hover:after:w-full">Kontak
                    </a>
                    <div class="relative group">
                        <button
                            class="relative text-slate-700 hover:text-primary-600 font-medium transition-colors flex items-center after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-0.5 after:bg-primary-500 after:from-primary-500 after:to-accent-500 after:transition-all after:duration-300 after:-translate-x-1/2 group-hover:after:w-full">
                            <i class="fa-solid fa-bars group-hover:rotate-180 transition-transform duration-300"></i>
                        </button>
                        <div
                            class="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform -translate-y-2 group-hover:translate-y-0">
                            <div class="py-3">
                                <a href="pendaftaran.php"
                                    class="block px-4 py-3 text-primary-600 bg-primary-50 font-medium transition-colors">
                                    <i class="fas fa-rocket text-primary-500 mr-3 w-4"></i>
                                    Daftar
                                </a>
                                <a href="masuk.php"
                                    class="block px-4 py-3 text-slate-700 hover:text-primary-600 hover:bg-slate-50 transition-colors">
                                    <i class="fas fa-bullhorn text-accent-500 mr-3 w-4"></i>
                                    Login
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <button id="mobileMenuBtn"
                    class="md:hidden w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-colors"
                    aria-label="Toggle mobile menu" aria-expanded="false">
                    <i class="fas fa-bars text-xl"></i>
                </button>
            </div>

            <div id="mobileMenu"
                class="md:hidden max-h-0 overflow-hidden transition-all duration-500 opacity-0 transform -translate-y-2 border-t border-slate-200 bg-white/98 backdrop-blur-sm rounded-b-2xl shadow-lg">
                <div class="flex flex-col space-y-4 py-4">
                    <a href="index.php"
                        class="text-slate-700 hover:text-primary-600 font-medium transition-colors px-2 py-1">Beranda</a>
                    <a href="#tentangkami"
                        class="text-slate-700 hover:text-primary-600 font-medium transition-colors px-2 py-1">Tentang
                        Kami</a>
                    <a href="#visimisi"
                        class="text-slate-700 hover:text-primary-600 font-medium transition-colors px-2 py-1">Visi &
                        Misi</a>
                    <a href="#artikel"
                        class="text-slate-700 hover:text-primary-600 font-medium transition-colors px-2 py-1">Artikel
                    </a>
                    <div class="border-l-2 border-primary-200 pl-4 ml-2">
                        <a href="#kenyamanan"
                            class="block py-2 text-slate-600 hover:text-primary-600 transition-colors">
                            <i class="fas fa-rocket text-primary-500 mr-2"></i>Kenyamanan dan Efisiensi
                        </a>
                        <a href="#sewamobil" class="block py-2 text-slate-600 hover:text-primary-600 transition-colors">
                            <i class="fas fa-bullhorn text-accent-500 mr-2"></i>Sewa Mobil dengan Sopir
                        </a>
                    </div>
                    <a href="#produkami"
                        class="text-slate-700 hover:text-primary-600 font-medium transition-colors px-2 py-1">Produk Kami
                    </a>
                    <a href="#kontak"
                        class="text-slate-700 hover:text-primary-600 font-medium transition-colors px-2 py-1">Kontak
                    </a>
                    <div class="border-l-2 border-primary-200 pl-4 ml-2">
                        <a href="pendaftaran.php"
                            class="block py-2 text-slate-600 hover:text-primary-600 transition-colors">
                            <i class="fas fa-rocket text-primary-500 mr-2"></i>Daftar
                        </a>
                        <a href="masuk.php" class="block py-2 text-slate-600 hover:text-primary-600 transition-colors">
                            <i class="fas fa-bullhorn text-accent-500 mr-2"></i>Login
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </nav>

    <section id="hero" class="relative min-h-screen flex pb-12 items-center overflow-hidden">
        <div class="absolute inset-0">
            <div
                class="absolute top-20 right-1/4 w-96 h-96 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full opacity-10 blur-3xl animate-float">
            </div>
            <div
                class="absolute bottom-20 left-1/4 w-80 h-80 bg-gradient-to-br from-accent-500 to-accent-600 rounded-full opacity-10 blur-3xl animate-float-delay-2">
            </div>
            <div
                class="absolute top-1/2 left-10 w-64 h-64 bg-emerald-400 rounded-full opacity-5 blur-3xl animate-float-delay-4">
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-6 xl:px-8 2xl:px-12 relative z-10 w-full">
            <div class="grid lg:grid-cols-2 gap-12 xl:gap-16 2xl:gap-20 items-center">
                <div class="space-y-6 xl:space-y-8 animate-slide-up">
                    <div
                        class="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm border border-primary-200 rounded-full text-xs font-medium shadow-lg hover:shadow-xl transition-shadow">
                        <div class="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                        <span
                            class="bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent font-semibold">Platform
                            Travel Terpercaya di Indonesia</span>
                    </div>

                    <div class="space-y-4 xl:space-y-6">
                        <h1
                            class="font-outfit text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-extrabold leading-tight tracking-tight">
                            <span class="block text-slate-900 mb-1">NAIKKAN</span>
                            <span
                                class="block bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">Level
                                Perjalananmu!</span>
                        </h1>

                        <div class="flex items-center space-x-4">
                            <div class="w-12 h-1 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full"></div>
                            <div class="w-6 h-1 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full"></div>
                            <div class="w-3 h-1 bg-emerald-400 rounded-full"></div>
                        </div>
                    </div>

                    <p
                        class="text-base xl:text-lg 2xl:text-xl leading-relaxed text-slate-600 max-w-xl xl:max-w-2xl font-inter">
                        Bergabunglah bersama <span class="font-semibold text-primary-600">10.000+ pelanggan puas</span>
                        yang telah menggunakan layanan antar jemput dan rental mobil kami
                        untuk kebutuhan pribadi, bisnis, hingga wisata, dengan driver profesional dan armada terawat.
                    </p>

                    <div class="flex flex-col sm:flex-row gap-3">
                        <a href="https://wa.me/6282135224733"
                            class="bg-gradient-to-r from-primary-500 to-primary-700 text-white px-6 py-3 text-base flex items-center justify-center group font-semibold rounded-xl hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 relative overflow-hidden before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-full">
                            <i class="fab fa-whatsapp mr-2 group-hover:rotate-12 transition-transform"></i>
                            Booking Sekarang
                        </a>
                        <a href="#testimoni"
                            class="bg-white text-primary-700 border-2 border-primary-500 px-6 py-3 text-base flex items-center justify-center group font-semibold rounded-xl hover:-translate-y-0.5 hover:shadow-lg hover:bg-primary-500 hover:text-white transition-all duration-300">
                            <i class="fas fa-book mr-2 group-hover:rotate-12 transition-transform"></i>
                            Lihat Testimoni Pelanggan
                        </a>
                    </div>
                </div>

                <div class="relative animate-fade-in">
                    <div class="relative w-full max-w-lg mx-auto">
                        <img src="asset/img/mobil hrv.png" alt="mobil">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="py-16 sm:py-20 lg:py-24 bg-white">
        <div class="max-w-7xl mx-auto px-6 xl:px-8">
            <div class="grid lg:grid-cols-4 gap-8 xl:gap-10">
                <div class="lg:col-span-1">
                    <div class="sidebar-sticky">
                        <div class="glass rounded-2xl p-6 border border-slate-200">
                            <h3
                                class="font-outfit text-lg sm:text-xl font-bold mb-6 gradient-text border-b border-primary/20 pb-3">
                                Daftar Isi
                            </h3>
                            <nav class="space-y-3">
                                <a href="#tentangkami"
                                    class="sidebar-link active flex items-center p-3 rounded-xl transition-all duration-300 bg-primary-50 text-primary-600">
                                    <div
                                        class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-xl flex items-center justify-center mr-3 text-sm">
                                        <i class="fas fa-lightbulb"></i>
                                    </div>
                                    <span class="font-medium text-sm">Tentang Kami</span>
                                </a>
                                <a href="#visimisi"
                                    class="sidebar-link flex items-center p-3 rounded-xl transition-all duration-300 text-slate-700 hover:bg-primary-50 hover:text-primary-600">
                                    <div
                                        class="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-600 text-white rounded-xl flex items-center justify-center mr-3 text-sm">
                                        <i class="fas fa-search"></i>
                                    </div>
                                    <span class="font-medium text-sm">Visi & Misi</span>
                                </a>
                                <a href="#artikel"
                                    class="sidebar-link flex items-center p-3 rounded-xl transition-all duration-300 text-slate-700 hover:bg-primary-50 hover:text-primary-600">
                                    <div
                                        class="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-600 text-white rounded-xl flex items-center justify-center mr-3 text-sm">
                                        <i class="fa-solid fa-newspaper"></i>
                                    </div>
                                    <span class="font-medium text-sm">Artikel</span>
                                </a>
                                <a href="#produkami"
                                    class="sidebar-link flex items-center p-3 rounded-xl transition-all duration-300 text-slate-700 hover:bg-primary-50 hover:text-primary-600">
                                    <div
                                        class="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-600 text-white rounded-xl flex items-center justify-center mr-3 text-sm">
                                        <i class="fas fa-file-alt"></i>
                                    </div>
                                    <span class="font-medium text-sm">Produk Kami</span>
                                </a>
                                <a href="#kontak"
                                    class="sidebar-link flex items-center p-3 rounded-xl transition-all duration-300 text-slate-700 hover:bg-primary-50 hover:text-primary-600">
                                    <div
                                        class="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-600 text-white rounded-xl flex items-center justify-center mr-3 text-sm">
                                        <i class="fa-solid fa-phone"></i>
                                    </div>
                                    <span class="font-medium text-sm">Kontak</span>
                                </a>
                                <a href="#testimoni"
                                    class="sidebar-link flex items-center p-3 rounded-xl transition-all duration-300 text-slate-700 hover:bg-primary-50 hover:text-primary-600">
                                    <div
                                        class="w-10 h-10 bg-gradient-to-br from-slate-400 to-slate-600 text-white rounded-xl flex items-center justify-center mr-3 text-sm">
                                        <i class="fa-solid fa-message"></i>
                                    </div>
                                    <span class="font-medium text-sm">Testimoni</span>
                                </a>
                            </nav>
                        </div>
                    </div>
                </div>

                <div class="lg:col-span-3 space-y-16 sm:space-y-20 lg:space-y-24">
                    <div id="tentangkami" class="scroll-mt-24">
                        <div class="mb-12 sm:mb-16">
                            <div
                                class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
                                <span
                                    class="w-6 h-6 bg-white text-primary-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">1</span>
                                Tentang Kami
                            </div>
                            <h2
                                class="font-outfit text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
                                RAD Trans
                            </h2>
                            <p class="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed">
                                RAD Trans adalah usaha jasa antar jemput dan rental mobil yang didirikan pada tahun 2025
                                untuk menjawab kebutuhan masyarakat
                                akan layanan transportasi yang nyaman, aman, dan terpercaya. Dengan menyediakan armada
                                mobil yang terawat serta pengemudi
                                profesional, RAD Trans melayani berbagai keperluan perjalanan seperti antar jemput
                                harian, perjalanan luar kota, hingga sewa
                                mobil dengan sopir. Usaha ini hadir sebagai solusi mobilitas bagi individu, keluarga,
                                maupun perusahaan, khususnya di wilayah
                                yang belum terjangkau transportasi umum secara optimal, dengan komitmen memberikan
                                pelayanan terbaik dan pengalaman perjalanan
                                yang menyenangkan.
                            </p>
                        </div>

                        <div class="grid lg:grid-cols-3 gap-8 xl:gap-10">
                            <div class="lg:col-span-2">
                                <div class="step-card rounded-3xl p-6 sm:p-8 shadow-xl border border-white/30">
                                    <h4
                                        class="font-outfit text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-slate-900 border-b border-primary/20 pb-4">
                                        Tips yang Menginspirasi RAD Trans
                                    </h4>
                                    <div class="space-y-6">
                                        <div class="flex items-start space-x-4 card-hover p-4 rounded-2xl">
                                            <div
                                                class="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                                                <i class="fas fa-eye text-white"></i>
                                            </div>
                                            <div>
                                                <h5 class="font-outfit text-lg font-bold text-slate-900 mb-2">Amati
                                                    kebutuhan sekitar</h5>
                                                <p class="text-sm sm:text-base text-slate-600">
                                                    RAD Trans muncul dari pengamatan terhadap kurangnya layanan
                                                    transportasi nyaman di
                                                    beberapa wilayah. Kebutuhan akan antar jemput harian dan rental
                                                    mobil yang aman dan
                                                    fleksibel menjadi peluang bisnis yang nyata.
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-start space-x-4 card-hover p-4 rounded-2xl">
                                            <div
                                                class="w-12 h-12 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                                <i class="fas fa-heart text-white"></i>
                                            </div>
                                            <div>
                                                <h5 class="font-outfit text-lg font-bold text-slate-900 mb-2">Kembangkan
                                                    hobi</h5>
                                                <p class="text-sm sm:text-base text-slate-600">
                                                    Pendiri RAD Trans memiliki ketertarikan dalam dunia otomotif dan
                                                    pelayanan pelanggan,
                                                    yang kemudian dikembangkan menjadi usaha transportasi profesional.
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-start space-x-4 card-hover p-4 rounded-2xl">
                                            <div
                                                class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                                <i class="fas fa-chart-line text-white"></i>
                                            </div>
                                            <div>
                                                <h5 class="font-outfit text-lg font-bold text-slate-900 mb-2">Pelajari
                                                    tren terkini</h5>
                                                <p class="text-sm sm:text-base text-slate-600">
                                                    RAD Trans terinspirasi dari tren layanan transportasi modern
                                                    berbasis
                                                    digital yang semakin diminati karena efisiensi dan kemudahannya
                                                    dalam pemesanan.
                                                </p>
                                            </div>
                                        </div>
                                        <div class="flex items-start space-x-4 card-hover p-4 rounded-2xl">
                                            <div
                                                class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                                <i class="fas fa-star text-white"></i>
                                            </div>
                                            <div>
                                                <h5 class="font-outfit text-lg font-bold text-slate-900 mb-2">Manfaatkan
                                                    keahlian yang dimiliki</h5>
                                                <p class="text-sm sm:text-base text-slate-600">
                                                    Dengan latar belakang di bidang manajemen dan transportasi,
                                                    pendiri RAD Trans memanfaatkan keahlian tersebut sebagai fondasi
                                                    untuk membangun usaha yang berkelanjutan.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="lg:col-span-1">
                                <div class="step-card rounded-3xl p-6 h-full shadow-xl border border-white/30">
                                    <div
                                        class="w-20 h-20 bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-6">
                                        <i class="fas fa-lightbulb text-3xl"></i>
                                    </div>
                                    <h5
                                        class="font-outfit text-xl font-bold mb-6 text-slate-900 text-center border-b border-primary/20 pb-3">
                                        Layanan yang ditawarkan:
                                    </h5>
                                    <ul class="space-y-3">
                                        <li class="flex items-center text-sm sm:text-base text-slate-700">
                                            <i class="fas fa-check-circle text-emerald-500 mr-3"></i>
                                            <span>Jasa antar jemput harian</span>
                                        </li>
                                        <li class="flex items-center text-sm sm:text-base text-slate-700">
                                            <i class="fas fa-check-circle text-emerald-500 mr-3"></i>
                                            <span>Rental mobil pribadi</span>
                                        </li>
                                        <li class="flex items-center text-sm sm:text-base text-slate-700">
                                            <i class="fas fa-check-circle text-emerald-500 mr-3"></i>
                                            <span>Supir panggilan</span>
                                        </li>
                                        <li class="flex items-center text-sm sm:text-base text-slate-700">
                                            <i class="fas fa-check-circle text-emerald-500 mr-3"></i>
                                            <span>Jasa pengiriman lokal</span>
                                        </li>
                                        <li class="flex items-center text-sm sm:text-base text-slate-700">
                                            <i class="fas fa-check-circle text-emerald-500 mr-3"></i>
                                            <span>Layanan travel skala kecil</span>
                                        </li>
                                        <li class="flex items-center text-sm sm:text-base text-slate-700">
                                            <i class="fas fa-check-circle text-emerald-500 mr-3"></i>
                                            <span>Shuttle bandara</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="visimisi" class="scroll-mt-24">
                        <div class="mb-12 sm:mb-16">
                            <div
                                class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
                                <span
                                    class="w-6 h-6 bg-white text-primary-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">2</span>
                                Visi & Misi
                            </div>
                            <h2
                                class="font-outfit text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
                                RAD Trans
                            </h2>
                            <p class="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed">
                                Visi dan Misi yang kami miliki adalah sebagai berikut:
                            </p>
                        </div>

                        <div class="grid lg:grid-cols-3 gap-8 xl:gap-10">
                            <div class="lg:col-span-2">
                                <div class="step-card rounded-3xl p-6 sm:p-8 shadow-xl border border-white/30">
                                    <h4
                                        class="font-outfit text-xl sm:text-2xl font-bold mb-6 sm:mb-8 text-slate-900 border-b border-primary/20 pb-4">
                                        Visi
                                    </h4>
                                    <div class="space-y-6">
                                        <div class="flex items-start space-x-4 card-hover p-4 rounded-2xl">
                                            <div>
                                                <h5 class="font-outfit text-lg font-bold text-slate-900 mb-2">Menjadi
                                                    perusahaan jasa transportasi darat yang terpercaya, profesional,
                                                    dan menjadi pilihan utama masyarakat dalam layanan antar jemput
                                                    serta rental mobil di Indonesia.</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="lg:col-span-1">
                                <div class="step-card rounded-3xl p-6 h-full shadow-xl border border-white/30">
                                    <h5 class="font-outfit text-lg font-bold text-center mb-6 text-slate-900">
                                        Misi
                                    </h5>
                                    <ol class="space-y-4">
                                        <li class="flex items-start">
                                            <span
                                                class="bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">1</span>
                                            <span class="text-sm text-slate-700">Menyediakan layanan transportasi yang
                                                aman, nyaman, dan tepat waktu bagi seluruh pelanggan.</span>
                                        </li>
                                        <li class="flex items-start">
                                            <span
                                                class="bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">2</span>
                                            <span class="text-sm text-slate-700">Menjaga kualitas armada dan
                                                meningkatkan kompetensi sumber daya manusia, khususnya pengemudi, untuk
                                                memastikan pelayanan yang profesional.</span>
                                        </li>
                                        <li class="flex items-start">
                                            <span
                                                class="bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">3</span>
                                            <span class="text-sm text-slate-700">Menerapkan teknologi informasi dalam
                                                sistem pemesanan guna memberikan kemudahan akses dan efisiensi
                                                layanan.</span>
                                        </li>
                                        <li class="flex items-start">
                                            <span
                                                class="bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">4</span>
                                            <span class="text-sm text-slate-700">Menjangkau wilayah-wilayah dengan akses
                                                transportasi terbatas untuk memperluas manfaat layanan RAD Trans.</span>
                                        </li>
                                        <li class="flex items-start">
                                            <span
                                                class="bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">5</span>
                                            <span class="text-sm text-slate-700">Memberikan tarif yang kompetitif dengan
                                                tetap mengedepankan kualitas pelayanan dan kepuasan pelanggan.</span>
                                        </li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="artikel" class="scroll-mt-24">
    <div class="mb-12 sm:mb-16">
        <div
            class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
            <span
                class="w-6 h-6 bg-white text-primary-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">3</span>
            Artikel RAD Trans
        </div>
        <h2
            class="font-outfit text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
            Yang bermanfaat
        </h2>
    </div>

    <div class="grid grid-cols-1 gap-6">

        <div id="kenyamanan"
            class="bg-gradient-to-r from-blue-50 to-primary-50 border border-blue-200 rounded-3xl p-6 sm:p-8">
            <div class="flex items-start">
                <div
                    class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <i class="fas fa-info-circle text-2xl"></i>
                </div>
                <div>
                    <h5 class="font-outfit text-xl font-bold text-blue-900 mb-3">Kenyamanan dan Efisiensi Melalui Layanan
                        Antar Jemput Harian</h5>
                    <p class="text-sm sm:text-base text-blue-800 leading-relaxed">
                        Di tengah mobilitas masyarakat yang semakin tinggi, kebutuhan akan layanan
                        transportasi yang efisien dan aman menjadi sangat penting. Banyak orang
                        menghabiskan waktu dan energi hanya untuk mencapai tempat kerja, sekolah,
                        atau bandara. Dalam kondisi ini, layanan antar jemput harian menjadi solusi
                        ideal yang tidak hanya menghemat waktu, tetapi juga memberikan kenyamanan
                        ekstra selama perjalanan.
                    </p>
                    </br>
                    <p class="text-sm sm:text-base text-blue-800 leading-relaxed">
                        <span class="font-semibold text-primary-600">RAD Trans</span> hadir sebagai penyedia jasa antar
                        jemput
                        yang memahami kebutuhan tersebut. Dengan sistem pemesanan yang mudah,
                        kendaraan yang bersih dan terawat, serta sopir yang berpengalaman, pelanggan
                        dapat menikmati perjalanan tanpa khawatir soal parkir, kemacetan, atau
                        keterlambatan. Layanan ini sangat cocok untuk karyawan, pelajar, atau siapa
                        pun yang membutuhkan transportasi rutin dengan pelayanan profesional.
                    </p>
                </div>
            </div>
        </div>

        <div id="sewamobil"
            class="bg-gradient-to-r from-orange-50 to-accent-50 border border-blue-200 rounded-3xl p-6 sm:p-8">
            <div class="flex items-start">
                <div
                    class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                    <i class="fas fa-info-circle text-2xl"></i>
                </div>
                <div>
                    <h5 class="font-outfit text-xl font-bold text-blue-900 mb-3">Sewa Mobil dengan Sopir, Solusi Cerdas
                        untuk Perjalanan Nyaman</h5>
                    <p class="text-sm sm:text-base text-blue-800 leading-relaxed">
                        Sewa mobil sering kali menjadi pilihan tepat untuk berbagai keperluan,
                        seperti perjalanan bisnis, wisata keluarga, atau menghadiri acara penting.
                        Namun, mengemudi sendiri bisa menjadi beban, apalagi di kota besar dengan
                        lalu lintas padat. Oleh karena itu, layanan rental mobil dengan sopir dari
                        <span class="font-semibold text-primary-600">RAD Trans</span> menawarkan solusi cerdas yang
                        mengutamakan kenyamanan dan ketenangan selama perjalanan.
                    </p>
                    </br>
                    <p class="text-sm sm:text-base text-blue-800 leading-relaxed">
                        Dengan sopir yang sudah berpengalaman dan memahami rute lokal, pelanggan
                        bisa fokus pada aktivitas mereka tanpa harus memikirkan arah jalan atau
                        kelelahan mengemudi. Armada <span class="font-semibold text-primary-600">RAD Trans</span> terdiri
                        dari berbagai jenis kendaraan
                        yang dapat disesuaikan dengan kebutuhan, mulai dari city car hingga kendaraan
                        keluarga. Semua kendaraan dirawat secara berkala untuk memastikan keamanan
                        dan kenyamanan maksimal.
                    </p>
                </div>
            </div>
        </div>

    </div>
</div>

                    <div id="produkami" class="scroll-mt-24">
                        <div class="mb-12 sm:mb-16">
                            <div
                                class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
                                <span
                                    class="w-6 h-6 bg-white text-primary-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">4</span>
                                Produk Kami
                            </div>
                            <h2
                                class="font-outfit text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
                                Layanan RAD Trans
                            </h2>
                        </div>

                        <div class="grid md:grid-cols-2 gap-8 xl:gap-10 mb-8">
                            <div class="step-card rounded-3xl p-6 sm:p-8 shadow-xl border border-white/30 card-hover">
                                <div class="flex items-center mb-6">
                                    <div
                                        class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 text-white rounded-2xl flex items-center justify-center mr-4">
                                        <i class="fa-solid fa-car text-2xl"></i>
                                    </div>
                                    <h4 class="font-outfit text-xl font-bold text-slate-900">Antar Jemput Penumpang
                                        (Harian & Berkala)</h4>
                                </div>
                                <p class="text-sm sm:text-base text-slate-600 mb-6">
                                    Layanan antar jemput penumpang dari rumah ke tempat kerja, sekolah, bandara, atau
                                    lokasi lain dengan sistem sewa harian atau langganan.
                                </p>
                                <h6 class="font-outfit font-bold text-slate-900 mb-4 text-sm sm:text-base">Cara
                                    Menggunakan:</h6>
                                <ol class="space-y-3 text-sm sm:text-base text-slate-600 mb-6">
                                    <li class="flex items-start">
                                        <span
                                            class="bg-primary-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">1</span>
                                        Hubungi admin RAD Trans via WhatsApp/telepon.
                                    </li>
                                    <li class="flex items-start">
                                        <span
                                            class="bg-primary-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">2</span>
                                        Tentukan titik jemput dan tujuan.
                                    </li>
                                    <li class="flex items-start">
                                        <span
                                            class="bg-primary-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">3</span>
                                        Tentukan waktu dan frekuensi layanan.
                                    </li>
                                    <li class="flex items-start">
                                        <span
                                            class="bg-primary-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">4</span>
                                        Nikmati perjalanan nyaman dengan sopir profesional.
                                    </li>
                                </ol>
                                <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                                    <p class="text-emerald-700 font-medium text-sm sm:text-base">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        Tersedia harian dan mingguan, harga terjangkau.
                                    </p>
                                </div>
                            </div>

                            <div class="step-card rounded-3xl p-6 sm:p-8 shadow-xl border border-white/30 card-hover">
                                <div class="flex items-center mb-6">
                                    <div
                                        class="w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-2xl flex items-center justify-center mr-4">
                                        <i class="fa-solid fa-car-side text-2xl"></i>
                                    </div>
                                    <h4 class="font-outfit text-xl font-bold text-slate-900">Rental Mobil + Sopir</h4>
                                </div>
                                <p class="text-sm sm:text-base text-slate-600 mb-6">
                                    Layanan sewa mobil lengkap dengan sopir untuk berbagai kebutuhan seperti perjalanan
                                    bisnis, wisata, acara keluarga, atau operasional perusahaan.
                                </p>
                                <h6 class="font-outfit font-bold text-slate-900 mb-4 text-sm sm:text-base">Cara
                                    Menggunakan:</h6>
                                <ol class="space-y-3 text-sm sm:text-base text-slate-600 mb-6">
                                    <li class="flex items-start">
                                        <span
                                            class="bg-accent-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">1</span>
                                        Pilih jenis mobil yang dibutuhkan (City car, MPV, SUV).
                                    </li>
                                    <li class="flex items-start">
                                        <span
                                            class="bg-accent-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">2</span>
                                        Tentukan durasi sewa (harian/mingguan).
                                    </li>
                                    <li class="flex items-start">
                                        <span
                                            class="bg-accent-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">3</span>
                                        Konfirmasi waktu dan lokasi penjemputan.
                                    </li>
                                    <li class="flex items-start">
                                        <span
                                            class="bg-accent-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 mt-0.5 flex-shrink-0">4</span>
                                        Mobil siap digunakan dengan sopir berpengalaman.
                                    </li>
                                </ol>
                                <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
                                    <p class="text-blue-700 font-medium text-sm sm:text-base">
                                        <i class="fas fa-info-circle mr-2"></i>
                                        Tersedia 24 jam, bisa booking jauh hari.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div
                            class="bg-gradient-to-r from-blue-50 to-primary-50 border border-blue-200 rounded-3xl p-6 sm:p-8">
                            <div class="flex items-start">
                                <div
                                    class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl flex items-center justify-center mr-6 flex-shrink-0">
                                    <i class="fas fa-info-circle text-2xl"></i>
                                </div>
                                <div>
                                    <h5 class="font-outfit text-xl font-bold text-blue-900 mb-3">Tahukah Anda?</h5>
                                    <p class="text-sm sm:text-base text-blue-800 leading-relaxed">
                                        RAD Trans menyediakan layanan transportasi pribadi dengan kenyamanan maksimal
                                        tanpa perlu repot menyetir sendiri. Dengan sistem reservasi yang fleksibel dan
                                        layanan profesional, RAD Trans menjadi solusi ideal untuk kebutuhan mobilitas
                                        Anda, baik individu maupun korporat.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="kontak" class="scroll-mt-24">
                        <div class="mb-12 sm:mb-16">
                            <div class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
                                <span
                                class="w-6 h-6 bg-white text-primary-600 rounded-full flex items-center justify-center mr-3 text-xs font-bold">5</span>
                                Kontak
                            </div>
                            <h2
                                class="font-outfit text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
                                Hubungi Kami
                            </h2>
                            <p class="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed">
                                Apabila terdapat hal yang ingin ditanyakan atau pengaduan.
                            </p>
                        </div>
                        <div class="step-card rounded-3xl p-8 shadow-xl border border-white/30 card-hover">
                            <div class="grid lg:grid-cols-3 gap-8 items-center">
                                <div class="lg:col-span-4">
                                    <div class="bg-blue-100 rounded-2xl p-8 border border-blue-200">
                                        <div class="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center">
                                            <div class="bg-white rounded-xl p-6 shadow-md">
                                                <i class="fas fa-envelope text-2xl text-primary-600 mb-2"></i>
                                                <div class="text-base font-semibold text-slate-700">Email</div>
                                                <div class="text-sm text-slate-600">radtrans@gmail.com</div>
                                            </div>
                                            <div class="bg-white rounded-xl p-6 shadow-md">
                                                <i class="fas fa-phone text-2xl text-primary-600 mb-2"></i>
                                                <div class="text-base font-semibold text-slate-700">Telepon</div>
                                                <div class="text-sm text-slate-600">+62 821 3522 4733</div>
                                            </div>
                                            <div class="bg-white rounded-xl p-6 shadow-md col-span-1 sm:col-span-2">
                                                <div class="text-base font-semibold text-slate-700">Media Sosial</div>
                                                <div class="text-sm text-slate-600 mb-4">Ikuti kami untuk update terbaru</div>
                                                <div class="flex justify-center space-x-4">
                                                    <a href="#"
                                                        class="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 text-lg">
                                                        <i class="fab fa-instagram"></i>
                                                    </a>
                                                    <a href="#"
                                                        class="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 text-lg">
                                                        <i class="fab fa-youtube"></i>
                                                    </a>
                                                    <a href="#"
                                                        class="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 text-lg">
                                                        <i class="fab fa-telegram"></i>
                                                    </a>
                                                    <a href="#"
                                                        class="w-12 h-12 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all duration-300 text-lg">
                                                        <i class="fab fa-whatsapp"></i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="testimoni" class="py-16 sm:py-20 lg:py-24">
                        <div class="max-w-7xl mx-auto px-6 xl:px-8">
                            <div class="text-center mb-12 sm:mb-16 lg:mb-20">
                                <div
                                    class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full text-sm font-medium mb-6 shadow-lg">
                                    <i class="fas fa-users mr-3"></i>Testimoni Pelanggan
                                </div>
                                <h2 class="font-outfit text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent">
                                    Suara Pelanggan Kami
                                </h2>
                                <p class="text-base sm:text-lg lg:text-xl leading-relaxed max-w-4xl mx-auto">
                                    Lihat bagaimana kami membantu mereka mencapai tujuan bisnis dan perjalanan.
                                </p>
                            </div>
                            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" id="storiesGrid">
                                <?php
                                if ($result->num_rows > 0) {
                                    while($row = $result->fetch_assoc()) {
                                        $foto_path = $row["foto_path"] ? htmlspecialchars($row["foto_path"]) : 'https://via.placeholder.com/400x400.png?text=No+Image';
                                ?>
                                <div class="story-item">
                                    <div class="flip-card h-80 sm:h-80">
                                        <div class="flip-card-inner relative w-full h-full">
                                            <div
                                                class="flip-card-front absolute inset-0 bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-xl shadow-lg p-4 sm:p-6 flex flex-col items-center text-center transition-all duration-300">
                                                <div class="flex-1 flex flex-col justify-center">
                                                    <h4
                                                        class="font-outfit text-lg sm:text-xl font-semibold mb-2 text-slate-900">
                                                        <?php echo htmlspecialchars($row["nama"]); ?>
                                                    </h4>
                                                    <p class="text-slate-600 mb-4 text-xs sm:text-sm">
                                                        <?php echo nl2br(htmlspecialchars($row["pesan"])); ?>
                                                    </p>
                                                </div>
                                                <button
                                                    class="flip-prompt flex items-center text-accent-500 hover:text-accent-600 transition-colors mt-auto font-semibold text-sm">
                                                    <span>Lihat gambar testimoni</span>
                                                    <i class="fas fa-sync-alt ml-2"></i>
                                                </button>
                                            </div>

                                            <div
                                                class="flip-card-back absolute inset-0 text-white rounded-xl shadow-lg p-4 sm:p-6"
                                                style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('<?php echo $foto_path; ?>');">
                                                <div class="w-full h-full flex flex-col justify-center items-center text-center">
                                                    <h4
                                                        class="font-outfit text-lg sm:text-xl font-semibold text-white mb-4 sm:mb-6 border-b-2 border-accent-500 pb-2">
                                                        Foto Testimoni
                                                    </h4>
                                                    <button
                                                        class="flip-back text-white hover:text-accent-500 transition-colors text-sm bg-black/50 p-2 rounded-lg mt-4">
                                                        <i class="fas fa-arrow-left mr-1"></i> Kembali
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <?php
                                    }
                                } else {
                                    echo "<p class='text-center'>Belum ada testimoni.</p>";
                                }
                                $conn->close();
                                ?>
                            </div>
                        </div>
                    </div>
                    <div class="formtestimoni">
                                <div class="max-w-7xl mx-auto px-6 xl:px-8">
                                    <div class="text-center mb-12 sm:mb-16 lg:mb-20">
                                        <p class="text-base sm:text-lg lg:text-xl leading-relaxed max-w-4xl mx-auto">
                                            Berikan pengalaman kalian bersama <span class="font-semibold text-primary-600">RAD Trans</span>
                                        </p>
                                    </div>
                                    <form action="proses_testimoni.php" method="POST" enctype="multipart/form-data"
                                        class="space-y-4 sm:space-y-6">
                                        <div class="grid sm:grid-cols-2 gap-4 sm:gap-6">
                                            <div>
                                                <div class="relative">
                                                    <i
                                                        class="fas fa-user absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-primary-600 text-sm sm:text-base"></i>
                                                    <input type="text" id="name_testimoni" name="name"
                                                        class="contact-input w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 border border-slate-300 rounded-lg sm:rounded-xl bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                                                        placeholder="Nama Lengkap" required>
                                                </div>
                                            </div>
                                            <div>
                                                <div class="relative">
                                                    <i
                                                        class="fas fa-envelope absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-primary-600 text-sm sm:text-base"></i>
                                                    <input type="email" id="email_testimoni" name="email"
                                                        class="contact-input w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 border border-slate-300 rounded-lg sm:rounded-xl bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
                                                        placeholder="Email" required>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div class="relative">
                                                <i
                                                    class="fas fa-comment-alt absolute left-3 sm:left-4 top-4 sm:top-6 text-primary-600 text-sm sm:text-base"></i>
                                                <textarea id="message_testimoni" name="message"
                                                    class="contact-input w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2 sm:py-3 border border-slate-300 rounded-lg sm:rounded-xl bg-white text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300 h-24 sm:h-32 resize-none text-sm sm:text-base"
                                                    placeholder="Pesan" required></textarea>
                                            </div>
                                        </div>
                                        <div>
                                            <div class="relative">
                                                <label for="photo_testimoni"
                                                    class="block text-sm font-medium text-slate-700 mb-2">Unggah Foto
                                                    (Opsional)</label>
                                                <input type="file" id="photo_testimoni" name="photo"
                                                    class="contact-input w-full text-slate-900 border border-slate-300 rounded-lg sm:rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300">
                                            </div>
                                        </div>
                                        <div>
                                            <button type="submit"
                                                class="w-full btn-primary text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:-translate-y-0.5 transition-all duration-300 group text-sm sm:text-base">
                                                <span>Kirim Testimoni</span>
                                                <i
                                                    class="fas fa-paper-plane ml-2 group-hover:translate-x-1 transition-transform"></i>
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-slate-900 text-white py-12 sm:py-16 lg:py-20">
        <div class="max-w-7xl mx-auto px-6 xl:px-8">
            <div class="grid md:grid-cols-4 gap-8 xl:gap-10 mb-8 sm:mb-12">
                <div class="space-y-6">
                    <div class="flex items-center space-x-3">
                        <div>
                            <img src="asset/img/radtrans putih.png" alt="logo radtrans">
                        </div>
                    </div>
                    <p class="text-slate-300 font-inter leading-relaxed text-sm sm:text-base">
                        Layanan antar jemput dan rental mobil dengan supir profesional. Nikmati perjalanan nyaman, aman,
                        dan tepat waktu ke berbagai kota dan destinasi favorit Anda.
                    </p>
                    <div class="flex space-x-4">
                        <a href="#"
                            class="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors duration-300">
                            <i class="fab fa-instagram"></i>
                        </a>
                        <a href="#"
                            class="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors duration-300">
                            <i class="fab fa-youtube"></i>
                        </a>
                        <a href="#"
                            class="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors duration-300">
                            <i class="fab fa-telegram"></i>
                        </a>
                        <a href="#"
                            class="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors duration-300">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>

                <div>
                    <h5 class="font-outfit text-lg font-semibold mb-6 text-white">Navigasi</h5>
                    <ul class="space-y-3">
                        <li>
                            <a href="index.php"
                                class="text-slate-300 hover:text-primary-500 transition-colors duration-300 text-sm sm:text-base">Beranda</a>
                        </li>
                        <li>
                            <a href="#tentangkami"
                                class="text-slate-300 hover:text-primary-500 transition-colors duration-300 text-sm sm:text-base">Tentang
                                Kami</a>
                        </li>
                        <li>
                            <a href="#visimisi"
                                class="text-slate-300 hover:text-primary-500 transition-colors duration-300 text-sm sm:text-base">Visi
                                & Misi
                            </a>
                        </li>
                        <li>
                            <a href="#produkami"
                                class="text-slate-300 hover:text-primary-500 transition-colors duration-300 text-sm sm:text-base">Produk
                                Kami
                            </a>
                        </li>
                        <li>
                            <a href="#kontak"
                                class="text-slate-300 hover:text-primary-500 transition-colors duration-300 text-sm sm:text-base">Kontak
                            </a>
                        </li>
                         <li>
                            <a href="#testimoni"
                                class="text-slate-300 hover:text-primary-500 transition-colors duration-300 text-sm sm:text-base">Testimoni
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h5 class="font-outfit text-lg font-semibold mb-6 text-white">Kontak</h5>
                    <div class="space-y-4">
                        <div class="flex items-start space-x-3">
                            <div
                                class="w-5 h-5 bg-primary-600 rounded-lg flex items-center justify-center text-xs mt-1">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div>
                                <div class="text-slate-300 text-sm sm:text-base">Email</div>
                                <div class="text-xs sm:text-sm text-slate-400">radtrans@gmail.com</div>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div
                                class="w-5 h-5 bg-primary-600 rounded-lg flex items-center justify-center text-xs mt-1">
                                <i class="fas fa-phone"></i>
                            </div>
                            <div>
                                <div class="text-slate-300 text-sm sm:text-base">Telepon</div>
                                <div class="text-xs sm:text-sm text-slate-400">+62 821 3522 4733</div>
                            </div>
                        </div>
                        <div class="flex items-start space-x-3">
                            <div
                                class="w-5 h-5 bg-primary-600 rounded-lg flex items-center justify-center text-xs mt-1">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div>
                                <div class="text-slate-300 text-sm sm:text-base">Lokasi</div>
                                <div class="text-xs sm:text-sm text-slate-400">Yogyakarta, Indonesia</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="border-t border-slate-800 pt-8">
                <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div class="text-slate-400 text-xs sm:text-sm">
                        © 2025 RAD Trans. All rights reserved.
                    </div>
                    <div class="flex items-center space-x-6 text-xs sm:text-sm">
                        <a href="#" class="text-slate-400 hover:text-primary-400 transition-colors duration-300">Design
                            by Rasya Athaya Dezukra</a>
                    </div>
                </div>
            </div>
        </div>
    </footer>

    <script>
        // Mobile menu functionality
        document.addEventListener('DOMContentLoaded', function () {
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileMenu = document.getElementById('mobileMenu');

            if (mobileMenuBtn && mobileMenu) {
                const toggleMenu = (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    mobileMenu.classList.toggle('active');

                    const icon = mobileMenuBtn.querySelector('i');
                    if (mobileMenu.classList.contains('active')) {
                        icon.className = 'fas fa-times text-xl';
                        mobileMenuBtn.setAttribute('aria-expanded', 'true');
                    } else {
                        icon.className = 'fas fa-bars text-xl';
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    }
                };

                mobileMenuBtn.addEventListener('click', toggleMenu);
                mobileMenuBtn.addEventListener('touchend', toggleMenu, { passive: false });

                // Close mobile menu when clicking outside
                document.addEventListener('click', (e) => {
                    if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
                        mobileMenu.classList.remove('active');
                        const icon = mobileMenuBtn.querySelector('i');
                        icon.className = 'fas fa-bars text-xl';
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    }
                });

                // Handle window resize
                window.addEventListener('resize', () => {
                    if (window.innerWidth >= 768 && mobileMenu.classList.contains('active')) {
                        mobileMenu.classList.remove('active');
                        const icon = mobileMenuBtn.querySelector('i');
                        icon.className = 'fas fa-bars text-xl';
                        mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    }
                });
            }

            // Navbar scroll behavior
            const navbar = document.getElementById('mainNav');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 100) {
                    navbar.classList.remove('bg-white/95');
                    navbar.classList.add('bg-white/85', 'shadow-lg');
                } else {
                    navbar.classList.remove('bg-white/85', 'shadow-lg');
                    navbar.classList.add('bg-white/95');
                }
            });

            // Sidebar navigation
            const sidebarLinks = document.querySelectorAll('.sidebar-link');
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

                        // Update active state
                        sidebarLinks.forEach(innerLink => {
                            innerLink.classList.remove('active', 'bg-primary-50', 'text-primary-600');
                            innerLink.classList.add('text-slate-700');
                            const icon = innerLink.querySelector('.w-10');
                            if (icon) {
                                icon.classList.remove('from-primary-500', 'to-primary-700');
                                icon.classList.add('from-slate-400', 'to-slate-600');
                            }
                        });

                        this.classList.add('active', 'bg-primary-50', 'text-primary-600');
                        this.classList.remove('text-slate-700');
                        const activeIcon = this.querySelector('.w-10');
                        if (activeIcon) {
                            activeIcon.classList.remove('from-slate-400', 'to-slate-600');
                            activeIcon.classList.add('from-primary-500', 'to-primary-700');
                        }
                    }
                });
            });

            // Smooth scroll for anchor links
            document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);

                    if (targetElement) {
                        e.preventDefault();
                        const navHeight = navbar ? navbar.offsetHeight : 0;
                        const targetPosition = targetElement.offsetTop - navHeight - 20;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Scroll spy for sidebar
            window.addEventListener('scroll', function () {
                const scrollPosition = window.scrollY + 150;

                document.querySelectorAll('div[id]').forEach(section => {
                    if (section.id === 'tentangkami' || section.id === 'visimisi' ||
                        section.id === 'artikel' || section.id === 'produkami' ||
                        section.id === 'kontak' || section.id === 'testimoni') {

                        const sectionTop = section.offsetTop;
                        const sectionBottom = sectionTop + section.offsetHeight;

                        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                            sidebarLinks.forEach(link => {
                                link.classList.remove('active', 'bg-primary-50', 'text-primary-600');
                                link.classList.add('text-slate-700');
                                const icon = link.querySelector('.w-10');
                                if (icon) {
                                    icon.classList.remove('from-primary-500', 'to-primary-700');
                                    icon.classList.add('from-slate-400', 'to-slate-600');
                                }

                                if (link.getAttribute('href') === '#' + section.id) {
                                    link.classList.add('active', 'bg-primary-50', 'text-primary-600');
                                    link.classList.remove('text-slate-700');
                                    const activeIcon = link.querySelector('.w-10');
                                    if (activeIcon) {
                                        activeIcon.classList.remove('from-slate-400', 'to-slate-600');
                                        activeIcon.classList.add('from-primary-500', 'to-primary-700');
                                    }
                                }
                            });
                        }
                    }
                });
            });

            // Logika Flip Card
            document.addEventListener('DOMContentLoaded', function() {
                const flipCards = document.querySelectorAll('.flip-card');
                flipCards.forEach(card => {
                    const flipPrompt = card.querySelector('.flip-prompt');
                    const flipBack = card.querySelector('.flip-back');

                    if (flipPrompt) {
                        flipPrompt.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            card.classList.add('flipped');
                        });
                    }
                    
                    if (flipBack) {
                        flipBack.addEventListener('click', (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            card.classList.remove('flipped');
                        });
                    }
                });
            });
        });
    </script>
</body>
</html>