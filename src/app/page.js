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

    const gridRef = useRef(null);
    const targetX = useRef(-1000);
    const targetY = useRef(-1000);
    const currentX = useRef(-1000);
    const currentY = useRef(-1000);
    const rafId = useRef(null);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updatePhysics = () => {
            const lerpFactor = 0.085;
            if (currentX.current === -1000) {
                currentX.current = targetX.current;
                currentY.current = targetY.current;
            } else {
                currentX.current += (targetX.current - currentX.current) * lerpFactor;
                currentY.current += (targetY.current - currentY.current) * lerpFactor;
            }

            if (gridRef.current) {
                gridRef.current.style.setProperty('--mouse-x', `${currentX.current}px`);
                gridRef.current.style.setProperty('--mouse-y', `${currentY.current}px`);
            }

            rafId.current = requestAnimationFrame(updatePhysics);
        };

        rafId.current = requestAnimationFrame(updatePhysics);

        return () => {
            if (rafId.current) {
                cancelAnimationFrame(rafId.current);
            }
        };
    }, []);

    const handleMouseMove = (e) => {
        if (!gridRef.current) return;
        const rect = gridRef.current.getBoundingClientRect();
        targetX.current = e.clientX - rect.left;
        targetY.current = e.clientY - rect.top;
    };

    const handleMouseEnter = (e) => {
        setIsHovering(true);
        if (!gridRef.current) return;
        const rect = gridRef.current.getBoundingClientRect();
        const startX = e.clientX - rect.left;
        const startY = e.clientY - rect.top;
        targetX.current = startX;
        targetY.current = startY;
        currentX.current = startX;
        currentY.current = startY;
    };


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

        // About Section Scroll Animation (Premium Staggered Text Reveal)
        const headingElement = document.querySelector('.about-heading');
        let headingSplit = null;

        if (headingElement) {
            headingSplit = new SplitType(headingElement, { types: 'lines', lineClass: 'about-heading-line-parent' });
            
            // Wrap each line in an overflow-hidden parent to create the mask for y: 100% -> y: 0% reveal!
            headingSplit.lines.forEach(line => {
                const wrapper = document.createElement('div');
                wrapper.className = 'about-heading-line-wrapper';
                wrapper.style.overflow = 'hidden';
                wrapper.style.display = 'block';
                line.parentNode.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });

            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            
            const aboutTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '.about-section',
                    start: 'top 75%', // triggers when 25-30% of the section enters the viewport
                    once: true, // animate only once on first view
                }
            });

            if (prefersReducedMotion) {
                gsap.set('.about-subhead', { opacity: 1 });
                gsap.set(headingSplit.lines, { opacity: 1, yPercent: 0 });
                gsap.set('.about-briefing', { opacity: 1, y: 0 });
                gsap.set('.about-cta', { opacity: 1, y: 0 });
                gsap.set('.about-cta-underline', { width: '100%' });
            } else {
                // Set initial states to prevent flash of unstyled content
                gsap.set('.about-subhead', { opacity: 0, y: 15 });
                gsap.set(headingSplit.lines, { opacity: 0, yPercent: 100 });
                gsap.set('.about-briefing', { opacity: 0, y: 25 });
                gsap.set('.about-cta', { opacity: 0, y: 15 });
                gsap.set('.about-cta-underline', { width: '0%' });

                aboutTimeline
                    // 1. Subhead reveal
                    .to('.about-subhead', { 
                        opacity: 1, 
                        y: 0, 
                        duration: 0.6, 
                        ease: 'power2.out' 
                    })
                    // 2. Heading line-by-line reveal
                    .to(headingSplit.lines, {
                        opacity: 1,
                        yPercent: 0,
                        duration: 0.9,
                        stagger: 0.2, // 150-250ms stagger
                        ease: 'power3.out'
                    }, "-=0.3")
                    // 3. Paragraph content fade-up
                    .to('.about-briefing', {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        ease: 'power2.out'
                    }, "-=0.5")
                    // 4. CTA button fade-up
                    .to('.about-cta', {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'power2.out'
                    }, "-=0.3")
                    // 5. Underline grows left to right
                    .to('.about-cta-underline', {
                        width: '100%',
                        duration: 0.5,
                        ease: 'power2.out'
                    }, "-=0.1");
            }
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
            if (headingSplit) headingSplit.revert();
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
                    <Link href="/#about" className="nav-link">About</Link>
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

                  {/* About Section */}
                <section 
                    id="about" 
                    className={`about-section w-full py-24 md:py-[15vh] bg-transparent flex justify-center items-center overflow-hidden relative ${isHovering ? "is-hovering" : ""}`} 
                    style={{ paddingLeft: '8vw', paddingRight: '8vw' }}
                    onMouseMove={handleMouseMove}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    <div className="about-content w-full md:w-[85%] max-w-[1100px] flex flex-col justify-center items-start text-left z-10">
                        <div className="about-layers-grid w-full relative" ref={gridRef}>
                            {/* Layer 1: Visible outside the lens */}
                            <div className="about-layer-1 flex flex-col justify-center items-start text-left w-full">
                                <span className="about-subhead text-[1.15rem] md:text-[1.35rem] tracking-[0.25em] text-[var(--text-secondary)] font-medium mb-8" style={{ textTransform: 'lowercase' }}>who are we ?</span>
                                <p className="about-heading text-[2rem] md:text-[3rem] font-light leading-tight text-[var(--text-primary)] mb-10 uppercase tracking-[0.02em]">
                                    Transforming visionary ideas into extraordinary spaces.
                                </p>
                                <p className="about-briefing text-[1.25rem] md:text-[1.38rem] font-light leading-[1.8] text-[var(--text-secondary)] max-w-[950px] mb-12" style={{ paddingLeft: '6%' }}>
                                    We believe architecture is more than the creation of buildings—it is the art of shaping experiences. Through thoughtful design, sustainable practices, and a passion for excellence, we craft spaces that inspire connection, enhance everyday life, and stand as lasting expressions of our clients&apos; aspirations.
                                </p>
                            </div>

                            {/* Layer 2: Visible inside the lens */}
                            <div className="about-layer-2 flex flex-col justify-center items-start text-left w-full">
                                <span className="about-subhead-b text-[1.15rem] md:text-[1.35rem] tracking-[0.25em] text-[var(--text-secondary)] font-medium mb-8" style={{ textTransform: 'lowercase' }}>what are we ?</span>
                                <p className="about-heading-b text-[2rem] md:text-[3rem] font-light leading-tight text-[var(--text-primary)] mb-10 uppercase tracking-[0.02em]">
                                    A Creative Force Driven By Design, Precision, And Purpose.
                                </p>
                                <p className="about-briefing-b text-[1.25rem] md:text-[1.38rem] font-light leading-[1.8] text-[var(--text-secondary)] max-w-[950px] mb-12" style={{ paddingLeft: '6%' }}>
                                    We are architects, planners, and problem-solvers united by a passion for shaping exceptional environments. By combining technical expertise with visionary thinking, we craft spaces that respond to contemporary needs while creating lasting value for people, businesses, and communities.
                                </p>
                            </div>

                            {/* Glass Lens Cursor Follower */}
                            <div className="about-glass-lens"></div>
                        </div>

                        <Link href="/contact" className="nav-link about-cta flex flex-col relative" style={{ marginLeft: '6%', fontSize: '1.15rem', paddingBottom: '4px', letterSpacing: '0.15em', textDecoration: 'none' }}>
                            <span>WORK WITH US</span>
                            <span className="about-cta-underline absolute bottom-0 left-0 w-0 h-[1px] bg-[var(--accent-maroon)]"></span>
                        </Link>
                    </div>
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
