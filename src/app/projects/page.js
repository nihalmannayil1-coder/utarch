"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPage() {
    const container = useRef(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();

        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        if (window.scrollY > 50) {
            setIsScrolled(true);
        }

        window.addEventListener('resize', checkMobile);
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('resize', checkMobile);
            window.removeEventListener('scroll', handleScroll);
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
        // Project Cards Entry Animation
        gsap.from('.project-card', {
            y: 80,
            opacity: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.2
        });

        // Title Animation
        gsap.from('.projects-hero-title .word', {
            y: '110%',
            duration: 1,
            stagger: 0.1,
            ease: 'power4.out',
            delay: 0.1
        });
    }, { scope: container });

    return (
        <div ref={container} style={{ minHeight: "100vh", position: "relative" }}>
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
                transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.5 }}
            >
                <Link href="/#hero" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="logo">
                        <span className="logo-brand">urbantrop</span>
                        <span className="logo-sub">architecture.</span>
                    </div>
                </Link>
                <div className="nav-links">
                    <Link href="/#hero" className="nav-link">Home</Link>
                    <Link href="/about" className="nav-link">About</Link>
                    <Link href="/projects" className="nav-link">Projects</Link>
                    <Link href="/services" className="nav-link">Services</Link>
                    <Link href="/contact" className="nav-link">Contacts</Link>
                </div>
            </motion.nav>

            <main style={{ paddingTop: '15vh' }}>
                {/* Hero / Header */}
                <header className="px-4 md:px-[5vw] py-12 md:py-[8vh] flex flex-col items-start w-full">
                    <span className="text-[0.85rem] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-bold mb-4">Selected Works</span>
                    <h1 className="projects-hero-title text-[clamp(2.5rem,7vw,7rem)] font-light leading-[0.95] mb-6 text-[var(--text-primary)]">
                        <span className="line"><span className="word">Our Projects.</span></span>
                    </h1>
                </header>

                {/* Portfolio Sections */}
                <div className="portfolio-container px-4 md:px-[5vw] pb-24 md:pb-[15vh] flex items-center">
                    <div className="flex flex-col md:flex-row w-full gap-24 md:gap-[3vw] h-auto md:h-[65vh]">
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

                {/* Footer */}
                <footer className="footer" style={{ height: '70vh' }}>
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
                        <div className="flex gap-6 items-center mt-6">
                            <a 
                                href="https://www.instagram.com/urbantrop_architects?igsh=MW11eHJ5YmtoZmEwZg==" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="Instagram"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            <a 
                                href="https://linkedin.com" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                    <rect x="2" y="9" width="4" height="12"></rect>
                                    <circle cx="4" cy="4" r="2"></circle>
                                </svg>
                            </a>
                        </div>
                        <div className="flex flex-col md:flex-row gap-2 md:gap-8 mt-6 items-center text-center text-[0.8rem] md:text-[0.9rem] opacity-75 tracking-wider">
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
