"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

export default function Contact() {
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
        const tl = gsap.timeline();
        
        tl.from('.contact-title .word', { y: '110%', duration: 1, stagger: 0.1, ease: 'power4.out', delay: 0.2 })
          .from('.contact-info', { opacity: 0, y: 30, duration: 1, ease: 'power2.out' }, "-=0.5");
    }, { scope: container });

    return (
        <div ref={container} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            {/* Background Noise */}
            <div className="noise-overlay"></div>

            {/* Global Navbar */}
            <Navbar />

            <main style={{ paddingTop: '20vh', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <section className="w-full flex-grow flex items-center justify-center px-4 md:px-[8vw] max-w-[1400px] mx-auto">
                    <div className="w-full grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 md:gap-20 items-center" style={{ zIndex: 1 }}>
                        <div className="flex flex-col items-center md:items-start text-center md:text-left justify-center w-full pl-8 md:pl-16 pr-8 md:pr-0">
                            <h1 className="hero-title contact-title" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)', lineHeight: 1.05, marginBottom: 0 }}>
                                <span className="line"><span className="word">Let's</span></span>
                                <span className="line"><span className="word">Collaborate.</span></span>
                            </h1>
                        </div>
                        
                        <div className="contact-info flex flex-col gap-8 items-center md:items-start text-center md:text-left justify-center pr-8 md:pr-16 pl-8 md:pl-0">
                            <div>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>General Inquiries</p>
                                <a href="mailto:nihal@urbantroparchitecture.com" className="footer-email">nihal@urbantroparchitecture.com</a>
                            </div>

                            <div>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Careers</p>
                                <a href="mailto:careers@urbantroparchitecture.com" className="footer-email">careers@urbantroparchitecture.com</a>
                            </div>

                            <div style={{ lineHeight: 1.8 }}>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Direct Line</p>
                                <a href="tel:+916283506040" className="footer-email" style={{ paddingBottom: 0 }}>
                                    +91 6283506040
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                <footer className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-[rgba(144,26,23,0.06)] pt-6 pb-6 px-4 md:px-[8vw] mt-16">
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
            </main>
        </div>
    );
}
