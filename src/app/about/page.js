"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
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

    // Carousel State
    const carouselImages = [
        "/images/atrium.jpg",
        "/images/cubiculum.jpg",
        "/images/culina.png",
        "/images/exteriora_lexus.jpg",
        "/images/villa_dusk_1778170857371.png",
        "/images/timber_pavilion_1778170875590.png",
        "/images/museum_interior_1778170890981.png"
    ];
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    useGSAP(() => {
        // Simple GSAP entrance animations for about section text blocks
        gsap.from('.about-title-reveal', {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            delay: 0.1
        });

        gsap.from('.about-intro-text p', {
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            delay: 0.2
        });

        gsap.from('.philosophy-section', {
            opacity: 0,
            y: 60,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.philosophy-section',
                start: 'top 85%'
            }
        });

        gsap.from('.carousel-section', {
            opacity: 0,
            y: 60,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.carousel-section',
                start: 'top 85%'
            }
        });
    }, { scope: container });

    return (
        <div ref={container} style={{ minHeight: "100vh", position: "relative", backgroundColor: "transparent", color: "var(--text-primary)" }}>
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
                transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.3 }}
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

            <main style={{ paddingTop: '18vh', paddingBottom: '5vh' }} className="px-4 md:px-[8vw] flex flex-col gap-20 md:gap-32 max-w-[1400px] mx-auto">
                
                {/* About Intro Section */}
                <section className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 md:gap-16 w-full items-start">
                    <div className="about-title-reveal">
                        <h1 className="text-[clamp(3.5rem,7vw,7.5rem)] font-light leading-[0.95] text-[var(--text-primary)] tracking-wide uppercase">
                            About
                        </h1>
                    </div>
                    <div className="about-intro-text flex flex-col gap-6 text-[1.1rem] md:text-[1.2rem] font-light leading-[1.8] text-[var(--text-secondary)] opacity-90 max-w-[850px]">
                        <p>
                            Urbantrop is a collaborative architecture practice based in Calicut, Kerala. Since our inception, we have been engaged in architectural design, striving to create work that is both competent and compelling across the region.
                        </p>
                        <p>
                            Our design philosophy is rooted in a deep understanding of people and place, their surroundings, culture, techniques, and materials. Our design values evolve with the nature of each project, the geography of the site, and the way occupants interact with the space.
                        </p>
                        <p>
                            We believe the true essence of architecture lies in a collective, holistic approach. We see design as a process that unfolds into a series of ideas, which we continuously nurture and refine. Our work evolves over time, naturally weaving itself into the context, often surprising us with its final outcome – a simplicity and humility that shape each project into a thoughtful work of art.
                        </p>
                    </div>
                </section>

                {/* Philosophy Section */}
                <section className="philosophy-section grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 md:gap-16 w-full items-center border-t border-[rgba(144,26,23,0.12)] pt-16">
                    <div className="flex justify-center lg:justify-start">
                        <div className="w-[260px] h-[260px] md:w-[320px] md:h-[320px] relative overflow-hidden flex items-center justify-center bg-transparent border border-[rgba(144,26,23,0.1)] rounded-full p-4">
                            <img 
                                src="/images/sketch.png" 
                                alt="Architect sketch" 
                                className="w-full h-full object-contain opacity-80 mix-blend-multiply" 
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-6 max-w-[850px]">
                        <h2 className="text-[1.8rem] md:text-[2.2rem] font-medium text-[var(--text-primary)] tracking-wide uppercase">
                            Our Philosophy
                        </h2>
                        <div className="flex flex-col gap-6 text-[1.1rem] md:text-[1.2rem] font-light leading-[1.8] text-[var(--text-secondary)] opacity-90">
                            <p>
                                Our design values evolve depending upon the nature of being, geography of the place and how occupants address it. We believe that the true essence of architecture lies in the collective holistic approach.
                            </p>
                            <p>
                                We approach design as a process which beautifully unfolds into a series of ideas and upon which we relentlessly work to nurture. We believe that designs evolve with time, which naturally weaves itself, and we are often astonished by the ultimate outcome; the simplicity and humbleness of a design which shapes the project into a sensible work of art.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Bottom Carousel Section with Side Quote */}
                <section className="carousel-section w-full flex flex-col gap-8 border-t border-[rgba(144,26,23,0.12)] pt-16">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 w-full items-center">
                        {/* Carousel Wrapper */}
                        <div className="w-full aspect-[16/10] md:aspect-[1.5/1] max-h-[600px] relative overflow-hidden rounded-2xl group shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentSlide}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.5 }}
                                    className="w-full h-full relative"
                                >
                                    <Image 
                                        src={carouselImages[currentSlide]} 
                                        alt={`Urbantrop architectural view ${currentSlide + 1}`} 
                                        fill
                                        priority
                                        className="object-cover brightness-[0.95] transition-all duration-300"
                                        sizes="(max-width: 768px) 100vw, 60vw"
                                    />
                                </motion.div>
                            </AnimatePresence>

                            {/* Navigation Arrows */}
                            <button 
                                onClick={prevSlide}
                                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[rgba(10,1,1,0.6)] hover:bg-[var(--accent-maroon)] text-white flex items-center justify-center border border-[rgba(255,255,255,0.1)] transition-colors duration-300 z-10"
                                aria-label="Previous slide"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <button 
                                onClick={nextSlide}
                                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[rgba(10,1,1,0.6)] hover:bg-[var(--accent-maroon)] text-white flex items-center justify-center border border-[rgba(255,255,255,0.1)] transition-colors duration-300 z-10"
                                aria-label="Next slide"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>

                        {/* Classy Quote */}
                        <div className="flex flex-col justify-center pl-0 lg:pl-10 border-l-0 lg:border-l border-[rgba(144,26,23,0.12)] h-full py-4 max-w-[400px]">
                            <blockquote className="text-[1.35rem] md:text-[1.6rem] font-light italic leading-relaxed text-[var(--text-primary)] mb-6 font-serif">
                                "Architecture should speak of its time and place, but yearn for timelessness."
                            </blockquote>
                            <cite className="text-[0.95rem] tracking-[0.2em] font-medium text-[var(--text-secondary)] not-italic uppercase">
                                — Frank Gehry
                            </cite>
                        </div>
                    </div>

                    {/* Dot Indicators */}
                    <div className="flex justify-start items-center gap-3 mt-2 pl-4">
                        {carouselImages.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentSlide(index)}
                                className={`h-2.5 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-[var(--accent-maroon)]" : "w-2.5 bg-[rgba(144,26,23,0.2)] hover:bg-[rgba(144,26,23,0.4)]"}`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </section>

                {/* Minimalist Copyright & Socials Bottom */}
                <footer className="w-full flex flex-col items-center gap-5 pt-12 border-t border-[rgba(144,26,23,0.06)]">
                    <div className="flex gap-6 items-center">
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
                    <div className="text-[0.8rem] opacity-40 tracking-wider">
                        © 2026 URBANTROP • SPATIAL DESIGN ARCHITECTURE
                    </div>
                </footer>
            </main>
        </div>
    );
}
