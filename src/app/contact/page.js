"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";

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
                <section className="w-full flex-grow flex items-center justify-center">
                    <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 xl:px-28">
                        <div
                          className="w-full max-w-[1400px] mx-auto flex flex-col items-center justify-center text-center px-6 md:px-12"
                          style={{
                            zIndex: 1,
                            transform: "translateY(-50px)",
                          }}
                        >
                            <div className="flex flex-col items-center text-center w-full">
                                <h1 className="hero-title contact-title" style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5.5rem)', lineHeight: 1.05, marginBottom: 0 }}>
                                    <span className="line block"><span className="word">Let&apos;s</span></span>
                                    <span className="line block"><span className="word">Collaborate.</span></span>
                                </h1>
                            </div>
                        
                        <div className="contact-info flex flex-col gap-6 items-center text-center w-full mt-8 md:mt-10">
                            <div>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Any Enquiries ?</p>
                                <a href="mailto:urbantroparchitecture@gmail.com" className="footer-email">urbantroparchitecture@gmail.com</a>
                            </div>

                            <div>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>For Careers</p>
                                <a href="mailto:careers@urbantroparchitecture.com" className="footer-email">careers@urbantroparchitecture.com</a>
                            </div>

                            <div style={{ lineHeight: 1.8 }}>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Direct Line</p>
                                <a href="tel:+916238506040" className="footer-email" style={{ paddingBottom: 0 }}>
                                    +91 6238 50 60 40
                                </a>
                            </div>
                        </div>
                    </div>
                    </div>
                </section>
            </main>

            {/* Global Footer */}
            <Footer hideTitle={true} />
        </div>
    );
}
