import { useState } from "react";
import "./styles/portfolio.css";

const jpegImages = new Set([
    "about",
    "cover",
    "education-portrait",
    "graduation-detail",
    "graduation-wide",
    "hard-api",
    "hard-laravel",
    "soft-skills-team",
    "thanks",
]);
const image = (name) =>
    `/images/portfolio-${name}.${jpegImages.has(name) ? "jpg" : "png"}`;

function Header() {
    const [open, setOpen] = useState(false);
    const links = [
        ["top", "Home"],
        ["education", "Photo"],
        ["about", "About Me"],
        ["contact", "Contact"],
    ];
    return (
        <header className="site-header">
            <a className="brand" href="#top">
                Muhammad Abi Dafa Afandi
            </a>
            <nav
                className={`site-nav${open ? " is-open" : ""}`}
                aria-label="Navigasi utama"
            >
                {links.map(([id, label]) => (
                    <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
                        {label}
                    </a>
                ))}
            </nav>
            <button
                className={`menu-toggle${open ? " is-open" : ""}`}
                type="button"
                aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <span />
                <span />
            </button>
        </header>
    );
}

function App() {
    return (
        <>
            <Header />
            <main>
                <section className="page-section cover-page" id="top">
                    <img
                        className="cover-photo"
                        src={image("cover")}
                        alt="Dafa saat menjadi staf ahli Himpunan Mahasiswa Kampus Lamongan"
                        fetchPriority="high"
                    />
                    <div className="cover-copy">
                        <h1>
                            My <span>Portfolio</span>
                        </h1>
                        <div className="presented">
                            <span>Presented by</span>
                            <strong>Dafa</strong>
                        </div>
                        <a className="explore-button" href="#about">
                            Explore Now
                        </a>
                    </div>
                </section>

                <section className="page-section about-page" id="about">
                    <div className="about-copy">
                        <h2 className="page-title">About Me</h2>
                        <p>
                            Lulusan Diploma III Teknik Informatika dari
                            Politeknik Elektronika Negeri Surabaya (PENS) dengan
                            minat dan pengalaman di bidang Web Development dan
                            Software Development. Memiliki pengalaman sebagai
                            Software Developer serta pengalaman mengembangkan
                            aplikasi menggunakan Laravel, PHP, JavaScript,
                            MySQL, Flutter dll. Terbiasa mempelajari teknologi
                            baru, bekerja secara mandiri maupun dalam tim, serta
                            menyelesaikan tugas pengembangan aplikasi sesuai
                            kebutuhan.
                        </p>
                    </div>
                    <img
                        className="about-photo"
                        src={image("about")}
                        alt="Foto gedung kampus hitam putih"
                        loading="lazy"
                    />
                </section>

                <section className="page-section education-page" id="education">
                    <div className="education-info">
                        <img
                            className="education-portrait"
                            src={image("education-portrait")}
                            alt="Dafa mengenakan jas almamater"
                            loading="lazy"
                        />
                        <div className="education-copy">
                            <strong>Teknik Informatika</strong>
                            <span>POLITEKNIK ELEKTRONIKA NEGERI SURABAYA</span>
                            <span>2023-2026</span>
                            <span>IPK, 3,47</span>
                            <strong className="competency-title">
                                Bidang Kompetensi
                            </strong>
                            <ul>
                                <li>Web Developer</li>
                                <li>Fullstack developer</li>
                                <li>Mobile Developer</li>
                                <li>Software Developer</li>
                            </ul>
                        </div>
                    </div>
                    <div className="graduation-photos">
                        <h2 className="page-title">Education</h2>
                        <img
                            src={image("graduation-wide")}
                            alt="Momen wisuda di Politeknik Elektronika Negeri Surabaya"
                            loading="lazy"
                        />
                        <img
                            src={image("graduation-detail")}
                            alt="Penyerahan penghargaan saat wisuda"
                            loading="lazy"
                        />
                    </div>
                </section>

                <section className="page-section soft-page">
                    <div className="soft-photos">
                        <img
                            src={image("soft-skills-team")}
                            alt="Ilustrasi kerja sama dan soft skills"
                            loading="lazy"
                        />
                        <img
                            src={image("soft-skills-person")}
                            alt="Ilustrasi kemampuan interpersonal"
                            loading="lazy"
                        />
                    </div>
                    <div className="soft-copy">
                        <h2 className="page-title">Soft Skill</h2>
                        <ul>
                            <li>Kerja sama tim</li>
                            <li>Kemandirian dan inisiatif belajar</li>
                            <li>Adaptabilitas</li>
                            <li>Tanggung jawab dan disiplin</li>
                            <li>Ketelitian</li>
                            <li>Pemecahan masalah</li>
                            <li>Manajemen waktu</li>
                        </ul>
                    </div>
                </section>

                <section className="page-section hard-page">
                    <div className="hard-copy">
                        <h2 className="page-title">Hard Skill</h2>
                        <div className="hard-groups">
                            <article>
                                <b>01.</b>
                                <div>
                                    <span>Pemrograman dan framework</span>
                                    <ul>
                                        <li>Laravel dan PHP (backend web)</li>
                                        <li>
                                            JavaScript, HTML, CSS (frontend)
                                        </li>
                                        <li>Flutter (aplikasi mobile)</li>
                                    </ul>
                                </div>
                            </article>
                            <article>
                                <b>02.</b>
                                <div>
                                    <span>Data dan integrasi</span>
                                    <ul>
                                        <li>
                                            MySQL (pengolahan dan perancangan
                                            database)
                                        </li>
                                        <li>
                                            REST API (integrasi antar sistem)
                                        </li>
                                    </ul>
                                </div>
                            </article>
                            <article>
                                <b>03.</b>
                                <div>
                                    <span>Tools dan alur kerja</span>
                                    <ul>
                                        <li>
                                            Git dan GitHub (version control dan
                                            kolaborasi)
                                        </li>
                                        <li>Debugging dan bug fixing</li>
                                        <li>
                                            Software testing (pengujian bersama
                                            tim)
                                        </li>
                                        <li>
                                            Microsoft Excel, khususnya Pivot
                                            Table (analisis dan rangkuman data)
                                        </li>
                                    </ul>
                                </div>
                            </article>
                        </div>
                    </div>
                    <div className="hard-photos">
                        <img
                            className="laravel-photo"
                            src={image("hard-laravel")}
                            alt="Laravel dan Flutter"
                            loading="lazy"
                        />
                        <img
                            src={image("hard-api")}
                            alt="Diagram REST API"
                            loading="lazy"
                        />
                        <img
                            src={image("hard-github")}
                            alt="Infografik alur kerja GitHub"
                            loading="lazy"
                        />
                    </div>
                </section>

                <section className="page-section favorite-page" id="projects">
                    <h2 className="page-title">My Favorite Portfolio</h2>
                    <div className="favorite-projects">
                        <article>
                            <div className="monitor-images">
                                <img
                                    src={image("server-web")}
                                    alt="Dashboard web Server Monitoring"
                                    loading="lazy"
                                />
                                <img
                                    src={image("server-app")}
                                    alt="Aplikasi mobile Server Monitoring"
                                    loading="lazy"
                                />
                            </div>
                            <h3>SERVER MONITORING</h3>
                            <p>
                                Project tugas akhir untuk memantau dan
                                mengendalikan server melalui sistem IoT yang
                                terhubung ke web dashboard dan aplikasi mobile.
                            </p>
                            <ul>
                                <li>IoT</li>
                                <li>Web Dashboard</li>
                                <li>Mobile App</li>
                                <li>Server Control</li>
                            </ul>
                        </article>
                        <article>
                            <img
                                src={image("hcdev")}
                                alt="Logo Human Capital Development Petrokimia Gresik"
                                loading="lazy"
                            />
                            <h3>HCDEV PETROKIMIA (Magang)</h3>
                            <p>
                                Project waktu magang untuk
                                pengembangan,perbaikan dll untuk web dan
                                aplikasi HCDEV PETROKIMIA
                            </p>
                        </article>
                    </div>
                </section>

                <section className="page-section contact-page" id="contact">
                    <img
                        className="contact-photo"
                        src={image("contact")}
                        alt="Dafa mengenakan setelan jas"
                        loading="lazy"
                    />
                    <div className="contact-copy">
                        <h2 className="page-title">My Contact</h2>
                        <a href="tel:+6285646144358">
                            <span>☎</span> +6285646144358
                        </a>
                        <a href="https://abidafaaa.vercel.app/">
                            <span>◎</span> https://abidafaaa.vercel.app/
                        </a>
                        <a href="mailto:Dafaafandi946@gmail.com">
                            <span>✉</span> Dafaafandi946@gmail.com
                        </a>
                        <p>
                            <span>●</span> Lamongan
                        </p>
                    </div>
                </section>

                <section className="page-section thanks-page">
                    <h2 className="page-title">Thank You</h2>
                    <img
                        src={image("thanks")}
                        alt="Foto formal Muhammad Abi Dafa Afandi"
                        loading="lazy"
                    />
                </section>
            </main>
        </>
    );
}

export default App;
