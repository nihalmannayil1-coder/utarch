"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroSlider from "@/components/HeroSlider";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const container = useRef(null);
    const preloaderRef = useRef(null);

    const { scrollYProgress } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        if (sessionStorage.getItem('preloaderPlayed')) {
            setIsInitialLoad(false);
        } else {
            sessionStorage.setItem('preloaderPlayed', 'true');
        }

        // Initialize scroll position instantly
        if (window.scrollY > 50) {
            setIsScrolled(true);
        }

        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', checkMobile);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    const projects = [
        {
            id: 'exteriora',
            title: 'Exteriora',
            concept: 'A brutalist reinterpretation of modern living spaces. Raw concrete meets warm timber.',
            meta: 'Residential • 2026',
            img: '/images/exteriora_lexus.jpg'
        },
        {
            id: 'atrium',
            title: 'Atrium',
            concept: 'Ephemeral structures designed to capture and scatter natural light.',
            meta: 'Cultural • 2025',
            img: '/images/atrium.jpg'
        },
        {
            id: 'culina',
            title: 'Culina',
            concept: 'A seamless blend of minimalist geometry and the surrounding natural landscape.',
            meta: 'Residential • 2025',
            img: '/images/culina.png'
        },
        {
            id: 'cubiculum',
            title: 'Cubiculum',
            concept: 'Sculpting space out of density. A breathing core within the metropolitan grid.',
            meta: 'Commercial • 2024',
            img: '/images/cubiculum.jpg'
        }
    ];

    const services = [
        {
            title: "Architecture + Interior + Landscape",
            desc: "A one-stop solution for designing your dream home, offering professional and efficient development that expertly addresses all your space planning and design needs.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Isometric Ground Grid */}
                    <path d="M20 70 L80 40 L140 70 L80 100 Z" strokeDasharray="3, 3" />
                    {/* Landscaping contours */}
                    <path d="M35 77 C 45 85, 75 90, 80 85 C 85 80, 115 85, 125 77" strokeDasharray="2, 2" />
                    {/* Architectural Volume (House outline) */}
                    <path d="M55 58 L80 45 L105 58 L105 78 L80 90 L55 78 Z" />
                    <path d="M80 45 L80 90" />
                    <path d="M55 58 L80 70 L105 58" />
                    {/* Trees / Foliage representation */}
                    <circle cx="35" cy="65" r="8" strokeDasharray="1, 1" />
                    <line x1="35" y1="73" x2="35" y2="82" />
                    <circle cx="125" cy="65" r="10" strokeDasharray="1, 1" />
                    <line x1="125" y1="75" x2="125" y2="84" />
                </svg>
            )
        },
        {
            title: "Architecture + Interior",
            desc: "We take on existing built projects and offer comprehensive services, including exterior modifications and full interior design, from concept to completion.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Building isometric box */}
                    <path d="M40 40 L80 20 L120 40 L120 85 L80 105 L40 85 Z" />
                    <path d="M80 20 L80 105" />
                    <path d="M40 40 L80 60 L120 40" />
                    {/* Interior cutout/sections */}
                    <line x1="60" y1="50" x2="60" y2="72" strokeDasharray="2, 2" />
                    <line x1="100" y1="50" x2="100" y2="72" strokeDasharray="2, 2" />
                    <path d="M60 72 L80 82 L100 72" strokeDasharray="2, 2" />
                    {/* Door and window elements */}
                    <rect x="52" y="65" width="8" height="12" strokeWidth="1" transform="skewY(14)" />
                    <rect x="92" y="55" width="10" height="8" strokeWidth="1" transform="skewY(-14)" />
                </svg>
            )
        },
        {
            title: "Interior + Landscape + Facade",
            desc: "We design your interiors, enhancing both the indoor and outdoor landscapes, and transform the architectural facade to build your dream home.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Facade plane (front surface) */}
                    <path d="M30 80 L75 35 L120 50 L120 95 L75 80 L30 80 Z" strokeDasharray="3, 3" />
                    {/* Main Architectural Wall with opening */}
                    <path d="M50 75 L85 45 L110 55 L110 85 L85 75 L50 75 Z" />
                    {/* Big window opening */}
                    <path d="M65 67 L85 50 L95 54 L95 72 L85 68 L65 67 Z" />
                    {/* Landscape plants outline */}
                    <path d="M25 80 Q32 75 40 80 Q48 77 55 80" />
                    <circle cx="28" cy="74" r="5" strokeDasharray="1.5, 1.5" />
                    <circle cx="38" cy="72" r="6" strokeDasharray="1.5, 1.5" />
                </svg>
            )
        },
        {
            title: "Interior Design",
            desc: "We offer a complete package of interior design from mood boards to detail drawings at various stages and monitor the execution of the site for successful completion of the project in a framed timeline.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Isometric room wall outline */}
                    <path d="M30 40 L80 15 L130 40 L130 90 L80 65 L30 90 Z" />
                    <path d="M80 15 L80 65" />
                    <path d="M30 90 L80 65 M80 65 L130 90" strokeWidth="0.8" />
                    {/* Furniture representations (Bed/Table) */}
                    <path d="M45 70 L65 60 L80 67 L60 77 Z" /> {/* bed frame */}
                    <path d="M45 70 L45 76 M60 77 L60 83 M80 67 L80 73 M65 60 L65 66" />
                    <path d="M95 62 L115 52 L120 54 L100 64 Z" /> {/* study table */}
                    <path d="M95 62 L95 70 M115 52 L115 60 M120 54 L120 62 M100 64 L100 72" />
                </svg>
            )
        },
        {
            title: "Renovation and Retrofitting of Buildings",
            desc: "If you're looking to renovate your existing property with minimal structural changes, our expertise enables us to provide design solutions tailored to the current structure and conditions.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Solid existing structure */}
                    <path d="M35 80 L70 60 L70 95 L35 115 Z" />
                    <path d="M70 60 L105 80 L105 115 L70 95 Z" />
                    <path d="M35 80 L70 60 L105 80 L70 100 Z" fill="rgba(144,26,23,0.05)" />
                    {/* Dotted retrofitting additions */}
                    <path d="M45 50 L80 30 L115 50 L80 70 Z" strokeDasharray="3, 3" />
                    <path d="M45 50 L45 80 M115 50 L115 80 M80 30 L80 60" strokeDasharray="3, 3" />
                    {/* Arrows showing replacement/reinforcement */}
                    <path d="M80 40 L80 55 M80 55 L77 51 M80 55 L83 51" strokeWidth="1.5" />
                </svg>
            )
        },
        {
            title: "Project Management",
            desc: "We connect you with the best Project Management Consultants (PMC) in the industry, ensuring timely project completion while minimizing delays and avoiding cost overruns.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Grid lines */}
                    <path d="M20 90 L80 60 L140 90" strokeDasharray="2, 2" />
                    {/* Construction pillars / scaffold outline */}
                    <line x1="40" y1="80" x2="40" y2="40" />
                    <line x1="80" y1="60" x2="80" y2="25" />
                    <line x1="120" y1="80" x2="120" y2="40" />
                    <path d="M40 40 L80 25 L120 40" />
                    {/* Gantt chart representation in 3D */}
                    <rect x="50" y="48" width="20" height="4" fill="currentColor" opacity="0.4" transform="rotate(-15 50 48)" />
                    <rect x="75" y="44" width="30" height="4" fill="currentColor" opacity="0.7" transform="rotate(-15 75 44)" />
                    {/* Height ruler metrics */}
                    <line x1="130" y1="40" x2="130" y2="90" strokeDasharray="1, 3" />
                    <path d="M128 40 L132 40 M128 52 L132 52 M128 64 L132 64 M128 76 L132 76 M128 88 L132 88" />
                </svg>
            )
        },
        {
            title: "Show Flats for Developers",
            desc: "We offer an end-to-end, fully integrated design solution that showcases high-end finishes and premium designs to present your flats to clients.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Isometric room floor map */}
                    <path d="M30 65 L80 40 L130 65 L80 90 Z" />
                    {/* Glass partition grids */}
                    <path d="M80 40 L80 90" strokeDasharray="2, 2" />
                    <path d="M55 52.5 L105 77.5" strokeDasharray="2, 2" />
                    {/* Luxury details: Lounge chair */}
                    <path d="M60 62 L66 59 L72 62 L66 65 Z" />
                    <path d="M60 62 L60 66 M72 62 L72 66" />
                    {/* Dining table layout */}
                    <path d="M92 68 L104 62 L112 66 L100 72 Z" />
                    <path d="M92 68 L92 74 M104 62 L104 68 M112 66 L112 72 M100 72 L100 78" />
                </svg>
            )
        },
        {
            title: "Mechanical + Electrical + Plumbing (MEP)",
            desc: "We work with trusted and experienced professionals who deliver the best solutions for your project.",
            icon: (
                <svg viewBox="0 0 160 120" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-500">
                    {/* Conduit pipeline isometric sweep */}
                    <path d="M30 45 Q 60 40, 80 60 T 130 55" strokeWidth="2.5" />
                    {/* Circuit blueprint lines */}
                    <path d="M40 75 L60 65 L90 80 L120 65" strokeDasharray="2, 2" />
                    {/* Node points (connectors) */}
                    <circle cx="60" cy="65" r="3.5" fill="currentColor" />
                    <circle cx="90" cy="80" r="3.5" fill="currentColor" />
                    {/* Technical symbols */}
                    <circle cx="80" cy="60" r="8" strokeDasharray="1.5, 1.5" />
                    <path d="M80 52 L80 68 M72 60 L88 60" />
                </svg>
            )
        }
    ];

    useGSAP(() => {
        const tl = gsap.timeline();
        
        // Preloader Animation
        if (!sessionStorage.getItem('preloaderPlayedGsap')) {
            tl.to('.progress-bar', { width: '100%', duration: 1.5, ease: 'power3.inOut' })
              .to('.preloader-text', { opacity: 1, duration: 0.5, ease: 'power2.out' }, "-=0.5")
              .to('.preloader', { yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.5 });
            sessionStorage.setItem('preloaderPlayedGsap', 'true');
        } else {
            gsap.set('.preloader', { display: 'none' });
        }

        // New Gallery Animation
        gsap.from('.project-card', {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.portfolio-container',
                start: 'top 70%',
            }
        });

        // Services Section Animation
        gsap.from('.service-card', {
            y: 80,
            opacity: 0,
            duration: 1.2,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.services-grid-trigger',
                start: 'top 85%',
            }
        });

        // Video Scale Animation - Responsive
        let mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
            gsap.to('.video-wrapper', {
                width: '60vw',
                height: '80vh',
                borderRadius: '24px',
                ease: 'none',
                scrollTrigger: {
                    trigger: '.video-section',
                    start: 'top top',
                    end: '+=150%',
                    scrub: true,
                    pin: true
                }
            });
        });
        mm.add("(max-width: 767px)", () => {
            gsap.fromTo('.video-wrapper', 
                { scale: 0.85, borderRadius: '16px' },
                {
                    scale: 1,
                    borderRadius: '0px',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.video-section',
                        start: 'top bottom',
                        end: 'bottom bottom',
                        scrub: true,
                    }
                }
            );
        });

        // Footer Animation
        gsap.from('.footer-title', {
            y: 50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.footer',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        // Ensure all ScrollTrigger coordinates are recalculated after React hydration/rendering
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 200);
    }, { scope: container });

    return (
        <div ref={container}>
            {/* Preloader */}
            <div className="preloader" ref={preloaderRef}>
                <div className="preloader-text">URBANTROP</div>
                <div className="progress-bar-container">
                    <div className="progress-bar"></div>
                </div>
            </div>

            {/* Background Noise */}
            <div className="noise-overlay"></div>

            {/* Floating Navigation */}
            <motion.nav 
                className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}
                initial={{ x: "-150vw", opacity: 0 }}
                animate={{ 
                    x: "-50%", 
                    opacity: 1,
                    y: 0,
                    width: isMobile ? "92%" : "90%"
                }}
                transition={{ 
                    x: { type: "spring", stiffness: 60, damping: 20, delay: isInitialLoad ? 2.2 : 0 },
                    opacity: { delay: isInitialLoad ? 2.2 : 0 },
                    y: { type: "spring", stiffness: 60, damping: 20 },
                    width: { type: "spring", stiffness: 60, damping: 20 }
                }}
            >
                <Link href="/#hero" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="logo">
                        <span className="logo-brand">urbantrop</span>
                        <span className="logo-sub">architecture.</span>
                    </div>
                </Link>
                <div className="nav-links">
                    <Link href="/#hero" className="nav-link">Home</Link>
                    <Link href="/#about" className="nav-link">About</Link>
                    <Link href="/#projects" className="nav-link">Projects</Link>
                    <Link href="/#services" className="nav-link">Services</Link>
                    <Link href="/contact" className="nav-link">Contacts</Link>
                </div>
            </motion.nav>

            <main>
                {/* Hero Section */}
                <section id="hero" className="hero" style={{ height: '87vh', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
                    <HeroSlider />
                </section>

                {/* Portfolio Sections */}
                <div id="projects" className="portfolio-container px-4 md:px-[5vw] py-20 md:py-[15vh] min-h-screen flex items-center">
                    <div className="flex flex-col md:flex-row w-full gap-24 md:gap-[3vw] h-auto md:h-[70vh]">
                        {projects.map((project, index) => {
                            let alignClass = 'md:self-center';
                            if (index === 0) alignClass = 'md:self-end';
                            else if (index === 1) alignClass = 'md:self-center';
                            else if (index === 2) alignClass = 'md:self-start';
                            else if (index === 3) alignClass = 'md:self-end'; // Wave pattern
                            return (
                            <Link href={`/projects/${project.id}`} key={project.id} className={`project-card flex-1 h-[40vh] md:h-[75%] w-full md:w-auto relative overflow-hidden block no-underline cursor-none rounded-xl md:rounded-none ${alignClass}`}
                            onMouseMove={(e) => {
                                const btn = e.currentTarget.querySelector('.view-btn');
                                if (!btn) return;
                                const rect = e.currentTarget.getBoundingClientRect();
                                const x = e.clientX - rect.left;
                                const y = e.clientY - rect.top;
                                btn.style.left = `${x}px`;
                                btn.style.top = `${y}px`;
                            }}>
                                <img src={project.img} alt={project.title} style={{ 
                                    width: '100%', 
                                    height: '100%', 
                                    objectFit: 'cover',
                                    filter: 'brightness(0.9)',
                                    transition: 'filter 0.5s ease, transform 0.5s ease'
                                }} 
                                onMouseEnter={(e) => { e.currentTarget.style.filter = 'brightness(1.05)'; e.currentTarget.style.transform = 'scale(1.05)'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.filter = 'brightness(0.9)'; e.currentTarget.style.transform = 'scale(1)'; }}
                                />
                                
                                {/* Gradient Overlay for Theme & Legibility */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.6))',
                                    pointerEvents: 'none',
                                    zIndex: 5
                                }} />
                                
                                <h2 style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    color: '#FFFFFF',
                                    fontSize: 'clamp(1.5rem, 2.5vw, 3.5rem)',
                                    fontWeight: 300,
                                    margin: 0,
                                    whiteSpace: 'nowrap',
                                    zIndex: 10,
                                    pointerEvents: 'none',
                                    textShadow: '0 4px 20px rgba(0,0,0,0.3)'
                                }}>
                                    {project.title.replace('Project ', '')}
                                </h2>

                                {/* VIEW Button Overlay */}
                                <div className="view-btn hidden md:block">VIEW</div>
                            </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Services Section */}
                <section id="services" className="services-grid-trigger px-4 md:px-[5vw] py-20 md:py-[15vh] min-h-screen flex flex-col items-center relative bg-transparent">
                    {/* Header */}
                    <div className="w-full flex flex-col items-start mb-16 md:mb-24">
                        <span className="text-[0.85rem] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-bold mb-4">Core Competencies</span>
                        <h2 className="text-[clamp(2.5rem,4vw,5rem)] font-light leading-[1.05] mb-6 text-[var(--text-primary)]">
                            Our Services.
                        </h2>
                        <p className="text-[1.05rem] font-light leading-[1.8] text-[var(--text-secondary)] max-w-[600px]">
                            We offer a bespoke, end-to-end suite of spatial and structural design services, meticulously planning, designing, and managing every detail from raw concept to finished execution.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 max-w-[1400px]">
                        {services.map((service, index) => (
                            <div 
                                key={index} 
                                className="service-card group flex flex-col justify-between p-10 md:p-12 rounded-[24px] border border-[rgba(144,26,23,0.15)] bg-[#1C0504] hover:bg-[#250908] hover:shadow-[0_20px_50px_rgba(28,5,4,0.3)] hover:-translate-y-2 transition-all duration-500 cursor-default min-h-[520px]"
                            >
                                <div className="flex flex-col items-center">
                                    <span className="text-[1.1rem] font-semibold tracking-[0.25em] text-[#B35C5A] mb-4 block text-center uppercase">
                                        {(index + 1).toString().padStart(2, '0')}
                                    </span>
                                    <h3 className="text-[1.5rem] md:text-[1.8rem] font-medium text-white mb-6 text-center tracking-normal leading-[1.3] uppercase">
                                        {service.title}
                                    </h3>
                                    <p className="text-[1.05rem] md:text-[1.12rem] font-light leading-relaxed text-[#F3D2D1] opacity-90 text-center max-w-[500px]">
                                        {service.desc}
                                    </p>
                                </div>
                                <div className="w-full bg-white rounded-xl p-6 flex items-center justify-center mt-10 shadow-sm h-[200px] text-[#901A17] hover:scale-[1.02] transition-transform duration-500">
                                    {service.icon}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="about" className="video-section h-auto md:h-screen w-full bg-transparent flex flex-col md:flex-row items-center justify-between overflow-hidden relative py-20 md:py-0 px-4 md:px-[5vw]">
                    
                    {/* Left Text */}
                    <div className="w-full md:w-[32%] flex flex-col justify-center items-start z-10 text-left">
                        <h2 className="text-[clamp(1.5rem,2.2vw,3rem)] font-normal leading-[1.2] m-0 text-[var(--text-primary)]">
                            A place where precision<br className="hidden md:block"/>and creativity connect.
                        </h2>
                    </div>

                    {/* Right Video Container */}
                    <div className="w-full md:w-[65%] flex items-center justify-center md:justify-end relative z-10">
                        <div className="video-wrapper w-[90vw] md:w-[30vw] h-[50vh] md:h-[40vh] rounded-[24px] overflow-hidden relative flex items-center justify-center">
                            <video 
                                autoPlay 
                                muted 
                                loop 
                                playsInline
                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                            >
                                <source src="/videos/showroom.mp4" type="video/mp4" />
                            </video>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="footer">
                    <Link href="/contact" style={{ textDecoration: 'none' }}>
                        <h2 className="footer-title">Let's Build.</h2>
                    </Link>
                    <a href="mailto:urbantroparchitects@gmail.com" className="footer-email">
                        urbantroparchitects@gmail.com
                    </a>
                    <div className="footer-bottom" style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                        <a href="tel:+917356518438" className="footer-email" style={{ paddingBottom: 0 }}>
                            +91 7356518438
                        </a>
                        <div className="flex flex-col md:flex-row gap-2 md:gap-8 mt-8 items-center text-center text-[0.8rem] md:text-[0.9rem] opacity-75 tracking-wider">
                            <span>© 2026 URBANTROP</span>
                            <span className="hidden md:inline">•</span>
                            <span>Spatial Design Architecture</span>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
