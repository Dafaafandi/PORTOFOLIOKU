import { useEffect, useRef, useState } from "react";
import { projects } from "./data/projects";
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

const NAV_LINKS = [
    ["top", "Home"],
    ["about", "About Me"],
    ["education", "Photo"],
    ["projects", "Projects"],
    ["contact", "Contact"],
];

const RAIL_SECTIONS = [
    ["top", "Home"],
    ["about", "About Me"],
    ["education", "Education"],
    ["soft-skills", "Soft Skill"],
    ["hard-skills", "Hard Skill"],
    ["projects", "Projects"],
    ["contact", "Contact"],
    ["thanks", "Thank You"],
];

const MARQUEE_ITEMS = [
    "Laravel & PHP",
    "JavaScript",
    "Flutter Mobile",
    "MySQL Database",
    "REST API",
    "IoT Systems",
    "Git & GitHub",
    "Software Testing",
    "Fullstack Development",
];

const COMPETENCIES = [
    "Web Developer",
    "Fullstack Developer",
    "Mobile Developer",
    "Software Developer",
];

const SOFT_SKILLS = [
    "Kerja sama tim",
    "Kemandirian dan inisiatif belajar",
    "Adaptabilitas",
    "Tanggung jawab dan disiplin",
    "Ketelitian",
    "Pemecahan masalah",
    "Manajemen waktu",
];

const HARD_SKILL_GROUPS = [
    {
        number: "01.",
        title: "Pemrograman dan framework",
        items: [
            "Laravel dan PHP (backend web)",
            "JavaScript, HTML, CSS (frontend)",
            "Flutter (aplikasi mobile)",
        ],
    },
    {
        number: "02.",
        title: "Data dan integrasi",
        items: [
            "MySQL (pengolahan dan perancangan database)",
            "REST API (integrasi antar sistem)",
        ],
    },
    {
        number: "03.",
        title: "Tools dan alur kerja",
        items: [
            "Git dan GitHub (version control dan kolaborasi)",
            "Debugging dan bug fixing",
            "Software testing (pengujian bersama tim)",
            "Microsoft Excel, khususnya Pivot Table (analisis dan rangkuman data)",
        ],
    },
];

function BrandMark() {
    return (
        <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32">
                <path
                    d="M7 10.5h4.2c3.2 0 5.3 2 5.3 5.5s-2.1 5.5-5.3 5.5H7v-11Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                />
                <path
                    d="M18.2 21.5 21.8 10.5l3.6 11M19.3 18h5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </span>
    );
}

function IconPhone() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    );
}

function IconGlobe() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M2 12h20" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
    );
}

function IconMail() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
    );
}

function IconPin() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    );
}

function IconArrowRight() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}

function IconArrowLeft() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
        </svg>
    );
}

function IconArrowUp() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 19V5" />
            <path d="m5 12 7-7 7 7" />
        </svg>
    );
}

function IconDownload() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5" />
            <path d="M12 15V3" />
        </svg>
    );
}

function IconExpand() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 3h6v6" />
            <path d="M9 21H3v-6" />
            <path d="M21 3l-7 7" />
            <path d="M3 21l7-7" />
        </svg>
    );
}

function IconClose() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    );
}

function IconCopy() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
    );
}

function IconCheck() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
        </svg>
    );
}

function AnimatedIpk({ value = 3.47 }) {
    const ref = useRef(null);
    const [display, setDisplay] = useState("3,47");

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduceMotion) return undefined;

        let started = false;
        let rafId = 0;

        const runCount = () => {
            if (started) return;
            started = true;
            const duration = 950;
            const start = performance.now();
            const tick = (now) => {
                const progress = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = (value * eased).toFixed(2).replace(".", ",");
                setDisplay(current);
                if (progress < 1) {
                    rafId = window.requestAnimationFrame(tick);
                }
            };
            rafId = window.requestAnimationFrame(tick);
        };

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    runCount();
                    observer.disconnect();
                }
            },
            { threshold: 0.3 },
        );
        observer.observe(el);

        return () => {
            observer.disconnect();
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, [value]);

    return (
        <span ref={ref} className="ipk-badge">
            IPK {display}
        </span>
    );
}

function ZoomableImage({
    src,
    alt,
    className = "",
    loading = "lazy",
    onZoom,
}) {
    return (
        <button
            type="button"
            className={`image-zoom-card ${className}`.trim()}
            onClick={() => onZoom({ src, alt })}
            aria-label={`Perbesar gambar: ${alt}`}
        >
            <img src={src} alt={alt} loading={loading} decoding="async" />
            <span className="zoom-badge" aria-hidden="true">
                <IconExpand />
            </span>
        </button>
    );
}

