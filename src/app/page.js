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
import Footer from "@/components/Footer";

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
                <Footer />
            </main>
        </div>
    );
}
