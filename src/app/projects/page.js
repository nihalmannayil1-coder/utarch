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
        // Project Cards Entry Animation
        gsap.from('.project-card', {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 0.2
        });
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
            `}} />

            {/* Global Navbar */}
            <Navbar />

            <main style={{ paddingTop: '15vh' }}>
                {/* Portfolio Grid */}
                <div className="portfolio-container px-4 md:px-[5vw] pb-24 md:pb-[15vh] w-full">
                    <div className="flex flex-wrap justify-center gap-y-12 gap-x-8 w-full">
                        {projects.map((project) => {
                            const sentences = project.concept ? project.concept.split(/(?<=[.!?])\s+/) : [];
                            
                            return (
                                <Link 
                                    href={`/projects/${project.id}`} 
                                    key={project.id} 
                                    className="project-card custom-project-card flex flex-col w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.334rem)] group no-underline cursor-pointer"
                                >
                                    <div className="w-full aspect-[4/3] relative overflow-hidden rounded-lg bg-[rgba(144,26,23,0.02)] mb-4">
                                        <Image 
                                            src={project.img} 
                                            alt={project.title} 
                                            fill 
                                            quality={95}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw" 
                                            style={{ 
                                                objectFit: 'cover'
                                            }} 
                                            className="custom-project-img"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1 pl-1 mt-3">
                                        <h2 className="text-[1.1rem] font-semibold text-[var(--text-primary)] normal-case tracking-normal transition-colors duration-300 flex items-center">
                                            {project.title}
                                            <span className="project-title-arrow">→</span>
                                        </h2>
                                        <span className="text-[0.85rem] font-normal text-[var(--text-secondary)] normal-case tracking-normal mb-2">
                                            {project.meta}
                                        </span>
                                        <ScrollReveal>
                                            <p className="text-[0.9rem] font-light leading-relaxed text-[var(--text-primary)] opacity-80 m-0">
                                                {sentences.map((sentence, idx) => (
                                                    <span key={idx} className="concept-sentence-wrapper">
                                                        <span 
                                                            className="concept-sentence" 
                                                            style={{ transitionDelay: `${idx * 150}ms` }}
                                                        >
                                                            {sentence}
                                                        </span>
                                                    </span>
                                                ))}
                                            </p>
                                        </ScrollReveal>
                                    </div>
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
