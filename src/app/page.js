"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroSlider from "@/components/HeroSlider";
import SplitType from "split-type";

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

        // Vision Section Scroll Animation (Premium Staggered Text Reveal)
        const visionHeadingElement = document.querySelector('.vision-heading');
        let visionHeadingSplit = null;

        if (visionHeadingElement) {
            visionHeadingSplit = new SplitType(visionHeadingElement, { types: 'lines', lineClass: 'vision-heading-line-parent' });
            
            // Wrap each line in an overflow-hidden parent to create the mask for y: 100% -> y: 0% reveal!
            visionHeadingSplit.lines.forEach(line => {
                const wrapper = document.createElement('div');
                wrapper.className = 'vision-heading-line-wrapper';
                wrapper.style.overflow = 'hidden';
                wrapper.style.display = 'block';
                line.parentNode.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });

            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            
            const visionTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '.video-section',
                    start: 'top 75%', // triggers when 25-30% of the section enters the viewport
                    once: true, // animate only once on first view
                }
            });

            if (prefersReducedMotion) {
                gsap.set(visionHeadingSplit.lines, { opacity: 1, yPercent: 0 });
            } else {
                // Set initial states to prevent flash of unstyled content
                gsap.set(visionHeadingSplit.lines, { opacity: 0, yPercent: 100 });

                visionTimeline.to(visionHeadingSplit.lines, {
                    opacity: 1,
                    yPercent: 0,
                    duration: 0.9,
                    stagger: 0.2, // sequential line reveal
                    ease: 'power3.out'
                });
            }
        }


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

        // Cleanup split-type instances on unmount/refresh
        return () => {
            if (visionHeadingSplit) visionHeadingSplit.revert();
        };

        // Ensure all ScrollTrigger coordinates are recalculated after React hydration/rendering
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 200);
    }, { scope: container });

    return (
        <div ref={container}>
            {/* Preloader */}
            <div className="preloader" ref={preloaderRef}>
                <div className="preloader-text flex flex-col items-center justify-center text-center" style={{ textTransform: 'lowercase', letterSpacing: 'normal' }}>
                    <span className="font-medium tracking-[0.05em] text-[1.8rem] leading-none mb-1">urbantrop</span>
                    <span className="font-light opacity-80 text-[0.95rem] tracking-[0.05em] leading-none">architecture.</span>
                </div>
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
                    <Link href="/about" className="nav-link">About</Link>
                    <Link href="/projects" className="nav-link">Projects</Link>
                    <Link href="/services" className="nav-link">Services</Link>
                    <Link href="/contact" className="nav-link">Contacts</Link>
                </div>
            </motion.nav>

            <main>
                {/* Hero Section */}
                <section id="hero" className="hero" style={{ height: '87vh', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF' }}>
                    <HeroSlider />
                </section>

                <section id="vision" className="video-section h-auto md:h-screen w-full bg-transparent flex flex-col md:flex-row items-center justify-between overflow-hidden relative py-20 md:py-0" style={{ paddingLeft: '8vw', paddingRight: '8vw' }}>
                    
                    {/* Left Text */}
                    <div className="w-full md:w-[32%] flex flex-col justify-center items-start z-10 text-left">
                        <h2 className="vision-heading text-[clamp(1.5rem,2.2vw,3rem)] font-normal leading-[1.2] m-0 text-[var(--text-primary)]">
                            Where plans become<br className="hidden md:block"/>landmarks.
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
                        <h2 className="footer-title">Let&apos;s Build.</h2>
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
