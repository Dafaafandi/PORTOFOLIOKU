import { useEffect, useRef, useState } from "react";
import { projects, projectCategories } from "./data/projects";
import { translations } from "./data/translations";
import VuePhotoSlider from "./components/VuePhotoSlider";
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

const COVER_PARTICLES = [
    { x: "8%", y: "18%", size: 3, delay: "0s", dur: "11s", dx: "18px", dy: "-26px", op: 0.45 },
    { x: "18%", y: "72%", size: 2, delay: "-2s", dur: "14s", dx: "-14px", dy: "-32px", op: 0.35 },
    { x: "29%", y: "34%", size: 4, delay: "-4s", dur: "13s", dx: "22px", dy: "18px", op: 0.3 },
    { x: "44%", y: "14%", size: 2, delay: "-1s", dur: "10s", dx: "-18px", dy: "24px", op: 0.48 },
    { x: "54%", y: "80%", size: 3, delay: "-5s", dur: "15s", dx: "16px", dy: "-28px", op: 0.36 },
    { x: "63%", y: "24%", size: 3, delay: "-3s", dur: "12s", dx: "-20px", dy: "20px", op: 0.42 },
    { x: "72%", y: "62%", size: 2, delay: "-6s", dur: "11s", dx: "14px", dy: "-22px", op: 0.4 },
    { x: "81%", y: "19%", size: 4, delay: "-2.5s", dur: "16s", dx: "-16px", dy: "26px", op: 0.28 },
    { x: "88%", y: "48%", size: 2, delay: "-7s", dur: "13s", dx: "-22px", dy: "-18px", op: 0.45 },
    { x: "92%", y: "84%", size: 3, delay: "-3.5s", dur: "14s", dx: "-15px", dy: "-30px", op: 0.38 },
    { x: "37%", y: "88%", size: 2, delay: "-8s", dur: "12s", dx: "20px", dy: "-20px", op: 0.34 },
    { x: "59%", y: "44%", size: 2, delay: "-4.5s", dur: "10s", dx: "12px", dy: "16px", op: 0.32 },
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

function IconWhatsApp() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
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

function IconExternal() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <path d="M15 3h6v6" />
            <path d="M10 14 21 3" />
        </svg>
    );
}

function IconInfo() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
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

function getSkillToken(label) {
    const lower = label.toLowerCase();
    if (lower.includes("laravel")) return "LV";
    if (lower.includes("javascript")) return "JS";
    if (lower.includes("flutter")) return "FL";
    if (lower.includes("mysql")) return "DB";
    if (lower.includes("rest api")) return "API";
    if (lower.includes("git")) return "GIT";
    if (lower.includes("debug")) return "DBG";
    if (lower.includes("testing")) return "QA";
    if (lower.includes("excel")) return "XLS";
    return "DEV";
}

function CoverParticles() {
    return (
        <div className="cover-particles" aria-hidden="true">
            {COVER_PARTICLES.map((p, index) => (
                <span
                    key={index}
                    className="cover-particle"
                    style={{
                        left: p.x,
                        top: p.y,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        "--p-delay": p.delay,
                        "--p-dur": p.dur,
                        "--p-dx": p.dx,
                        "--p-dy": p.dy,
                        "--p-op": p.op,
                    }}
                />
            ))}
        </div>
    );
}

function RoleRotator({ roles }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setIndex((prev) => (prev + 1) % roles.length);
        }, 3200);
        return () => window.clearInterval(timer);
    }, [roles.length]);

    const currentRole = roles[index % roles.length];

    return (
        <p className="cover-eyebrow" aria-live="polite">
            <span key={`${index}-${currentRole}`} className="role-rotator-word">
                {currentRole}
            </span>
        </p>
    );
}

function LangToggle({ lang, onChange, className = "" }) {
    return (
        <div
            className={`lang-toggle ${className}`.trim()}
            role="group"
            aria-label="Language switch"
        >
            <button
                type="button"
                className={lang === "id" ? "is-active" : ""}
                aria-pressed={lang === "id"}
                onClick={() => onChange("id")}
            >
                ID
            </button>
            <button
                type="button"
                className={lang === "en" ? "is-active" : ""}
                aria-pressed={lang === "en"}
                onClick={() => onChange("en")}
            >
                EN
            </button>
        </div>
    );
}