function Lightbox({ item, onClose }) {
    useEffect(() => {
        if (!item) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [item, onClose]);

    if (!item) return null;

    return (
        <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={item.alt}
            onClick={onClose}
        >
            <div
                className="lightbox-content"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="lightbox-close"
                    onClick={onClose}
                    aria-label="Tutup pratinjau gambar"
                >
                    <IconClose />
                </button>
                <img src={item.src} alt={item.alt} />
                <p className="lightbox-caption">{item.alt}</p>
            </div>
        </div>
    );
}

function Header({ activeNavSection, scrolled, onNavigate }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!open) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") setOpen(false);
        };
        const onResize = () => {
            if (window.innerWidth >= 900) setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("resize", onResize);
        };
    }, [open]);

    const handleLinkClick = (event, id) => {
        event.preventDefault();
        setOpen(false);
        onNavigate(id);
    };

    return (
        <header
            className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-menu-open" : ""}`}
        >
            <a
                className="brand"
                href="#top"
                onClick={(e) => handleLinkClick(e, "top")}
            >
                <BrandMark />
                <span>Muhammad Abi Dafa Afandi</span>
            </a>

            {open && (
                <div
                    className="nav-backdrop"
                    aria-hidden="true"
                    onClick={() => setOpen(false)}
                />
            )}

            <nav
                className={`site-nav${open ? " is-open" : ""}`}
                aria-label="Navigasi utama"
            >
                {NAV_LINKS.map(([id, label], index) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        className={activeNavSection === id ? "is-active" : ""}
                        style={{ "--nav-delay": `${index * 45}ms` }}
                        onClick={(e) => handleLinkClick(e, id)}
                    >
                        {label}
                    </a>
                ))}
            </nav>

            <button
                className={`menu-toggle${open ? " is-open" : ""}`}
                type="button"
                aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
            >
                <span />
                <span />
                <span />
            </button>

            <span className="scroll-progress" aria-hidden="true" />
        </header>
    );
}

function TransitionCurtain({ phase }) {
    if (phase === "idle") return null;

    return (
        <div
            className={`page-transition-curtain is-${phase}`}
            aria-hidden="true"
        >
            <div className="curtain-emblem">
                <BrandMark />
                <span>PORTFOLIO</span>
            </div>
        </div>
    );
}

function SectionRail({ activeSlide, onNavigate }) {
    return (
        <aside className="section-rail" aria-label="Indikator bagian halaman">
            {RAIL_SECTIONS.map(([id, label]) => (
                <a
                    key={id}
                    href={`#${id}`}
                    className={`rail-dot${activeSlide === id ? " is-active" : ""}`}
                    aria-label={label}
                    onClick={(e) => {
                        e.preventDefault();
                        onNavigate(id);
                    }}
                >
                    <span className="rail-label">{label}</span>
                    <span className="rail-pip" aria-hidden="true" />
                </a>
            ))}
        </aside>
    );
}

