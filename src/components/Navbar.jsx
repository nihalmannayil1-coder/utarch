"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth >= 768) {
                setMenuOpen(false); // Close menu if resized to desktop
            }
        };

        // Initial checks
        handleScroll();
        checkMobile();

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', checkMobile);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [menuOpen]);

    const navLinks = [
        { name: "Home", path: "/#hero" },
        { name: "About", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "Services", path: "/services" },
        { name: "Contacts", path: "/contact" },
    ];

    return (
        <>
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
                    x: { type: "spring", stiffness: 60, damping: 20, delay: 0.2 },
                    opacity: { delay: 0.2 },
                    width: { type: "spring", stiffness: 60, damping: 20 }
                }}
            >
                <Link href="/#hero" style={{ textDecoration: 'none', color: 'inherit' }} onClick={() => setMenuOpen(false)}>
                    <div className="logo">
                        <span className="logo-brand" style={{ color: 'var(--text-primary)' }}>urbantrop</span>
                        <span className="logo-sub" style={{ color: 'var(--text-primary)' }}>architecture.</span>
                    </div>
                </Link>

                {/* Desktop Nav Links */}
                {!isMobile && (
                    <div className="nav-links">
                        {navLinks.map((link) => (
                            <Link key={link.name} href={link.path} className="nav-link">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}

                {/* Mobile Hamburger Button */}
                {isMobile && (
                    <button 
                        className="hamburger-btn"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <div className={`hamburger-line ${menuOpen ? "open-1" : ""}`} />
                        <div className={`hamburger-line ${menuOpen ? "open-2" : ""}`} />
                    </button>
                )}
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {menuOpen && isMobile && (
                    <motion.div 
                        className="mobile-menu-overlay"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <div className="mobile-menu-links">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * i + 0.1 }}
                                >
                                    <Link 
                                        href={link.path} 
                                        className="mobile-nav-link"
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