function AnimatedIpk({ value = 3.47, lang = "id" }) {
    const ref = useRef(null);
    const [numeric, setNumeric] = useState(value);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;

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
                setNumeric(value * eased);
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

    const formatted =
        lang === "en"
            ? numeric.toFixed(2)
            : numeric.toFixed(2).replace(".", ",");

    return (
        <span ref={ref} className="ipk-badge">
            {lang === "en" ? "GPA" : "IPK"} {formatted}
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
            onClick={() => onZoom({ images: [src], alt, index: 0 })}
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
    const images = item?.images?.length ? item.images : item?.src ? [item.src] : [];
    const total = images.length;
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        if (item) {
            setActiveIndex(item.index || 0);
        }
    }, [item]);

    useEffect(() => {
        if (!item) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") onClose();
            if (total > 1 && event.key === "ArrowLeft") {
                setActiveIndex((prev) => (prev - 1 + total) % total);
            }
            if (total > 1 && event.key === "ArrowRight") {
                setActiveIndex((prev) => (prev + 1) % total);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [item, total, onClose]);

    if (!item || !total) return null;

    const currentSrc = images[activeIndex % total];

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
                <img src={currentSrc} alt={`${item.alt}${total > 1 ? ` (${activeIndex + 1}/${total})` : ""}`} />
                <div className="lightbox-footer">
                    <p className="lightbox-caption">{item.alt}</p>
                    {total > 1 && (
                        <div className="lightbox-pager">
                            <button
                                type="button"
                                aria-label="Gambar sebelumnya"
                                onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                            >
                                <IconArrowLeft />
                            </button>
                            <span>
                                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                                {String(total).padStart(2, "0")}
                            </span>
                            <button
                                type="button"
                                aria-label="Gambar berikutnya"
                                onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                            >
                                <IconArrowRight />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function ProjectDetailModal({ project, lang, copy, onClose, onZoom }) {
    useEffect(() => {
        if (!project) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [project, onClose]);

    if (!project) return null;

    const category = project.category[lang];
    const role = project.role[lang];
    const description = project.description[lang];
    const highlights = project.highlights[lang] || [];
    const sliderImages = project.images?.length ? project.images : [project.image];

    return (
        <div
            className="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={onClose}
        >
            <div
                className="project-modal-sheet"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="project-modal-topbar">
                    <div className="spotlight-meta">
                        <span className="spotlight-num">{project.number}</span>
                        <span className="spotlight-cat">{category}</span>
                    </div>
                    <button
                        type="button"
                        className="project-modal-close"
                        onClick={onClose}
                        aria-label="Tutup detail proyek"
                    >
                        <IconClose />
                    </button>
                </div>

                <div className="project-modal-grid">
                    <div className="project-modal-media">
                        <VuePhotoSlider
                            images={sliderImages}
                            altPrefix={project.title}
                        />
                    </div>

                    <div className="project-modal-body">
                        <h3>{project.title}</h3>
                        <p className="project-modal-desc">{description}</p>

                        <div className="project-modal-facts">
                            <div>
                                <span>{copy.modalRole}</span>
                                <strong>{role}</strong>
                            </div>
                            <div>
                                <span>{copy.modalPeriod}</span>
                                <strong>{project.period}</strong>
                            </div>
                        </div>

                        <div className="project-modal-highlights">
                            <h4>{copy.modalHighlights}</h4>
                            <ul>
                                {highlights.map((point, idx) => (
                                    <li key={idx}>
                                        <IconCheck />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <ul className="tech-tags">
                            {project.stack.map((tag) => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>

                        <div className="project-modal-actions">
                            {project.liveUrl && (
                                <a
                                    className="resume-button"
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <IconExternal />
                                    <span>{copy.modalVisit}</span>
                                </a>
                            )}
                            <button
                                type="button"
                                className="modal-zoom-trigger"
                                onClick={() =>
                                    onZoom({
                                        images: sliderImages,
                                        alt: project.alt,
                                        index: 0,
                                    })
                                }
                            >
                                <IconExpand />
                                <span>{copy.zoomBtn}</span>
                            </button>
                        </div>

                        {!project.liveUrl && (
                            <span className="project-modal-status">
                                {copy.modalStatus}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function Header({
    navLinks,
    activeNavSection,
    scrolled,
    lang,
    onLangChange,
    onNavigate,
}) {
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
        onNavigate(id, { useMiniCurtain: true });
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
                {navLinks.map(([id, label], index) => (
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

            <div className="header-right">
                <LangToggle lang={lang} onChange={onLangChange} />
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
            </div>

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

function SectionRail({ sections, activeSlide, onNavigate }) {
    return (
        <aside className="section-rail" aria-label="Indikator bagian halaman">
            {sections.map(([id, label]) => (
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

function ProjectCarousel({ lang, copy, onZoom, onSelectProject }) {
    const [activeCategory, setActiveCategory] = useState("all");
    const filteredProjects =
        activeCategory === "all"
            ? projects
            : projects.filter((p) => p.filterTags.includes(activeCategory));
    const total = filteredProjects.length;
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

    const handleCategorySelect = (categoryId) => {
        setActiveCategory(categoryId);
        const nextList =
            categoryId === "all"
                ? projects
                : projects.filter((p) => p.filterTags.includes(categoryId));
        setActiveIndex(
            categoryId === "all" ? Math.min(2, nextList.length - 1) : 0,
        );
    };

    const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
    const goTo = (index) => {
        if (total <= 0) return;
        setActiveIndex(((index % total) + total) % total);
    };

    const step = (delta) => goTo(safeIndex + delta);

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

        if (wasHorizontal && total > 1) {
            if (dx < -44) step(1);
            else if (dx > 44) step(-1);
        }
    };

    const onStageKeyDown = (event) => {
        if (total <= 1) return;
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
        }
    };

    const activeProject = filteredProjects[safeIndex];

    return (
        <div
            className="carousel-shell"
            data-reveal="up"
            onKeyDown={onStageKeyDown}
        >
            <div
                className="carousel-filters"
                role="tablist"
                aria-label="Filter proyek"
            >
                {projectCategories.map((cat) => (
                    <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={activeCategory === cat.id}
                        className={`filter-pill${activeCategory === cat.id ? " is-active" : ""}`}
                        onClick={() => handleCategorySelect(cat.id)}
                    >
                        {cat.label[lang]}
                    </button>
                ))}
            </div>

            {total === 0 ? (
                <p className="carousel-empty">{copy.emptyFilter}</p>
            ) : (
                <>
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
                        {filteredProjects.map((project, index) => {
                            let diff =
                                (((index - safeIndex) % total) + total) % total;
                            if (total > 2 && diff > total / 2) diff -= total;
                            if (total === 2 && index !== safeIndex) diff = index > safeIndex ? 1 : -1;

                            const offset = diff + dragRatio;
                            const abs = Math.abs(offset);
                            const xPercent = isMobile
                                ? offset * 82
                                : offset * 92;
                            const zDepth = isMobile ? -abs * 95 : -abs * 145;
                            const rotY = isMobile ? -offset * 17 : -offset * 21;
                            const scale = Math.max(0.72, 1 - abs * 0.11);
                            const opacity =
                                abs > 2.35
                                    ? 0
                                    : Math.max(0.28, 1 - abs * 0.24);
                            const zIndex = 20 - Math.round(abs * 4);
                            const isCenter = diff === 0;
                            const projectCat = project.category[lang];
                            const projectImages = project.images?.length
                                ? project.images
                                : [project.image];

                            return (
                                <article
                                    key={project.id}
                                    className={`carousel-card${isCenter ? " is-center" : ""}${project.isLightCard ? " is-light-surface" : ""}`}
                                    style={{
                                        zIndex,
                                        opacity,
                                        pointerEvents:
                                            abs > 2.35 ? "none" : "auto",
                                        transform: `translate3d(-50%, -50%, 0) perspective(1400px) translateX(${xPercent}%) translateZ(${zDepth}px) rotateY(${rotY}deg) scale(${scale})`,
                                    }}
                                    onClick={() => {
                                        if (Math.abs(pointerRef.current.dx) > 8)
                                            return;
                                        if (!isCenter) {
                                            goTo(index);
                                        } else {
                                            onSelectProject(project);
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
                                            {projectCat}
                                        </span>
                                        <h3>{project.title}</h3>
                                    </div>

                                    {isCenter && (
                                        <button
                                            type="button"
                                            className="zoom-badge zoom-badge-btn"
                                            aria-label={`${copy.zoomBtn}: ${project.title}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onZoom({
                                                    images: projectImages,
                                                    alt: project.alt,
                                                    index: 0,
                                                });
                                            }}
                                        >
                                            <IconExpand />
                                        </button>
                                    )}
                                </article>
                            );
                        })}
                    </div>

                    {total > 1 && (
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
                                {filteredProjects.map((project, index) => (
                                    <button
                                        key={project.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={safeIndex === index}
                                        aria-label={`Tampilkan ${project.title}`}
                                        className={`carousel-dot${safeIndex === index ? " is-active" : ""}`}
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
                    )}

                    <div
                        key={activeProject.id}
                        className="carousel-spotlight-info"
                    >
                        <div className="spotlight-meta">
                            <span className="spotlight-num">
                                {String(safeIndex + 1).padStart(2, "0")} /{" "}
                                {String(total).padStart(2, "0")}
                            </span>
                            <span className="spotlight-cat">
                                {activeProject.category[lang]}
                            </span>
                        </div>
                        <h3>{activeProject.title}</h3>
                        <p>{activeProject.description[lang]}</p>
                        <div className="spotlight-footer">
                            <ul className="tech-tags">
                                {activeProject.stack.map((tag) => (
                                    <li key={tag}>{tag}</li>
                                ))}
                            </ul>
                            <div className="spotlight-actions">
                                <button
                                    type="button"
                                    className="preview-btn preview-btn-primary"
                                    onClick={() => onSelectProject(activeProject)}
                                >
                                    <IconInfo />
                                    <span>{copy.detailBtn}</span>
                                </button>
                                <button
                                    type="button"
                                    className="preview-btn"
                                    onClick={() =>
                                        onZoom({
                                            images: activeProject.images?.length
                                                ? activeProject.images
                                                : [activeProject.image],
                                            alt: activeProject.alt,
                                            index: 0,
                                        })
                                    }
                                >
                                    <IconExpand />
                                    <span>{copy.zoomBtn}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}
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

function attachInteractiveSpotlights() {
    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!canHover) return () => {};

    const targets = Array.from(
        document.querySelectorAll(
            "[data-spotlight], [data-tilt], [data-magnetic]",
        ),
    );

    const handlers = targets.map((el) => {
        const hasTilt = el.hasAttribute("data-tilt");
        const hasMagnetic = el.hasAttribute("data-magnetic");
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

            if (hasMagnetic && rect.width > 0 && rect.height > 0) {
                const mx = ((x / rect.width - 0.5) * 12).toFixed(1);
                const my = ((y / rect.height - 0.5) * 10).toFixed(1);
                el.style.setProperty("--mag-x", `${mx}px`);
                el.style.setProperty("--mag-y", `${my}px`);
            }
        };

        const onLeave = () => {
            el.style.setProperty("--spot-opacity", "0");
            if (hasTilt) {
                el.style.setProperty("--rx", "0deg");
                el.style.setProperty("--ry", "0deg");
            }
            if (hasMagnetic) {
                el.style.setProperty("--mag-x", "0px");
                el.style.setProperty("--mag-y", "0px");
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

function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function App() {
    const [lang, setLang] = useState("id");
    const [explored, setExplored] = useState(false);
    const [transitionPhase, setTransitionPhase] = useState("idle");
    const [activeNavSection, setActiveNavSection] = useState("top");
    const [activeSlide, setActiveSlide] = useState("top");
    const [scrolled, setScrolled] = useState(false);
    const [showBackTop, setShowBackTop] = useState(false);
    const [lightbox, setLightbox] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [toast, setToast] = useState(null);
    const [copiedKey, setCopiedKey] = useState("");
    const copyTimerRef = useRef(0);
    const toastTimerRef = useRef(0);
    const scrollAnimRef = useRef(0);
    const unlockTimerRef = useRef(0);
    const revealTimerRef = useRef(0);
    const focusTimerRef = useRef(0);

    const t = translations[lang];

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

    const smoothScrollToId = (id, baseDuration = 820) => {
        if (scrollAnimRef.current) {
            window.cancelAnimationFrame(scrollAnimRef.current);
            scrollAnimRef.current = 0;
        }

        const startY = window.scrollY;
        const targetTop = getTargetScrollTop(id);
        const distance = Math.abs(targetTop - startY);

        if (distance < 4) {
            window.scrollTo({ top: targetTop, behavior: "instant" });
            revealSectionById(id, true);
            return;
        }

        const duration = Math.min(1150, Math.max(baseDuration, distance * 0.24));
        const startTime = performance.now();
        const step = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = easeInOutCubic(progress);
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

    const handleExploreUnlock = (targetId = "about", options = {}) => {
        if (transitionPhase !== "idle") return;

        if (!explored) {
            setTransitionPhase("entering");

            if (unlockTimerRef.current) {
                window.clearTimeout(unlockTimerRef.current);
            }
            if (revealTimerRef.current) {
                window.clearTimeout(revealTimerRef.current);
            }

            unlockTimerRef.current = window.setTimeout(() => {
                setTransitionPhase("settled");
                setExplored(true);

                window.requestAnimationFrame(() => {
                    window.requestAnimationFrame(() => {
                        const top = getTargetScrollTop(targetId);
                        window.scrollTo({ top, behavior: "instant" });
                        revealSectionById(targetId, true);
                        window.dispatchEvent(new Event("scroll"));
                    });
                });

                revealTimerRef.current = window.setTimeout(() => {
                    setTransitionPhase("revealing");

                    unlockTimerRef.current = window.setTimeout(() => {
                        setTransitionPhase("idle");
                    }, 720);
                }, 160);
            }, 470);
            return;
        }

        const targetTop = getTargetScrollTop(targetId);
        const distance = Math.abs(targetTop - window.scrollY);
        if (options.useMiniCurtain && distance > 180) {
            if (scrollAnimRef.current) {
                window.cancelAnimationFrame(scrollAnimRef.current);
                scrollAnimRef.current = 0;
            }
            if (unlockTimerRef.current) {
                window.clearTimeout(unlockTimerRef.current);
            }
            if (revealTimerRef.current) {
                window.clearTimeout(revealTimerRef.current);
            }

            setTransitionPhase("quick-enter");
            unlockTimerRef.current = window.setTimeout(() => {
                setTransitionPhase("settled");
                window.scrollTo({ top: targetTop, behavior: "instant" });
                revealSectionById(targetId, true);
                window.dispatchEvent(new Event("scroll"));

                revealTimerRef.current = window.setTimeout(() => {
                    setTransitionPhase("quick-reveal");
                    unlockTimerRef.current = window.setTimeout(() => {
                        setTransitionPhase("idle");
                    }, 440);
                }, 70);
            }, 220);
            return;
        }

        smoothScrollToId(targetId, 760);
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
        showToast(t.contact.copySuccess);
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
        document.documentElement.lang = lang;
        revealVisibleNodes();
    }, [lang, explored]);

    useEffect(() => {
        const root = document.documentElement;
        root.classList.add("reveal-ready");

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
        const timelineEl = document.querySelector(".timeline");
        const navIds = translations.id.nav.map(([id]) => id);
        const slideIds = translations.id.rail.map(([id]) => id);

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

            if (timelineEl) {
                const rect = timelineEl.getBoundingClientRect();
                const startY = vh * 0.78;
                const filled =
                    rect.height > 0
                        ? Math.max(
                              0,
                              Math.min(1, (startY - rect.top) / rect.height),
                          )
                        : 0;
                timelineEl.style.setProperty(
                    "--timeline-progress",
                    filled.toFixed(3),
                );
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

        const cleanupSpotlight = attachInteractiveSpotlights();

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
                    navLinks={t.nav}
                    activeNavSection={activeNavSection}
                    scrolled={scrolled}
                    lang={lang}
                    onLangChange={setLang}
                    onNavigate={handleExploreUnlock}
                />
            )}

            <TransitionCurtain phase={transitionPhase} />

            {explored && (
                <SectionRail
                    sections={t.rail}
                    activeSlide={activeSlide}
                    onNavigate={handleExploreUnlock}
                />
            )}

            <main className={explored ? "is-explored" : "is-locked"}>
                <section
                    className={`page-section cover-page${transitionPhase === "entering" ? " is-departing" : ""}${explored ? " is-unlocked" : " is-gated"}`}
                    id="top"
                >
                    <CoverParticles />

                    {!explored && (
                        <div className="cover-lang-float">
                            <LangToggle lang={lang} onChange={setLang} />
                        </div>
                    )}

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
                                {t.cover.available}
                            </span>
                            <RoleRotator roles={t.cover.roles} />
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
                            <span>{t.cover.presentedBy}</span>
                            <strong>Dafa</strong>
                        </div>
                        <div className="cover-actions">
                            <button
                                type="button"
                                data-magnetic
                                className={`explore-button${transitionPhase === "entering" ? " is-launching" : ""}`}
                                onClick={() => handleExploreUnlock("about")}
                            >
                                <span>
                                    {explored
                                        ? t.cover.exploreAgain
                                        : t.cover.exploreNow}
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
                            <span>{t.cover.scroll}</span>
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
                                    {t.about.kicker}
                                </span>
                                <h2 className="page-title">{t.about.title}</h2>
                                <p>{t.about.bio}</p>
                                <div className="about-actions">
                                    <a
                                        className="resume-button"
                                        data-magnetic
                                        href="/downloads/CV-Muhammad-Abi-Dafa-Afandi.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <IconDownload />
                                        <span>{t.about.resume}</span>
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
                                    <strong>{t.education.major}</strong>
                                    <span>{t.education.campus}</span>
                                    <div className="education-meta">
                                        <span>2023–2026</span>
                                        <AnimatedIpk value={3.47} lang={lang} />
                                    </div>
                                    <strong className="competency-title">
                                        {t.education.competencyTitle}
                                    </strong>
                                    <ul className="competency-grid">
                                        {t.education.competencies.map(
                                            (item, index) => (
                                                <li
                                                    key={index}
                                                    data-reveal="up"
                                                    style={{
                                                        "--reveal-delay": `${index * 70}ms`,
                                                    }}
                                                >
                                                    {item}
                                                </li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                            </div>

                            <div
                                className="graduation-photos"
                                data-reveal="up"
                            >
                                <div className="graduation-header">
                                    <span className="section-kicker">
                                        {t.education.kicker}
                                    </span>
                                    <h2 className="page-title">
                                        {t.education.title}
                                    </h2>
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
                            className="page-section experience-page"
                            id="experience"
                        >
                            <div className="experience-header" data-reveal="up">
                                <span className="section-kicker">
                                    {t.experience.kicker}
                                </span>
                                <h2 className="page-title">
                                    {t.experience.title}
                                </h2>
                                <p className="experience-subtitle">
                                    {t.experience.subtitle}
                                </p>
                            </div>

                            <div className="timeline">
                                <span className="timeline-spine" aria-hidden="true">
                                    <span className="timeline-spine-fill" />
                                </span>

                                {t.experience.items.map((item, index) => (
                                    <article
                                        key={index}
                                        className="timeline-item"
                                        data-reveal="up"
                                        style={{
                                            "--reveal-delay": `${index * 90}ms`,
                                        }}
                                    >
                                        <span
                                            className="timeline-node"
                                            aria-hidden="true"
                                        />
                                        <div
                                            className="timeline-card spotlight-card"
                                            data-spotlight
                                        >
                                            <div className="timeline-meta">
                                                <span className="timeline-period">
                                                    {item.period}
                                                </span>
                                                <span className="timeline-badge">
                                                    {item.badge}
                                                </span>
                                            </div>
                                            <h3>{item.role}</h3>
                                            <p className="timeline-org">
                                                {item.org}
                                            </p>
                                            <p className="timeline-summary">
                                                {item.summary}
                                            </p>
                                        </div>
                                    </article>
                                ))}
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
                                    {t.soft.kicker}
                                </span>
                                <h2 className="page-title">{t.soft.title}</h2>
                                <ul>
                                    {t.soft.items.map((skill, index) => (
                                        <li
                                            key={index}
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
                                    {t.hard.kicker}
                                </span>
                                <h2 className="page-title">{t.hard.title}</h2>
                                <div className="hard-groups">
                                    {t.hard.groups.map((group, index) => (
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
                                                <ul className="hard-skill-list">
                                                    {group.items.map(
                                                        (item, idx) => (
                                                            <li
                                                                key={idx}
                                                                className="hard-skill-item"
                                                            >
                                                                <div className="skill-item-head">
                                                                    <span
                                                                        className="skill-badge"
                                                                        aria-hidden="true"
                                                                    >
                                                                        {getSkillToken(
                                                                            item.label,
                                                                        )}
                                                                    </span>
                                                                    <span className="skill-label">
                                                                        {
                                                                            item.label
                                                                        }
                                                                    </span>
                                                                    <small className="skill-pct">
                                                                        {
                                                                            item.level
                                                                        }
                                                                        %
                                                                    </small>
                                                                </div>
                                                                <span
                                                                    className="skill-bar"
                                                                    aria-hidden="true"
                                                                >
                                                                    <span
                                                                        className="skill-bar-fill"
                                                                        style={{
                                                                            "--skill-ratio": (
                                                                                item.level /
                                                                                100
                                                                            ).toFixed(
                                                                                2,
                                                                            ),
                                                                        }}
                                                                    />
                                                                </span>
                                                            </li>
                                                        ),
                                                    )}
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
                                    {t.projects.kicker}
                                </span>
                                <h2 className="page-title">
                                    {t.projects.title}
                                </h2>
                                <p className="favorite-subtitle">
                                    {t.projects.subtitle}
                                </p>
                            </div>

                            <ProjectCarousel
                                lang={lang}
                                copy={t.projects}
                                onZoom={setLightbox}
                                onSelectProject={setSelectedProject}
                            />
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
                                    {t.contact.kicker}
                                </span>
                                <h2 className="page-title">
                                    {t.contact.title}
                                </h2>
                                <div className="contact-list">
                                    <a
                                        className="contact-item contact-item-link contact-whatsapp spotlight-card"
                                        href="https://wa.me/6285646144358"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-spotlight
                                        data-reveal="up"
                                        style={{ "--reveal-delay": "40ms" }}
                                    >
                                        <span className="contact-icon">
                                            <IconWhatsApp />
                                        </span>
                                        <span className="contact-text">
                                            {t.contact.whatsappLabel}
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
                                        style={{ "--reveal-delay": "90ms" }}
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
                                        style={{ "--reveal-delay": "150ms" }}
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
                                        style={{ "--reveal-delay": "210ms" }}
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
                                            {t.contact.location}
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
                                    {t.thanks.kicker}
                                </span>
                                <h2 className="page-title">{t.thanks.title}</h2>
                                <p className="thanks-subtitle">
                                    {t.thanks.subtitle}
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
                    <span>{t.footer.rights}</span>
                    <span>{t.footer.campus}</span>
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

            <ProjectDetailModal
                project={selectedProject}
                lang={lang}
                copy={t.projects}
                onClose={() => setSelectedProject(null)}
                onZoom={setLightbox}
            />

            <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
        </>
    );
}

export default App;