function ProjectCarousel({ onZoom }) {
    const total = projects.length;
    const [activeIndex, setActiveIndex] = useState(2);
    const [dragRatio, setDragRatio] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== "undefined" ? window.innerWidth < 900 : false,
    );
    const pointerRef = useRef({
        down: false,
        startX: 0,
        startY: 0,
        dx: 0,
        horizontal: false,
    });

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth < 900);
        window.addEventListener("resize", onResize, { passive: true });
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const goTo = (index) => {
        setActiveIndex(((index % total) + total) % total);
    };

    const step = (delta) => goTo(activeIndex + delta);

    const onPointerDown = (event) => {
        if (event.button !== 0 && event.pointerType === "mouse") return;
        pointerRef.current = {
            down: true,
            startX: event.clientX,
            startY: event.clientY,
            dx: 0,
            horizontal: false,
        };
    };

    const onPointerMove = (event) => {
        const state = pointerRef.current;
        if (!state.down) return;
        const dx = event.clientX - state.startX;
        const dy = event.clientY - state.startY;

        if (!state.horizontal) {
            if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
                state.horizontal = true;
                setIsDragging(true);
            } else if (Math.abs(dy) > 12) {
                state.down = false;
                return;
            }
        }

        if (state.horizontal) {
            state.dx = dx;
            const unit = isMobile ? 220 : 320;
            const ratio = Math.max(-1.4, Math.min(1.4, dx / unit));
            setDragRatio(ratio);
        }
    };

    const finishDrag = () => {
        const state = pointerRef.current;
        if (!state.down) return;
        const wasHorizontal = state.horizontal;
        const dx = state.dx;
        state.down = false;
        state.horizontal = false;
        setIsDragging(false);
        setDragRatio(0);

        if (wasHorizontal) {
            if (dx < -44) step(1);
            else if (dx > 44) step(-1);
        }
    };

    const onStageKeyDown = (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
        }
    };

    const activeProject = projects[activeIndex];

    return (
        <div
            className="carousel-shell"
            data-reveal="up"
            onKeyDown={onStageKeyDown}
        >
            <div
                className={`carousel-stage${isDragging ? " is-dragging" : ""}`}
                tabIndex={0}
                role="region"
                aria-roledescription="carousel"
                aria-label="Galeri Proyek Portofolio"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                onPointerLeave={finishDrag}
            >
                {projects.map((project, index) => {
                    let diff = (((index - activeIndex) % total) + total) % total;
                    if (diff > total / 2) diff -= total;

                    const offset = diff + dragRatio;
                    const abs = Math.abs(offset);
                    const xPercent = isMobile ? offset * 82 : offset * 92;
                    const zDepth = isMobile ? -abs * 95 : -abs * 145;
                    const rotY = isMobile ? -offset * 17 : -offset * 21;
                    const scale = Math.max(0.72, 1 - abs * 0.11);
                    const opacity = abs > 2.35 ? 0 : Math.max(0.28, 1 - abs * 0.24);
                    const zIndex = 20 - Math.round(abs * 4);
                    const isCenter = diff === 0;

                    return (
                        <article
                            key={project.id}
                            className={`carousel-card${isCenter ? " is-center" : ""}${project.isLightCard ? " is-light-surface" : ""}`}
                            style={{
                                zIndex,
                                opacity,
                                transform: `translate3d(-50%, -50%, 0) perspective(1400px) translateX(${xPercent}%) translateZ(${zDepth}px) rotateY(${rotY}deg) scale(${scale})`,
                            }}
                            onClick={() => {
                                if (Math.abs(pointerRef.current.dx) > 8) return;
                                if (!isCenter) {
                                    goTo(index);
                                } else {
                                    onZoom({
                                        src: project.image,
                                        alt: project.alt,
                                    });
                                }
                            }}
                        >
                            {project.isPortfolioCard ? (
                                <div className="mini-portfolio-preview">
                                    <img
                                        src={project.image}
                                        alt={project.alt}
                                        loading="lazy"
                                        draggable="false"
                                    />
                                    <div className="mini-portfolio-copy">
                                        <span className="mini-badge">
                                            LIVE PORTFOLIO
                                        </span>
                                        <strong>My Portfolio</strong>
                                        <small>
                                            Muhammad Abi Dafa Afandi ·
                                            Fullstack Developer
                                        </small>
                                    </div>
                                </div>
                            ) : project.secondaryImage ? (
                                <div className="carousel-dual-shots">
                                    <img
                                        src={project.image}
                                        alt={project.alt}
                                        loading="lazy"
                                        draggable="false"
                                    />
                                    <img
                                        src={project.secondaryImage}
                                        alt={`${project.title} Mobile App`}
                                        loading="lazy"
                                        draggable="false"
                                    />
                                </div>
                            ) : (
                                <img
                                    className="carousel-single-shot"
                                    src={project.image}
                                    alt={project.alt}
                                    loading="lazy"
                                    draggable="false"
                                />
                            )}

                            <div className="carousel-card-overlay">
                                <span className="carousel-card-cat">
                                    {project.category}
                                </span>
                                <h3>{project.title}</h3>
                            </div>

                            {isCenter && (
                                <span
                                    className="zoom-badge"
                                    aria-hidden="true"
                                >
                                    <IconExpand />
                                </span>
                            )}
                        </article>
                    );
                })}
            </div>

            <div className="carousel-controls">
                <button
                    type="button"
                    className="carousel-nav-btn"
                    onClick={() => step(-1)}
                    aria-label="Proyek sebelumnya"
                >
                    <IconArrowLeft />
                </button>

                <div
                    className="carousel-dots"
                    role="tablist"
                    aria-label="Pilih proyek"
                >
                    {projects.map((project, index) => (
                        <button
                            key={project.id}
                            type="button"
                            role="tab"
                            aria-selected={activeIndex === index}
                            aria-label={`Tampilkan ${project.title}`}
                            className={`carousel-dot${activeIndex === index ? " is-active" : ""}`}
                            onClick={() => goTo(index)}
                        />
                    ))}
                </div>

                <button
                    type="button"
                    className="carousel-nav-btn"
                    onClick={() => step(1)}
                    aria-label="Proyek berikutnya"
                >
                    <IconArrowRight />
                </button>
            </div>

            <div key={activeProject.id} className="carousel-spotlight-info">
                <div className="spotlight-meta">
                    <span className="spotlight-num">
                        {activeProject.number} /{" "}
                        {String(total).padStart(2, "0")}
                    </span>
                    <span className="spotlight-cat">
                        {activeProject.category}
                    </span>
                </div>
                <h3>{activeProject.title}</h3>
                <p>{activeProject.description}</p>
                <div className="spotlight-footer">
                    <ul className="tech-tags">
                        {activeProject.stack.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                    <button
                        type="button"
                        className="preview-btn"
                        onClick={() =>
                            onZoom({
                                src: activeProject.image,
                                alt: activeProject.alt,
                            })
                        }
                    >
                        <IconExpand />
                        <span>Perbesar Preview</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

function revealVisibleNodes() {
    const nodes = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    const viewportThreshold = window.innerHeight * 1.05;
    nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top <= viewportThreshold) {
            node.classList.add("is-visible");
        }
    });
}

