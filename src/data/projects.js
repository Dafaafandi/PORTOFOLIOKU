export const projectCategories = [
    { id: "all", label: { id: "Semua", en: "All" } },
    { id: "web", label: { id: "Website", en: "Web" } },
    { id: "mobile", label: { id: "Mobile", en: "Mobile" } },
    { id: "backend", label: { id: "IoT & Backend", en: "IoT & Backend" } },
];

export const projects = [
    {
        id: "pesona-lamongan",
        number: "01",
        title: "PESONA LAMONGAN",
        filterTags: ["web"],
        category: {
            id: "Website Informasi Wisata",
            en: "Tourism Information Website",
        },
        role: {
            id: "Frontend Web Developer",
            en: "Frontend Web Developer",
        },
        period: "2024",
        description: {
            id: "Situs informasi destinasi wisata di Lamongan dengan fokus pada navigasi sederhana dan penyajian lokasi yang mudah dipahami.",
            en: "A regional tourism showcase website for Lamongan focused on intuitive navigation and clear destination discovery.",
        },
        highlights: {
            id: [
                "Struktur navigasi ringkas (Beranda, Destinasi, Tentang, Login, Register)",
                "Tata letak responsif dengan HTML, CSS, dan JavaScript",
                "Penyajian visual destinasi wisata daerah secara terstruktur",
            ],
            en: [
                "Clean multi-page navigation flow (Home, Destinations, About, Auth)",
                "Responsive layout engineered with semantic HTML, CSS, and JavaScript",
                "Structured visual showcase highlighting local tourist destinations",
            ],
        },
        image: "/images/image.png",
        images: ["/images/image.png"],
        alt: "Tampilan website Pesona Lamongan",
        stack: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: "senior-living",
        number: "02",
        title: "SENIOR LIVING",
        filterTags: ["web", "mobile", "backend"],
        category: {
            id: "Aplikasi Pengelolaan Panti Jompo",
            en: "Senior Care Management App",
        },
        role: {
            id: "Fullstack & Mobile Developer",
            en: "Fullstack & Mobile Developer",
        },
        period: "2024–2025",
        description: {
            id: "Aplikasi untuk membantu pengelola panti jompo mengatur kebutuhan operasional dan data penghuni melalui sistem berbasis web dan mobile.",
            en: "A web and mobile operational platform helping senior care staff organize resident records and daily workflows.",
        },
        highlights: {
            id: [
                "Backend manajemen data penghuni dan operasional berbasis Laravel",
                "Antarmuka aplikasi mobile menggunakan Flutter dan Dart",
                "Alur autentikasi akun dan pengelolaan jadwal kebutuhan harian",
            ],
            en: [
                "Laravel backend managing resident profiles and operational data",
                "Cross-platform mobile interface crafted with Flutter and Dart",
                "Structured account authentication and daily care tracking flows",
            ],
        },
        image: "/images/Senior Living.png",
        images: ["/images/Senior Living.png"],
        alt: "Tampilan aplikasi Senior Living",
        isLightCard: true,
        stack: ["Laravel", "Flutter", "Dart"],
    },
    {
        id: "server-monitoring",
        number: "03",
        title: "SERVER MONITORING",
        filterTags: ["web", "mobile", "backend"],
        category: {
            id: "Tugas Akhir · IoT & Kendali Server",
            en: "Final Project · IoT & Server Control",
        },
        role: {
            id: "IoT, Web & Mobile Developer",
            en: "IoT, Web & Mobile Developer",
        },
        period: "2025–2026",
        description: {
            id: "Project tugas akhir untuk memantau dan mengendalikan server melalui sistem IoT yang terhubung ke web dashboard dan aplikasi mobile.",
            en: "Capstone IoT engineering project to monitor server sensors, intrusion alerts, and remote power controls across web and mobile.",
        },
        highlights: {
            id: [
                "Pemantauan suhu CPU, suhu & kelembapan ruangan (DHT22), serta arus listrik secara real-time",
                "Integrasi alert IDS Snort serta kontrol daya jarak jauh (Power On, Power Off, Restart) via ESP32",
                "Sinkronisasi backend ke Web Dashboard dan aplikasi mobile Admin",
            ],
            en: [
                "Real-time monitoring of CPU temp, ambient humidity (DHT22), and current draw",
                "Integrated Snort IDS security alerts and remote power control via ESP32",
                "Unified backend telemetry powering both Web Dashboard and Mobile Admin app",
            ],
        },
        image: "/images/portfolio-server-web.png",
        secondaryImage: "/images/portfolio-server-app.png",
        images: [
            "/images/portfolio-server-web.png",
            "/images/portfolio-server-app.png",
        ],
        alt: "Dashboard web dan aplikasi mobile Server Monitoring",
        stack: ["IoT", "Web Dashboard", "Mobile App", "Server Control"],
    },
    {
        id: "hcdev-petrokimia",
        number: "04",
        title: "HCDEV PETROKIMIA (Magang)",
        filterTags: ["web", "mobile"],
        category: {
            id: "Magang Industri · Web & App",
            en: "Industry Internship · Web & App",
        },
        role: {
            id: "Software Developer Intern",
            en: "Software Developer Intern",
        },
        period: "2025",
        description: {
            id: "Project waktu magang untuk pengembangan, perbaikan, dan pemeliharaan fitur pada web serta aplikasi HCDEV Petrokimia Gresik.",
            en: "Industry internship project developing, refining, and maintaining web and mobile features for HCDEV Petrokimia Gresik.",
        },
        highlights: {
            id: [
                "Pengembangan dan perbaikan bug pada sistem web dan aplikasi internal HCDEV",
                "Kolaborasi bersama tim pengembang dan pengujian software terstruktur",
                "Penyesuaian kebutuhan fitur operasional Human Capital Development",
            ],
            en: [
                "Feature development and bug resolution for internal HCDEV web and mobile apps",
                "Team collaboration using structured version control and software testing",
                "Delivered feature enhancements tailored to Human Capital Development workflows",
            ],
        },
        image: "/images/portfolio-hcdev.png",
        images: ["/images/portfolio-hcdev.png"],
        alt: "Human Capital Development Petrokimia Gresik",
        isLightCard: true,
        liveUrl: "https://hcdev-web.mamorasoft.com/",
        stack: ["Magang Industri", "Web & Mobile", "Petrokimia Gresik"],
    },
    {
        id: "portfolio-web",
        number: "05",
        title: "MY PORTFOLIO WEBSITE",
        filterTags: ["web"],
        category: {
            id: "Interactive Personal Showcase",
            en: "Interactive Personal Showcase",
        },
        role: {
            id: "UI Engineering & Frontend Developer",
            en: "UI Engineering & Frontend Developer",
        },
        period: "2026",
        description: {
            id: "Website portofolio pribadi interaktif dengan gerbang pembuka 1 halaman penuh, transisi tirai sinematik, galeri 3D interaktif, dan tampilan responsif di perangkat mobile.",
            en: "Interactive personal portfolio featuring a full-screen cover gate, obsidian curtain page transitions, a 3D curved project carousel, and mobile-first ergonomics.",
        },
        highlights: {
            id: [
                "Gerbang awal 1 layar penuh dengan animasi tirai 4-tahap GPU-composited",
                "Galeri 3D melengkung mendukung geser sentuh, drag mouse, filter kategori, dan slider Vue 3",
                "Dukungan dwibahasa ID/EN serta optimasi responsif khusus iPhone & Desktop",
            ],
            en: [
                "Full-screen cover gate with a 4-phase GPU-composited curtain transition",
                "Swipeable 3D curved carousel with category filtering and Vue 3 multi-image slider",
                "Bilingual ID/EN toggle and responsive ergonomics tailored for iPhone and desktop",
            ],
        },
        image: "/images/portfolio-cover.jpg",
        images: ["/images/portfolio-cover.jpg", "/images/portfolio-about.jpg"],
        alt: "Preview website My Portfolio Muhammad Abi Dafa Afandi",
        isPortfolioCard: true,
        liveUrl: "https://abidafaaa.vercel.app/",
        stack: ["React", "Vue 3", "Vite", "CSS 3D & Motion"],
    },
    {
        id: "absensi-os",
        number: "06",
        title: "ABSENSI HARIAN KARYAWAN OS",
        filterTags: ["web"],
        category: {
            id: "Sistem Kehadiran Multi-Site",
            en: "Multi-Site Attendance System",
        },
        role: {
            id: "Fullstack Web Developer",
            en: "Fullstack Web Developer",
        },
        period: "2026",
        description: {
            id: "Sistem web absensi harian karyawan outsourcing (Absensi OS Multi-Site) dengan pencatatan jam masuk/pulang real-time WIB, rekap kehadiran per site penempatan, serta pengelolaan data karyawan.",
            en: "Multi-site outsourcing employee attendance web system (Absensi OS) featuring real-time WIB check-in/check-out logging, per-site attendance tracking, and workforce master data management.",
        },
        highlights: {
            id: [
                "Dashboard Absensi Harian dengan ringkasan real-time (Total Aktif, Sudah Masuk, Sedang Bertugas, Pulang) dan jam otomatis WIB",
                "Pencatatan kehadiran masuk & pulang per site penempatan beserta catatan shift dan filter lokasi instan",
                "Modul Data Karyawan & Site Penempatan (Surabaya, Jakarta, dll.) lengkap dengan pencarian, tambah site, serta tambah & edit karyawan",
            ],
            en: [
                "Daily attendance dashboard displaying live workforce KPIs and synchronized automatic WIB (UTC+7) clock",
                "Per-site check-in and check-out recording with optional shift notes and instant site filtering",
                "Workforce & Multi-Site management module supporting site creation, search filtering, and employee profile editing",
            ],
        },
        image: "/images/portfolio-absensi-harian.jpg",
        images: [
            "/images/portfolio-absensi-harian.jpg",
            "/images/portfolio-absensi-karyawan.jpg",
        ],
        alt: "Tampilan sistem Absensi Harian Karyawan OS Multi-Site",
        isLightCard: true,
        liveUrl: "https://abidafaaa.infinityfree.me/",
        stack: ["Web App", "Multi-Site", "Real-Time WIB", "Workforce CRUD"],
    },
];
