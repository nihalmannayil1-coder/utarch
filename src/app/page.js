"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useScroll, useTransform } from "framer-motion";
import HeroSlider from "@/components/HeroSlider";
import Navbar from "@/components/Navbar";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const container = useRef(null);

    const { scrollYProgress } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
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

        // Ensure all ScrollTrigger coordinates are recalculated after React hydration/rendering
        const refreshTimeout = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 200);

        // Cleanup split-type instances on unmount/refresh
        return () => {
            if (visionHeadingSplit) visionHeadingSplit.revert();
            clearTimeout(refreshTimeout);
        };
    }, { scope: container });

    return (
        <div ref={container}>
            {/* Background Noise */}
            <div className="noise-overlay"></div>

            {/* Global Navbar */}
            <Navbar />

            <main>
                {/* Hero Section */}
                <section id="hero" className="hero" style={{ height: '100vh', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'transparent' }}>
                    <HeroSlider />
                </section>

                <section id="vision" className="video-section h-auto md:h-screen w-full bg-transparent flex flex-col md:flex-row items-center justify-between overflow-hidden relative py-16 md:py-0 gap-12 md:gap-0" style={{ paddingLeft: '8vw', paddingRight: '8vw' }}>
                    
                    {/* Left Text */}
                    <div className="w-full md:w-[40%] flex flex-col justify-center items-start z-10 text-left">
                        <h2 className="vision-heading text-[clamp(2rem,5vw,3.5rem)] font-normal leading-[1.2] m-0 text-[var(--text-primary)]">
                            Where plans become<br className="hidden md:block"/>landmarks.
                        </h2>
                    </div>

                    {/* Right Video Container */}
                    <div className="w-full md:w-[55%] flex items-center justify-center md:justify-end relative z-10">
                        <div className="video-wrapper w-full md:w-[40vw] h-[45vh] md:h-[50vh] rounded-[24px] overflow-hidden relative flex items-center justify-center">
                            <video 
                                autoPlay 
                                muted 
                                loop 
                                playsInline
                                preload="metadata"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                            >
                                <source src="/videos/showroom.mp4" type="video/mp4" />
                            </video>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="footer" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '15vh', paddingBottom: '5vh', height: '100vh' }}>
                    <div className="flex flex-col items-center justify-center flex-grow">
                        <Link href="/contact" style={{ textDecoration: 'none' }}>
                            <h2 className="footer-title">Let&apos;s Design.</h2>
                        </Link>
                        <a href="mailto:nihal@urbantroparchitecture.com" className="footer-email">
                            nihal@urbantroparchitecture.com
                        </a>
                        <a href="tel:+916283506040" className="footer-email" style={{ paddingBottom: 0, marginTop: '1rem' }}>
                            +91 6283506040
                        </a>
                    </div>
                    
                    <div className="w-[90%] max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-[rgba(144,26,23,0.08)] pt-6 w-full">
                        <div className="text-[0.8rem] opacity-75 tracking-wider order-2 md:order-1">
                            <span>© 2023 URBANTROP ARCHITECTURE</span>
                        </div>
                        <div className="flex gap-6 items-center order-1 md:order-2">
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
                                href="https://wa.me/916283506040" 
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
                    </div>
                </footer>
            </main>
        </div>
    );
}
