"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";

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
        <div ref={container}>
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
                transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.5 }}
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
                    <Link href="/#projects" className="nav-link">Projects</Link>
                    <Link href="/#services" className="nav-link">Services</Link>
                    <Link href="/contact" className="nav-link">Contacts</Link>
                </div>
            </motion.nav>

            <main>
                <section className="hero" style={{ flexDirection: 'column', justifyContent: 'center' }}>
                    
                    <div className="hero-content" style={{ zIndex: 1 }}>
                        <h1 className="hero-title contact-title" style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)', marginBottom: '3rem' }}>
                            <span className="line"><span className="word">Let's</span></span>
                            <span className="line"><span className="word">Collaborate.</span></span>
                        </h1>
                        
                        <div className="contact-info" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
                            <div style={{ textAlign: 'center' }}>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>General Inquiries</p>
                                <a href="mailto:urbantroparchitects@gmail.com" className="footer-email">urbantroparchitects@gmail.com</a>
                            </div>

                            <div style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.8 }}>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Direct Line</p>
                                <a href="tel:+917356518438" className="footer-email" style={{ paddingBottom: 0 }}>
                                    +91 7356518438
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}