function attachInteractiveSpotlights(reduceMotion) {
    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!canHover || reduceMotion) return () => {};

    const targets = Array.from(
        document.querySelectorAll("[data-spotlight], [data-tilt]"),
    );

    const handlers = targets.map((el) => {
        const hasTilt = el.hasAttribute("data-tilt");
        const onMove = (event) => {
            const rect = el.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            el.style.setProperty("--mx", `${x.toFixed(1)}px`);
            el.style.setProperty("--my", `${y.toFixed(1)}px`);
            el.style.setProperty("--spot-opacity", "1");

            if (hasTilt && rect.width > 0 && rect.height > 0) {
                const px = (x / rect.width - 0.5) * 2;
                const py = (y / rect.height - 0.5) * 2;
                el.style.setProperty("--rx", `${(-py * 3.8).toFixed(2)}deg`);
                el.style.setProperty("--ry", `${(px * 4.2).toFixed(2)}deg`);
            }
        };

        const onLeave = () => {
            el.style.setProperty("--spot-opacity", "0");
            if (hasTilt) {
                el.style.setProperty("--rx", "0deg");
                el.style.setProperty("--ry", "0deg");
            }
        };

        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
        };
    });

    return () => handlers.forEach((cleanup) => cleanup());
}

function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function App() {
    const [explored, setExplored] = useState(false);
    const [transitionPhase, setTransitionPhase] = useState("idle");
    const [activeNavSection, setActiveNavSection] = useState("top");
    const [activeSlide, setActiveSlide] = useState("top");
    const [scrolled, setScrolled] = useState(false);
    const [showBackTop, setShowBackTop] = useState(false);
    const [lightbox, setLightbox] = useState(null);
    const [toast, setToast] = useState(null);
    const [copiedKey, setCopiedKey] = useState("");
    const copyTimerRef = useRef(0);
    const toastTimerRef = useRef(0);
    const scrollAnimRef = useRef(0);
    const unlockTimerRef = useRef(0);
    const revealTimerRef = useRef(0);
    const focusTimerRef = useRef(0);

    const showToast = (message) => {
        setToast(message);
        if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = window.setTimeout(() => setToast(null), 2200);
    };

    const revealSectionById = (id, withFocusPulse = false) => {
        const target = document.getElementById(id);
        if (!target) return;
        target
            .querySelectorAll("[data-reveal]")
            .forEach((node) => node.classList.add("is-visible"));

        if (withFocusPulse) {
            document
                .querySelectorAll(".page-section.is-page-focus")
                .forEach((sec) => sec.classList.remove("is-page-focus"));
            void target.offsetWidth;
            target.classList.add("is-page-focus");
            if (focusTimerRef.current) {
                window.clearTimeout(focusTimerRef.current);
            }
            focusTimerRef.current = window.setTimeout(() => {
                target.classList.remove("is-page-focus");
            }, 950);
        }
    };

    const getTargetScrollTop = (id) => {
        if (id === "top") return 0;
        const headerHeight =
            parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue(
                    "--header-height",
                ),
            ) || 76;
        const targetEl = document.getElementById(id);
        if (!targetEl) return 0;
        return Math.max(
            0,
            targetEl.getBoundingClientRect().top +
                window.scrollY -
                headerHeight +
                1,
        );
    };

    const smoothScrollToId = (id, duration = 900) => {
        if (scrollAnimRef.current) {
            window.cancelAnimationFrame(scrollAnimRef.current);
            scrollAnimRef.current = 0;
        }

        const startY = window.scrollY;
        const targetTop = getTargetScrollTop(id);
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (reduceMotion || Math.abs(targetTop - startY) < 4) {
            window.scrollTo({ top: targetTop, behavior: "instant" });
            revealSectionById(id, true);
            return;
        }

        const startTime = performance.now();
        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = easeInOutQuart(progress);
            const nextY = startY + (targetTop - startY) * eased;
            window.scrollTo({ top: nextY, behavior: "instant" });

            if (progress < 1) {
                scrollAnimRef.current = window.requestAnimationFrame(step);
            } else {
                scrollAnimRef.current = 0;
                revealSectionById(id, true);
            }
        };

        scrollAnimRef.current = window.requestAnimationFrame(step);
    };

    const handleExploreUnlock = (targetId = "about") => {
        if (transitionPhase !== "idle") return;

        if (!explored) {
            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            if (reduceMotion) {
                setExplored(true);
                window.requestAnimationFrame(() => {
                    const top = getTargetScrollTop(targetId);
                    window.scrollTo({ top, behavior: "instant" });
                    revealSectionById(targetId, true);
                });
                return;
            }

            setTransitionPhase("entering");

            if (unlockTimerRef.current) {
                window.clearTimeout(unlockTimerRef.current);
            }
            if (revealTimerRef.current) {
                window.clearTimeout(revealTimerRef.current);
            }

            unlockTimerRef.current = window.setTimeout(() => {
                setExplored(true);
                setTransitionPhase("revealing");

                window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => {
                        const top = getTargetScrollTop(targetId);
                        window.scrollTo({ top, behavior: "instant" });
                        revealSectionById(targetId, true);
                        window.dispatchEvent(new Event("scroll"));
                    });
                });

                revealTimerRef.current = window.setTimeout(() => {
                    setTransitionPhase("idle");
                }, 760);
            }, 520);
            return;
        }

        smoothScrollToId(targetId, 860);
    };

    const handleCopy = async (key, text, event) => {
        event.preventDefault();
        event.stopPropagation();
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            // fallback if clipboard is unavailable
        }
        setCopiedKey(key);
        showToast("Berhasil disalin ke clipboard");
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopiedKey(""), 2000);
    };

    useEffect(() => {
        if (window.location.hash) {
            window.history.replaceState(
                null,
                "",
                window.location.pathname + window.location.search,
            );
        }
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle("is-gate-locked", !explored);
    }, [explored]);

    useEffect(() => {
        const root = document.documentElement;
        root.classList.add("reveal-ready");

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        if (reduceMotion) {
            document
                .querySelectorAll("[data-reveal]")
                .forEach((node) => node.classList.add("is-visible"));
        }

        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (
                        entry.isIntersecting ||
                        entry.boundingClientRect.top < window.innerHeight
                    ) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
        );

        document.querySelectorAll("[data-reveal]").forEach((node) => {
            revealObserver.observe(node);
        });

        const depthNodes = Array.from(document.querySelectorAll("[data-depth]"));
        const navIds = ["top", "about", "education", "projects", "contact"];
        const slideIds = RAIL_SECTIONS.map(([id]) => id);

        let frame = 0;
        let lastRun = 0;
        const syncScroll = () => {
            frame = 0;
            lastRun = performance.now();
            const y = window.scrollY;
            const vh = window.innerHeight;
            const maxScroll = document.documentElement.scrollHeight - vh;
            const progress = maxScroll > 0 ? Math.min(1, y / maxScroll) : 0;

            root.style.setProperty("--scroll-progress", progress.toFixed(4));
            if (!reduceMotion) {
                root.style.setProperty(
                    "--parallax-y",
                    `${Math.min(y * 0.14, 72).toFixed(1)}px`,
                );

                for (const node of depthNodes) {
                    const rect = node.getBoundingClientRect();
                    if (rect.bottom >= -120 && rect.top <= vh + 120) {
                        const center = rect.top + rect.height / 2;
                        const norm = Math.max(
                            -1,
                            Math.min(1, (center - vh / 2) / (vh * 0.75)),
                        );
                        node.style.setProperty("--depth", norm.toFixed(3));
                    }
                }
            }

            setScrolled((prev) => {
                const next = y > 24;
                return prev === next ? prev : next;
            });
            setShowBackTop((prev) => {
                const next = explored && y > Math.max(520, vh * 0.85);
                return prev === next ? prev : next;
            });

            const marker = vh * 0.36;
            let currentNav = "top";
            if (explored && maxScroll > 0 && y >= maxScroll - 40) {
                currentNav = "contact";
            } else {
                for (const id of navIds) {
                    const el = document.getElementById(id);
                    if (el && el.getBoundingClientRect().top <= marker) {
                        currentNav = id;
                    }
                }
            }
            setActiveNavSection((prev) =>
                prev === currentNav ? prev : currentNav,
            );

            let currentSlide = "top";
            if (explored && maxScroll > 0 && y >= maxScroll - 40) {
                currentSlide = "thanks";
            } else {
                for (const id of slideIds) {
                    const el = document.getElementById(id);
                    if (el && el.getBoundingClientRect().top <= marker) {
                        currentSlide = id;
                    }
                }
            }
            setActiveSlide((prev) =>
                prev === currentSlide ? prev : currentSlide,
            );

            revealVisibleNodes();
        };

        const onScroll = () => {
            const now = performance.now();
            if (now - lastRun >= 16) {
                if (frame) {
                    window.cancelAnimationFrame(frame);
                    frame = 0;
                }
                syncScroll();
                return;
            }
            if (!frame) {
                frame = window.requestAnimationFrame(syncScroll);
            }
        };

        const cleanupSpotlight = attachInteractiveSpotlights(reduceMotion);

        syncScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });

        return () => {
            revealObserver.disconnect();
            cleanupSpotlight();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, [explored]);

    useEffect(() => {
        return () => {
            document.documentElement.classList.remove("is-gate-locked");
            if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
            if (toastTimerRef.current) {
                window.clearTimeout(toastTimerRef.current);
            }
            if (scrollAnimRef.current) {
                window.cancelAnimationFrame(scrollAnimRef.current);
            }
            if (unlockTimerRef.current) {
                window.clearTimeout(unlockTimerRef.current);
            }
            if (revealTimerRef.current) {
                window.clearTimeout(revealTimerRef.current);
            }
            if (focusTimerRef.current) {
                window.clearTimeout(focusTimerRef.current);
            }
        };
    }, []);

    return (
        <>
            <div className="ambient-backdrop" aria-hidden="true">
                <span className="ambient-orb orb-1" />
                <span className="ambient-orb orb-2" />
                <span className="ambient-orb orb-3" />
                <span className="ambient-grid" />
            </div>

            {explored && (
                <Header
                    activeNavSection={activeNavSection}
                    scrolled={scrolled}
                    onNavigate={handleExploreUnlock}
                />
            )}

            <TransitionCurtain phase={transitionPhase} />

            {explored && (
                <SectionRail
                    activeSlide={activeSlide}
                    onNavigate={handleExploreUnlock}
                />
            )}

            <main className={explored ? "is-explored" : "is-locked"}>
                <section
                    className={`page-section cover-page${transitionPhase === "entering" ? " is-departing" : ""}${explored ? " is-unlocked" : " is-gated"}`}
                    id="top"
                >
                    <div className="cover-photo-wrap">
                        <img
                            className="cover-photo"
                            src={image("cover")}
                            alt="Dafa saat menjadi staf ahli Himpunan Mahasiswa Kampus Lamongan"
                            fetchPriority="high"
                        />
                        <div className="cover-photo-fade" aria-hidden="true" />
                    </div>

                    <div className="cover-copy">
                        <div className="cover-badge-row">
                            <span className="status-pill">
                                <span
                                    className="status-pulse"
                                    aria-hidden="true"
                                />
                                Available for Work
                            </span>
                            <p className="cover-eyebrow">
                                Software &amp; Web Developer
                            </p>
                        </div>
                        <h1>
                            <span className="title-mask">
                                <span className="title-word">My</span>
                            </span>
                            <span className="title-rule" aria-hidden="true" />
                            <span className="title-mask title-main">
                                <span className="title-word">Portfolio</span>
                            </span>
                        </h1>
                        <div className="presented">
                            <span>Presented by</span>
                            <strong>Dafa</strong>
                        </div>
                        <div className="cover-actions">
                            <button
                                type="button"
                                className={`explore-button${transitionPhase === "entering" ? " is-launching" : ""}`}
                                onClick={() => handleExploreUnlock("about")}
                            >
                                <span>
                                    {explored
                                        ? "Explore Portfolio"
                                        : "Explore Now"}
                                </span>
                                <IconArrowRight />
                            </button>
                        </div>
                    </div>

                    {explored && (
                        <a
                            className="scroll-cue"
                            href="#about"
                            aria-label="Gulir ke bagian About Me"
                            onClick={(e) => {
                                e.preventDefault();
                                handleExploreUnlock("about");
                            }}
                        >
                            <span className="scroll-cue-line" />
                            <span>Scroll</span>
                        </a>
                    )}
                </section>

                {explored && (
                    <div className="portfolio-body">
                        <div className="tech-marquee" aria-label="Keahlian teknis">
                            <div className="marquee-track">
                                {[0, 1].map((dup) => (
                                    <ul
                                        key={dup}
                                        className="marquee-group"
                                        aria-hidden={dup === 1}
                                    >
                                        {MARQUEE_ITEMS.map((item) => (
                                            <li key={`${dup}-${item}`}>
                                                <span
                                                    className="marquee-diamond"
                                                    aria-hidden="true"
                                                />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ))}
                            </div>
                        </div>

                        <section className="page-section about-page" id="about">
                            <div className="about-copy" data-reveal="up">
                                <span className="section-kicker">
                                    01 · Profile
                                </span>
                                <h2 className="page-title">About Me</h2>
                                <p>
                                    Lulusan Diploma III Teknik Informatika dari
                                    Politeknik Elektronika Negeri Surabaya
                                    (PENS) dengan minat dan pengalaman di bidang
                                    Web Development dan Software Development.
                                    Memiliki pengalaman sebagai Software
                                    Developer serta pengalaman mengembangkan
                                    aplikasi menggunakan Laravel, PHP,
                                    JavaScript, MySQL, Flutter dll. Terbiasa
                                    mempelajari teknologi baru, bekerja secara
                                    mandiri maupun dalam tim, serta
                                    menyelesaikan tugas pengembangan aplikasi
                                    sesuai kebutuhan.
                                </p>
                                <div className="about-actions">
                                    <a
                                        className="resume-button"
                                        href="/downloads/CV-Muhammad-Abi-Dafa-Afandi.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <IconDownload />
                                        <span>My Resume (CV)</span>
                                    </a>
                                </div>
                            </div>
                            <div
                                className="about-photo-frame spotlight-card"
                                data-reveal="curtain"
                                data-depth
                                data-tilt
                            >
                                <img
                                    className="about-photo"
                                    src={image("about")}
                                    alt="Foto gedung kampus hitam putih"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </section>

                        <section
                            className="page-section education-page"
                            id="education"
                        >
                            <div className="education-info" data-reveal="up">
                                <div className="education-portrait-frame">
                                    <img
                                        className="education-portrait"
                                        src={image("education-portrait")}
                                        alt="Dafa mengenakan jas almamater"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <div className="education-copy">
                                    <strong>Teknik Informatika</strong>
                                    <span>
                                        POLITEKNIK ELEKTRONIKA NEGERI SURABAYA
                                    </span>
                                    <div className="education-meta">
                                        <span>2023–2026</span>
                                        <AnimatedIpk value={3.47} />
                                    </div>
                                    <strong className="competency-title">
                                        Bidang Kompetensi
                                    </strong>
                                    <ul className="competency-grid">
                                        {COMPETENCIES.map((item, index) => (
                                            <li
                                                key={item}
                                                data-reveal="up"
                                                style={{
                                                    "--reveal-delay": `${index * 70}ms`,
                                                }}
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div
                                className="graduation-photos"
                                data-reveal="up"
                            >
                                <div className="graduation-header">
                                    <span className="section-kicker">
                                        02 · Academic Milestone
                                    </span>
                                    <h2 className="page-title">Education</h2>
                                </div>
                                <div
                                    className="grad-depth-wrap"
                                    data-reveal="curtain"
                                    data-depth
                                    style={{ "--reveal-delay": "90ms" }}
                                >
                                    <ZoomableImage
                                        className="grad-card grad-card-wide"
                                        src={image("graduation-wide")}
                                        alt="Momen wisuda di Politeknik Elektronika Negeri Surabaya"
                                        onZoom={setLightbox}
                                    />
                                </div>
                                <div
                                    className="grad-depth-wrap"
                                    data-reveal="curtain"
                                    data-depth
                                    style={{ "--reveal-delay": "210ms" }}
                                >
                                    <ZoomableImage
                                        className="grad-card grad-card-detail"
                                        src={image("graduation-detail")}
                                        alt="Penyerahan penghargaan saat wisuda"
                                        onZoom={setLightbox}
                                    />
                                </div>
                            </div>
                        </section>

                        <section
                            className="page-section soft-page"
                            id="soft-skills"
                        >
                            <div
                                className="soft-photos"
                                data-reveal="curtain"
                                data-depth
                            >
                                <ZoomableImage
                                    className="light-showcase-card soft-card-1"
                                    src={image("soft-skills-team")}
                                    alt="Ilustrasi kerja sama dan soft skills"
                                    onZoom={setLightbox}
                                />
                                <ZoomableImage
                                    className="light-showcase-card soft-card-2"
                                    src={image("soft-skills-person")}
                                    alt="Ilustrasi kemampuan interpersonal"
                                    onZoom={setLightbox}
                                />
                            </div>
                            <div className="soft-copy" data-reveal="up">
                                <span className="section-kicker">
                                    03 · Interpersonal
                                </span>
                                <h2 className="page-title">Soft Skill</h2>
                                <ul>
                                    {SOFT_SKILLS.map((skill, index) => (
                                        <li
                                            key={skill}
                                            className="spotlight-card"
                                            data-reveal="up"
                                            data-spotlight
                                            style={{
                                                "--reveal-delay": `${index * 65}ms`,
                                            }}
                                        >
                                            <span
                                                className="soft-bullet"
                                                aria-hidden="true"
                                            />
                                            <span>{skill}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>

                        <section
                            className="page-section hard-page"
                            id="hard-skills"
                        >
                            <div className="hard-copy" data-reveal="up">
                                <span className="section-kicker">
                                    04 · Technical Stack
                                </span>
                                <h2 className="page-title">Hard Skill</h2>
                                <div className="hard-groups">
                                    {HARD_SKILL_GROUPS.map((group, index) => (
                                        <article
                                            key={group.number}
                                            className="hard-card spotlight-card"
                                            data-reveal="up"
                                            data-spotlight
                                            style={{
                                                "--reveal-delay": `${index * 110}ms`,
                                            }}
                                        >
                                            <b>{group.number}</b>
                                            <div>
                                                <span>{group.title}</span>
                                                <ul>
                                                    {group.items.map((item) => (
                                                        <li key={item}>
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>

                            <div
                                className="hard-photos"
                                data-reveal="curtain"
                                data-depth
                            >
                                <ZoomableImage
                                    className="hard-photo-card hard-photo-laravel"
                                    src={image("hard-laravel")}
                                    alt="Laravel dan Flutter"
                                    onZoom={setLightbox}
                                />
                                <ZoomableImage
                                    className="hard-photo-card hard-photo-light"
                                    src={image("hard-api")}
                                    alt="Diagram REST API"
                                    onZoom={setLightbox}
                                />
                                <ZoomableImage
                                    className="hard-photo-card hard-photo-light"
                                    src={image("hard-github")}
                                    alt="Infografik alur kerja GitHub"
                                    onZoom={setLightbox}
                                />
                            </div>
                        </section>

                        <section
                            className="page-section favorite-page"
                            id="projects"
                        >
                            <div className="favorite-header" data-reveal="up">
                                <span className="section-kicker">
                                    05 · Featured Works
                                </span>
                                <h2 className="page-title">
                                    My Favorite Portfolio
                                </h2>
                                <p className="favorite-subtitle">
                                    Geser kartu proyek ke kiri atau kanan untuk
                                    menjelajahi karya pilihan saya.
                                </p>
                            </div>

                            <ProjectCarousel onZoom={setLightbox} />
                        </section>

                        <section
                            className="page-section contact-page"
                            id="contact"
                        >
                            <div
                                className="contact-photo-frame spotlight-card"
                                data-reveal="curtain"
                                data-depth
                                data-tilt
                            >
                                <img
                                    className="contact-photo"
                                    src={image("contact")}
                                    alt="Dafa mengenakan setelan jas"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                            <div className="contact-copy" data-reveal="up">
                                <span className="section-kicker">
                                    06 · Get in Touch
                                </span>
                                <h2 className="page-title">My Contact</h2>
                                <div className="contact-list">
                                    <div
                                        className="contact-item spotlight-card"
                                        data-spotlight
                                        data-reveal="up"
                                        style={{ "--reveal-delay": "60ms" }}
                                    >
                                        <a
                                            className="contact-main"
                                            href="tel:+6285646144358"
                                        >
                                            <span className="contact-icon">
                                                <IconPhone />
                                            </span>
                                            <span className="contact-text">
                                                +6285646144358
                                            </span>
                                        </a>
                                        <button
                                            type="button"
                                            className={`contact-copy-btn${copiedKey === "phone" ? " is-copied" : ""}`}
                                            aria-label="Salin nomor telepon"
                                            onClick={(e) =>
                                                handleCopy(
                                                    "phone",
                                                    "+6285646144358",
                                                    e,
                                                )
                                            }
                                        >
                                            {copiedKey === "phone" ? (
                                                <IconCheck />
                                            ) : (
                                                <IconCopy />
                                            )}
                                        </button>
                                        <a
                                            className="contact-arrow"
                                            href="tel:+6285646144358"
                                            aria-label="Hubungi nomor telepon"
                                        >
                                            <IconArrowRight />
                                        </a>
                                    </div>

                                    <a
                                        className="contact-item contact-item-link spotlight-card"
                                        href="https://abidafaaa.vercel.app/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-spotlight
                                        data-reveal="up"
                                        style={{ "--reveal-delay": "130ms" }}
                                    >
                                        <span className="contact-icon">
                                            <IconGlobe />
                                        </span>
                                        <span className="contact-text">
                                            https://abidafaaa.vercel.app/
                                        </span>
                                        <span
                                            className="contact-arrow"
                                            aria-hidden="true"
                                        >
                                            <IconArrowRight />
                                        </span>
                                    </a>

                                    <div
                                        className="contact-item spotlight-card"
                                        data-spotlight
                                        data-reveal="up"
                                        style={{ "--reveal-delay": "200ms" }}
                                    >
                                        <a
                                            className="contact-main"
                                            href="mailto:Dafaafandi946@gmail.com"
                                        >
                                            <span className="contact-icon">
                                                <IconMail />
                                            </span>
                                            <span className="contact-text">
                                                Dafaafandi946@gmail.com
                                            </span>
                                        </a>
                                        <button
                                            type="button"
                                            className={`contact-copy-btn${copiedKey === "email" ? " is-copied" : ""}`}
                                            aria-label="Salin email"
                                            onClick={(e) =>
                                                handleCopy(
                                                    "email",
                                                    "Dafaafandi946@gmail.com",
                                                    e,
                                                )
                                            }
                                        >
                                            {copiedKey === "email" ? (
                                                <IconCheck />
                                            ) : (
                                                <IconCopy />
                                            )}
                                        </button>
                                        <a
                                            className="contact-arrow"
                                            href="mailto:Dafaafandi946@gmail.com"
                                            aria-label="Kirim email"
                                        >
                                            <IconArrowRight />
                                        </a>
                                    </div>

                                    <p
                                        className="contact-item is-static spotlight-card"
                                        data-spotlight
                                        data-reveal="up"
                                        style={{ "--reveal-delay": "270ms" }}
                                    >
                                        <span className="contact-icon">
                                            <IconPin />
                                        </span>
                                        <span className="contact-text">
                                            Lamongan
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section
                            className="page-section thanks-page"
                            id="thanks"
                        >
                            <div className="thanks-copy" data-reveal="up">
                                <span className="section-kicker">
                                    07 · Closing
                                </span>
                                <h2 className="page-title">Thank You</h2>
                                <p className="thanks-subtitle">
                                    Muhammad Abi Dafa Afandi · Software &amp;
                                    Web Developer
                                </p>
                            </div>
                            <div
                                className="thanks-photo-frame spotlight-card beam-card"
                                data-reveal="curtain"
                                data-depth
                                data-tilt
                            >
                                <img
                                    src={image("thanks")}
                                    alt="Foto formal Muhammad Abi Dafa Afandi"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </section>
                    </div>
                )}
            </main>

            {explored && (
                <footer className="site-footer">
                    <span>© 2026 Muhammad Abi Dafa Afandi</span>
                    <span>Diploma III Teknik Informatika · PENS</span>
                </footer>
            )}

            {toast && (
                <div className="copy-toast" role="status" aria-live="polite">
                    <IconCheck />
                    <span>{toast}</span>
                </div>
            )}

            {explored && (
                <a
                    href="#top"
                    className={`back-to-top${showBackTop ? " is-visible" : ""}`}
                    aria-label="Kembali ke atas"
                    onClick={(e) => {
                        e.preventDefault();
                        smoothScrollToId("top", 860);
                    }}
                >
                    <IconArrowUp />
                </a>
            )}

            <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
        </>
    );
}

export default App;
