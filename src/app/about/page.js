"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import SplitType from "split-type";
import Navbar from "@/components/Navbar";
import CircularGallery from "@/components/CircularGallery/CircularGallery";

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

            {/* Global Navbar */}
            <Navbar />

            <main style={{ paddingTop: '18vh', paddingBottom: '5vh' }} className="flex flex-col gap-20 md:gap-32 w-full overflow-x-hidden">
                
                <div className="flex flex-col gap-10 md:gap-16 w-full">
                    {/* About Intro Section */}
                    <section className="px-4 md:px-[8vw] max-w-[1400px] mx-auto w-full">
                        <div className="grid grid-cols-1 md:grid-cols-12 w-full">
                            <div className="md:col-start-3 md:col-span-10 lg:col-start-3 lg:col-span-9 flex flex-col gap-8">
                                <div className="about-title-reveal flex justify-start w-full">
                                    <h1 className="text-[clamp(2.5rem,4vw,4.5rem)] font-light leading-[0.95] text-[var(--text-primary)] tracking-wide uppercase text-left">
                                        About
                                    </h1>
                                </div>
                                <div className="about-intro-text flex flex-col gap-6 text-justify text-[1.1rem] md:text-[1.2rem] font-light leading-[1.8] text-[var(--text-secondary)] opacity-90">
                                    <p className="text-justify" style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
                                        Urbantrop Architecture is a multidisciplinary design practice based in Kerala, India. Our work spans architecture, interiors, landscape design, and built environments, driven by a commitment to creating meaningful spaces that enrich everyday life.
                                    </p>
                                    <p className="text-justify" style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
                                        At Urbantrop, we believe architecture is a thoughtful response to people, place, and purpose. Every project begins with a deep understanding of its context, culture, climate, and the aspirations of those who inhabit it. We approach design as a collaborative journey, balancing creativity with practicality to deliver spaces that are functional, enduring, and distinctive.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Philosophy Section */}
                    <section className="philosophy-section px-4 md:px-[8vw] max-w-[1400px] mx-auto w-full">
                        <div className="grid grid-cols-1 md:grid-cols-12 w-full">
                            <div className="md:col-start-3 md:col-span-10 lg:col-start-3 lg:col-span-9 flex flex-col gap-8">
                                <div className="flex justify-start w-full">
                                    <h2 className="text-[clamp(2.5rem,4vw,4.5rem)] font-light leading-[0.95] text-[var(--text-primary)] tracking-wide uppercase text-left">
                                        Our Philosophy
                                    </h2>
                                </div>
                                <div className="flex flex-col gap-6 text-[1.1rem] md:text-[1.2rem] font-light leading-[1.8] text-[var(--text-secondary)] opacity-90 text-justify">
                                    <p className="text-justify" style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
                                        Our design philosophy embraces simplicity, attention to detail, and a strong connection between the built environment and its surroundings. Whether designing a residence, commercial space, hospitality project, or institutional development, we strive to create architecture that is contemporary yet timeless, expressive yet responsible.
                                    </p>
                                    <p className="text-justify" style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
                                        For us, architecture is more than the creation of buildings—it is the shaping of experiences, relationships, and environments that inspire people and stand the test of time.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Immersive Circular Gallery Section */}
                <section className="carousel-section w-full flex flex-col items-center border-t border-[rgba(144,26,23,0.12)] pt-16">
                    {/* Full-width Gallery Wrapper floating directly over background */}
                    <div className="w-full h-[55vh] min-h-[480px] max-h-[700px] relative overflow-hidden">
                        <CircularGallery 
                            bend={1.8} 
                            textColor="#ffffff" 
                            borderRadius={0.06}
                            scrollSpeed={2.2}
                            scrollEase={0.06}
                            padding={3.2}
                            cardWidth={800}
                            cardHeight={1000}
                            items={[
                                { image: '/images/circular-gallery/1.webp', text: 'Urbantrop' },
                                { image: '/images/circular-gallery/1.1.webp', text: 'Architecture' },
                                { image: '/images/circular-gallery/2.1.webp', text: 'Interiors' },
                                { image: '/images/circular-gallery/3.3.webp', text: 'Design' },
                                { image: '/images/circular-gallery/6.webp', text: 'Spaces' },
                                { image: '/images/circular-gallery/9.1.webp', text: 'Living' },
                                { image: '/images/circular-gallery/14.2.webp', text: 'Timeless' },
                                { image: '/images/circular-gallery/DSC01742.webp', text: 'Details' },
                                { image: '/images/circular-gallery/DSC01872.webp', text: 'Form' },
                                { image: '/images/circular-gallery/IMG_20250116_231224_185.webp', text: 'Function' },
                                { image: '/images/circular-gallery/KOMA0350.webp', text: 'Context' },
                                { image: '/images/circular-gallery/KOMA0358.webp', text: 'Light' },
                                { image: '/images/circular-gallery/_DSC7115.webp', text: 'Material' },
                                { image: '/images/circular-gallery/_DSC7253.webp', text: 'Texture' },
                                { image: '/images/circular-gallery/_DSC7278.webp', text: 'Balance' },
                                { image: '/images/circular-gallery/_DSC7340.webp', text: 'Harmony' },
                                { image: '/images/circular-gallery/_DSC7374.webp', text: 'Vision' },
                                { image: '/images/circular-gallery/htthn.webp', text: 'Scale' },
                                { image: '/images/circular-gallery/rehth.webp', text: 'Proportion' }
                            ]}
                        />
                    </div>

                </section>

                {/* Centered Footer & Quote Section */}
                <section className="w-full min-h-[70vh] flex flex-col justify-between items-center pb-10 pt-[15vh]">
                    <div className="flex-grow flex flex-col items-center justify-center text-center px-6 mt-10">
                        <blockquote className="text-[1.4rem] md:text-[1.8rem] font-light italic leading-relaxed text-[var(--text-primary)] font-serif max-w-[700px] mb-4">
                            "Architecture should speak of its time and place, but yearn for timelessness."
                        </blockquote>
                        <cite className="text-[0.95rem] tracking-[0.2em] font-medium text-[var(--text-secondary)] not-italic uppercase mb-16">
                            — Frank Gehry
                        </cite>
                        <Link href="/contact" style={{ textDecoration: 'none' }}>
                            <h2 className="footer-title">Let&apos;s Design.</h2>
                        </Link>
                    </div>

                    <footer className="px-4 md:px-[8vw] max-w-[1400px] mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-5 pt-16 mt-24 border-t border-[rgba(144,26,23,0.06)]">
                        <div className="text-[0.8rem] opacity-40 tracking-wider order-2 md:order-1">
                            © 2023 URBANTROP ARCHITECTURE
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
                    </footer>
                </section>
            </main>
        </div>
    );
}
