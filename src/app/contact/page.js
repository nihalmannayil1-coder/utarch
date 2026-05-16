"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";

export default function Contact() {
    const container = useRef(null);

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
                className="navbar"
                initial={{ x: "-150vw", opacity: 0 }}
                animate={{ x: "-50%", opacity: 1 }}
                transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.5 }}
            >
                <Link href="/#hero" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <div className="logo" style={{ textTransform: 'lowercase' }}>
                        <span style={{ fontSize: '1.4em', fontWeight: 500, display: 'block', marginBottom: '-0.1em' }}>urbantrop</span>
                        architecture.
                    </div>
                </Link>
                <div className="nav-links">
                    <Link href="/#hero" className="nav-link">Home</Link>
                    <Link href="/#studio" className="nav-link">Studio</Link>
                    <Link href="/contact" className="nav-link">Contact</Link>
                </div>
            </motion.nav>

            <main>
                <section className="hero" style={{ flexDirection: 'column', justifyContent: 'center' }}>
                    
                    <div className="hero-content" style={{ zIndex: 1 }}>
                        <h1 className="hero-title contact-title" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)', marginBottom: '3rem' }}>
                            <span className="line"><span className="word">Let's</span></span>
                            <span className="line"><span className="word">Collaborate.</span></span>
                        </h1>
                        
                        <div className="contact-info" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
                            <div>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>General Inquiries</p>
                                <a href="mailto:urbantroparchitects@gmail.com" className="footer-email" style={{ fontSize: '1.2rem' }}>urbantroparchitects@gmail.com</a>
                            </div>

                            <div style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--text-secondary)', fontWeight: 300, lineHeight: 1.8 }}>
                                <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem', marginBottom: '0.5rem' }}>Direct Line</p>
                                <a href="tel:+917356518438" className="footer-email" style={{ fontSize: '1.2rem', paddingBottom: 0 }}>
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
