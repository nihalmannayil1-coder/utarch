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

    useGSAP(() => {
        const tl = gsap.timeline();
        
        // Preloader Animation
        if (!sessionStorage.getItem('preloaderPlayedGsap')) {
            tl.to('.progress-bar', { width: '100%', duration: 1.5, ease: 'power3.inOut' })
              .to('.preloader-text', { opacity: 1, duration: 0.5, ease: 'power2.out' }, "-=0.5")
              .to('.preloader', { yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.5 })
              .from('.hero-title .word', { y: '110%', duration: 1, stagger: 0.1, ease: 'power4.out' }, "-=0.5");
            sessionStorage.setItem('preloaderPlayedGsap', 'true');
        } else {
            gsap.set('.preloader', { display: 'none' });
            gsap.set('.hero-title .word', { y: '0%' });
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

        // Services Animation
        gsap.from('#services .group', {
            y: 60,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#services',
                start: 'top 75%',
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
                <section id="hero" className="hero">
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
                <section id="services" className="px-4 md:px-[5vw] py-20 md:py-[15vh] min-h-screen flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24">
                    {/* Left Column: Header */}
                    <div className="w-full md:w-[35%] flex flex-col items-start">
                        <span className="text-[0.85rem] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-bold mb-4">Core Competencies</span>
                        <h2 className="text-[clamp(2.5rem,4vw,5rem)] font-light leading-[1.05] mb-8 text-[var(--text-primary)]">
                            Our<br />Services.
                        </h2>
                        <p className="text-[1.05rem] font-light leading-[1.8] text-[var(--text-secondary)] max-w-[400px]">
                            We design structures and volumes that harmonize human activity with context, sculpting environments where form meets purpose.
                        </p>
                    </div>

                    {/* Right Column: Grid */}
                    <div className="w-full md:w-[60%] grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-[3vw]">
                        {[
                            {
                                num: "01",
                                title: "Architectural Design",
                                desc: "Bespoke commercial and residential structures defined by strong geometric identity and clean structural logic."
                            },
                            {
                                num: "02",
                                title: "Interior Architecture",
                                desc: "Sculpting internal volumes, bespoke lighting plans, and warm timber-to-concrete details."
                            },
                            {
                                num: "03",
                                title: "Urban & Spatial Strategy",
                                desc: "Responding to density and micro-environments. Delivering breathing spatial solutions within metropolitan grids."
                            },
                            {
                                num: "04",
                                title: "Landscape Integration",
                                desc: "Blending architectural structures seamlessly with their biological surroundings and natural topographies."
                            }
                        ].map((service, index) => (
                            <div 
                                key={index} 
                                className="group flex flex-col p-8 rounded-xl border border-transparent hover:border-[rgba(144,26,23,0.1)] hover:bg-[rgba(144,26,23,0.02)] transition-all duration-500 cursor-default"
                            >
                                <span className="text-[0.95rem] font-light tracking-[0.1em] text-[var(--text-secondary)] mb-6 block group-hover:text-[var(--text-primary)] transition-colors duration-300">
                                    {service.num}
                                </span>
                                <h3 className="text-[1.5rem] font-normal text-[var(--text-primary)] mb-4 tracking-normal group-hover:translate-x-2 transition-transform duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-[0.95rem] font-light leading-relaxed text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] opacity-85 transition-colors duration-300">
                                    {service.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Enlarge Video Section */}
                <section id="about" className="video-section h-auto md:h-screen w-full bg-transparent flex flex-col md:flex-row items-center justify-center overflow-hidden relative gap-24 md:gap-0 py-20 md:py-0">
                    
                    {/* Left Text */}
                    <div className="md:absolute md:left-[4vw] md:top-1/2 md:-translate-y-1/2 w-full px-8 md:px-0 md:w-[20vw] z-10 text-center md:text-left">
                        <h2 className="text-[clamp(1.5rem,2.2vw,3rem)] font-normal leading-[1.2] m-0 text-[var(--text-primary)]">
                            A place where precision<br className="hidden md:block"/>and creativity connect.
                        </h2>
                    </div>

                    {/* Center Video */}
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

                    {/* Right Text */}
                    <div className="md:absolute md:right-[4vw] md:top-1/2 md:-translate-y-1/2 w-full px-8 md:px-0 md:w-[20vw] flex flex-col justify-center items-center md:items-end text-center md:text-right z-10">
                        <div>
                            <h4 className="text-[0.85rem] uppercase tracking-[0.15em] mb-4 text-[var(--text-secondary)] font-bold">Address</h4>
                            <p className="text-[1rem] leading-[1.6] m-0 text-[var(--text-primary)]">
                                Orbital 25 Business Park, Unit 11<br/>
                                Watford WD18 9DA, UK
                            </p>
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
