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
import Footer from "@/components/Footer";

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
            </main>
            <Footer />
        </div>
    );
}
