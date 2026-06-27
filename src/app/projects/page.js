"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

gsap.registerPlugin(ScrollTrigger);

// ScrollReveal helper component declared at module level to prevent re-creation during renders
function ScrollReveal({ children }) {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        const current = domRef.current;
        if (current) {
            observer.observe(current);
        }
        
        return () => {
            if (current) {
                observer.unobserve(current);
            }
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`scroll-reveal-container ${isVisible ? 'scroll-reveal-active' : ''}`}
        >
            {children}
        </div>
    );
}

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
            id: 'vm-tower',
            title: 'VM Tower',
            concept: 'VM Tower represents a seamless synthesis of contemporary architectural design and functional versatility.',
            meta: 'Mixed-Use Commercial',
            img: '/images/vm-tower/_DSC7115.webp'
        },
        {
            id: 'box-house',
            title: 'Box House',
            concept: 'A contemporary composition of intersecting cubic volumes playing with light, transparency, and geometric purity.',
            meta: 'Residential',
            img: '/images/box-house/KOMA0350.webp'
        },
        {
            id: 'komachi-park',
            title: 'Komachi Park',
            concept: 'Komachi Park is a large cultural and ecological project that brings together creative spaces, learning areas, and hospitality in one vibrant destination.',
            meta: 'Hospitality & Master Planning',
            img: '/images/komachi-park/PHOTO 1.webp'
        },
        {
            id: 'vihaara',
            title: 'Vihaara',
            concept: 'Vihaara—meaning a place of relaxation and quiet refuge—reimagines traditional tropical vernacular architecture through a minimalist, modernist lens.',
            meta: 'Residential & Interior',
            img: '/images/vihaara/1.webp'
        },
        {
            id: 'aaram',
            title: 'Aaram',
            concept: 'Aaram is envisioned as more than a house—it is a slow, breathing habitat where architecture dissolves into landscape, and time softens its pace.',
            meta: 'Residential',
            img: '/images/aaram/1.webp'
        },
        {
            id: 'evara',
            title: 'Evara',
            concept: 'Evara is a contemporary residential project that strikes a delicate balance between stark modernist geometry and warm, earthy tropicalism.',
            meta: 'Residential & Interior',
            img: '/images/evara/DSC01740.webp'
        },
        {
            id: 'the-overhang',
            title: 'The Overhang',
            concept: 'The Overhang is a calm, modern home that blends simple design with lush greenery, featuring a clean, box-like upper floor overhang.',
            meta: 'Residential & Interior',
            img: '/images/the-overhang/1.webp'
        },
        {
            id: 'project-180',
            title: 'Project 180°',
            concept: 'Project 180° is a boutique grooming space that blends minimalist sophistication with a refined spatial experience.',
            meta: 'Retail & Boutique',
            img: '/images/project-180/1.webp'
        }
    ];

    useGSAP(() => {
        const isMobileView = window.innerWidth < 768;
        
        if (isMobileView) {
            const cards = gsap.utils.toArray('.project-card-wrapper');
            cards.forEach((card, index) => {
                if (index === 0) {
                    // Hero card animation - fade in immediately on load
                    gsap.from(card, {
                        opacity: 0,
                        duration: 1.8,
                        ease: 'power2.out',
                        delay: 0.1
                    });
                } else {
                    // Subsequent cards trigger on scroll
                    gsap.from(card, {
                        scrollTrigger: {
                            trigger: card,
                            start: "top bottom-=50",
                            toggleActions: "play none none reverse"
                        },
                        y: 60,
                        opacity: 0,
                        duration: 1.2,
                        ease: 'power3.out'
                    });
                }
            });
        } else {
            // Original desktop animation
            gsap.from('.project-card-wrapper', {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.2
            });
        }
    }, { scope: container });

    return (
        <div ref={container} style={{ minHeight: "100vh", position: "relative" }}>
            {/* Background Noise */}
            <div className="noise-overlay"></div>

            {/* Custom Premium Styles for Architecture Portfolio Interaction */}
            <style dangerouslySetInnerHTML={{ __html: `
                .custom-project-card {
                    transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
                    will-change: transform;
                }
                .custom-project-card:hover {
                    transform: translateY(-5px);
                }
                .custom-project-img {
                    transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1) !important;
                    will-change: transform;
                    transform: scale(1) translate3d(0, 0, 0);
                }
                .custom-project-card:hover .custom-project-img {
                    transform: scale(1.05) translate3d(0, 0, 0);
                }
                .project-title-arrow {
                    display: inline-block;
                    opacity: 0;
                    transform: translateX(-6px);
                    transition: opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
                    margin-left: 0.5rem;
                    font-weight: 300;
                }
                .custom-project-card:hover .project-title-arrow {
                    opacity: 1;
                    transform: translateX(0);
                }

                /* --- MOBILE-ONLY PREMIUM REDESIGN --- */
                @media (max-width: 768px) {
                    .portfolio-container {
                        padding-left: 0 !important;
                        padding-right: 0 !important;
                    }
                    .portfolio-grid {
                        gap: 5rem !important; /* Generous white space */
                        display: flex;
                        flex-direction: column;
                    }
                    .custom-project-card {
                        margin-bottom: 2rem;
                    }
                    /* Subtle zoom on tap for mobile */

                    .mobile-img-container {
                        border-radius: 16px !important;
                        aspect-ratio: 4/5 !important; /* More cinematic vertical ratio */
                        margin-left: 1.25rem;
                        margin-right: 1.25rem;
                        width: calc(100% - 2.5rem) !important;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
                    }
                    .mobile-img-container::after {
                        content: "";
                        position: absolute;
                        top: 0; left: 0; right: 0; bottom: 0;
                        background: linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.65) 100%);
                        z-index: 10;
                        pointer-events: none;
                        border-radius: 16px;
                    }
                    .mobile-text-overlay {
                        display: flex !important;
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        z-index: 20;
                        text-align: center;
                        padding: 2rem;
                    }
                    .mobile-title {
                        color: #ffffff;
                        text-transform: uppercase;
                        font-weight: 300;
                        letter-spacing: 0.25em;
                        font-size: 1.6rem;
                        margin-bottom: 0.75rem;
                        text-shadow: 0 4px 12px rgba(0,0,0,0.4);
                        line-height: 1.2;
                    }
                    .mobile-category {
                        color: rgba(255,255,255,0.75);
                        font-size: 0.75rem;
                        letter-spacing: 0.2em;
                        text-transform: uppercase;
                        font-weight: 400;
                    }
                    .desktop-title-meta {
                        display: none !important;
                    }
                    .desktop-concept {
                        padding: 0 1.5rem;
                        text-align: center;
                        margin-top: 1rem !important;
                    }
                    /* Subtle zoom on tap for mobile */
                    .custom-project-card:active .custom-project-img {
                        transform: scale(1.05) translate3d(0, 0, 0);
                    }
                }
                @media (min-width: 769px) {
                    .mobile-text-overlay {
                        display: none !important;
                    }
                }
            `}} />

            {/* Global Navbar */}
            <Navbar />

            <main style={{ paddingTop: '15vh' }} className="w-full flex flex-col items-center">
                {/* Portfolio Grid */}
                <div className="portfolio-container w-[90%] max-w-[1400px] mx-auto pb-24 md:pb-[15vh] mt-10 md:mt-0">
                    <div className="portfolio-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 md:gap-y-20 gap-x-6 md:gap-x-8 w-full items-start">
                        {projects.map((project) => {
                            return (
                                <div className="project-card-wrapper w-full" key={project.id}>
                                    <Link 
                                        href={`/projects/${project.id}`} 
                                        className="custom-project-card flex flex-col w-full group no-underline cursor-pointer p-2 md:p-4 hover:bg-[rgba(144,26,23,0.02)] rounded-2xl transition-all duration-500"
                                    >
                                        {/* Bulletproof 16:10 Aspect Ratio Container */}
                                        <div className="w-full relative overflow-hidden rounded-xl bg-[rgba(144,26,23,0.02)] mb-2 mobile-img-container" style={{ paddingTop: '62.5%' }}>
                                            <Image 
                                                src={project.img} 
                                                alt={project.title} 
                                                fill 
                                                quality={100}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" 
                                                style={{ 
                                                    objectFit: 'cover',
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    width: '100%',
                                                    height: '100%'
                                                }} 
                                                className="custom-project-img"
                                            />
                                            <div className="mobile-text-overlay hidden">
                                                <h2 className="mobile-title">{project.title}</h2>
                                                <span className="mobile-category">{project.meta}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-center text-center gap-3 mt-6">
                                            <div className="desktop-title-meta flex flex-col items-center text-center gap-2">
                                                <h2 className="text-[1.3rem] font-medium text-[var(--text-primary)] uppercase tracking-wide transition-colors duration-300 flex items-center justify-center">
                                                    {project.title}
                                                    <span className="project-title-arrow">→</span>
                                                </h2>
                                                <span className="text-[0.9rem] font-light text-[var(--text-secondary)] uppercase tracking-wider opacity-80">
                                                    {project.meta}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <footer className="footer" style={{ height: '70vh' }}>
                    <Link href="/contact" style={{ textDecoration: 'none' }}>
                        <h2 className="footer-title">Let&apos;s Design.</h2>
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
                            <a 
                                href="https://wa.me/917356518438" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="WhatsApp"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" />
                                    <path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0 -1h-1a.5.5 0 0 0 0 1" />
                                </svg>
                            </a>
                            <a 
                                href="https://youtube.com" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="YouTube"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                                </svg>
                            </a>
                        </div>
                        <div className="flex flex-col md:flex-row gap-2 md:gap-8 mt-6 items-center text-center text-[0.8rem] md:text-[0.9rem] opacity-75 tracking-wider">
                            <span>© 2023 URBANTROP ARCHITECTURE</span>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}
