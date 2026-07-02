"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

gsap.registerPlugin(ScrollTrigger);

// ScrollReveal helper component declared at module level to prevent re-creation during renders
function ScrollReveal({ children }) {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        const current = domRef.current;
        if (current) {
            observer.observe(current);
        }
        
        return () => {
            if (current) {
                observer.unobserve(current);
            }
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`scroll-reveal-container ${isVisible ? 'scroll-reveal-active' : ''}`}
        >
            {children}
        </div>
    );
}

export default function ProjectsPage() {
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

    const projects = [
{
            id: 'vm-tower',
            title: 'VM Tower',
            concept: 'VM Tower represents a seamless synthesis of contemporary architectural design and functional versatility.',
            meta: 'Mixed-Use Commercial',
            img: '/images/vm-tower/_DSC7115.webp'
        },
        {
            id: 'box-house',
            title: 'Box House',
            concept: 'A contemporary composition of intersecting cubic volumes playing with light, transparency, and geometric purity.',
            meta: 'Residential',
            img: '/images/box-house/KOMA0350.webp'
        },
        {
            id: 'komachi-park',
            title: 'Komachi Park',
            concept: 'Komachi Park is a large cultural and ecological project that brings together creative spaces, learning areas, and hospitality in one vibrant destination.',
            meta: 'Hospitality & Master Planning',
            img: '/images/komachi-park/PHOTO 1.webp'
        },
        {
            id: 'vihaara',
            title: 'Vihaara',
            concept: 'Vihaara—meaning a place of relaxation and quiet refuge—reimagines traditional tropical vernacular architecture through a minimalist, modernist lens.',
            meta: 'Residential & Interior',
            img: '/images/vihaara/1.webp'
        },
        {
            id: 'aaram',
            title: 'Aaram',
            concept: 'Aaram is envisioned as more than a house—it is a slow, breathing habitat where architecture dissolves into landscape, and time softens its pace.',
            meta: 'Residential',
            img: '/images/aaram/1.webp'
        },
        {
            id: 'evara',
            title: 'Evara',
            concept: 'Evara is a contemporary residential project that strikes a delicate balance between stark modernist geometry and warm, earthy tropicalism.',
            meta: 'Residential & Interior',
            img: '/images/evara/DSC01740.webp'
        },
        {
            id: 'the-overhang',
            title: 'The Overhang',
            concept: 'The Overhang is a calm, modern home that blends simple design with lush greenery, featuring a clean, box-like upper floor overhang.',
            meta: 'Residential & Interior',
            img: '/images/the-overhang/1.webp'
        },
        {
            id: 'ash-house',
            title: 'Ash House',
            concept: 'The Ash House is a contemporary residence that reinterprets traditional vernacular architecture through a minimalist lens. Defined by a striking contrast of a monolithic grey upper volume and an exposed red-brick base, the design balances raw architectural expression with lush greenery.',
            meta: 'Residential Architecture',
            img: '/images/ash-house/1.webp'
        },
        {
            id: 'club-house',
            title: 'Cube House',
            concept: 'CUBE HOUSE is a contemporary residence designed around a series of simple, interlocking geometric forms. Defined by its clean white exterior and minimalist aesthetic, the design creates a striking visual identity through the stacking and shifting of cubic volumes. This arrangement enhances the play of light and shadow, giving the home a balanced sense of depth, simplicity, and architectural elegance.',
            meta: 'Residential Architecture',
            img: '/images/club-house/1.webp'
        },
        {
            id: 'illam',
            title: 'Illam',
            concept: 'Project "Illam" is a masterclass in adapting traditional regional architecture for a contemporary lifestyle. Rooted deeply in cultural heritage, this expansive residence balances the earthy, timeless elegance of classic vernacular design with the functional clarity of modern living. Set against a backdrop of rich, manicured landscaping, the home stands as a proud homage to local craftsmanship.',
            meta: 'Residential Architecture',
            img: '/images/illam/1.webp'
        },
        {
            id: 'maison-blanche',
            title: 'Maison Blanche',
            concept: 'Maison Blanche is a modern classical residence that combines timeless elegance with contemporary living. Defined by its clean white façade, balanced proportions, decorative detailing, and expansive glazing, the design creates a bright and welcoming atmosphere. Thoughtfully integrated with landscaped surroundings, the residence offers a refined architectural expression that emphasizes comfort, sophistication, and a strong connection between indoor and outdoor spaces.',
            meta: 'Residential Architecture',
            img: '/images/maison-blanche/1.webp'
        },
        {
            id: 'masjid',
            title: 'Palakkad Kizhake Jumah Masjid',
            concept: 'The architectural concept centers on the interplay of purity, light, and geometry. The design utilizes a bold circular footprint for the main prayer hall, symbolizing eternity and spiritual focus. By juxtaposing stark, white contemporary massing with classical Islamic elements—such as pointed arches and grand ribbed domes—the design bridges historical reverence with future-forward aesthetics.',
            meta: 'Religious Architecture',
            img: '/images/masjid/1.webp'
        },
        {
            id: 'mewa',
            title: 'Mewa',
            concept: 'Located in Kerala, this proposed mixed-use development, seamlessly blends premium residential and commercial spaces. The contemporary design features exposed concrete, dark grey panels, and black metal accents, creating a clean and modern aesthetic. Deep recessed balconies provide passive shading while enhancing views, making the building well-suited to Kerala’s tropical climate.',
            meta: 'Mixed Use',
            img: '/images/mewa/1.webp'
        },
        {
            id: 'siraj-residence',
            title: 'Sand & Slit',
            concept: 'The residence is defined by its striking, monolithic upper volume clad in a warm, sandy-toned stone that mirrors the regional desert landscape. This geometric block features a dramatic cantilever, which cleverly serves a dual purpose: maximizing the internal footprint of the upper level while providing a natural, shaded carport below.',
            meta: 'Residential',
            img: '/images/siraj-residence/1.webp'
        },
        {
            id: 'the-grid',
            title: 'The Grid',
            concept: 'The Grid is a contemporary residential development designed to explore the intersection of structural modularity and climate-responsive living. The project’s core philosophy is anchored in a rigorous, geometric grid that organizes the primary facade into distinct, readable volumes. By extruding these white, cuboid frames, the architecture creates deep, sheltered balcony spaces that extend the interior living environment outward while providing essential solar shading for the residents.',
            meta: 'Apartment',
            img: '/images/the-grid/1.webp'
        },
        {
            id: 'the-ivory-arches',
            title: 'The Ivory Arches',
            concept: 'The Ivory Arches is a luxury residential enclave that seamlessly merges the grandeur of neoclassical architecture with the clean lines of contemporary design. Nestled within a dynamic, sloping terrain, this bespoke collection of luxury villas is designed to offer an elevated lifestyle, characterized by timeless elegance, sophisticated detailing, and an intimate connection to its environment.',
            meta: 'Residential Master Plan / Urban Villa',
            img: '/images/the-ivory-arches/1.webp'
        },
        {
            id: 'the-retreat-house',
            title: 'The Retreat House',
            concept: 'The Retreat House is a contemporary tropical residence designed as a calm sanctuary that reconnects everyday living with nature. Blending clean modern lines with tropical architectural elements, the home features pitched roofs, deep overhangs, shaded semi-open spaces, and a warm natural material palette.',
            meta: 'Residential Architecture',
            img: '/images/the-retreat-house/1.webp'
        },
        {
            id: 'verandah',
            title: 'Verandah',
            concept: 'VERANDAH is a celebration of transitional spaces, reimagining traditional tropical vernacular architecture through a refined, contemporary lens. The project draws heavy inspiration from kerala vernacular homes, prioritizing a seamless connection with nature, microclimate management, and cultural rootedness. The design centers around the namesake element—the veranda—acting as a buffer zone that blurs the line between the rich landscape and the intimate interiors.',
            meta: 'Residential Architecture',
            img: '/images/verandah/1.webp'
        },
        {
            id: 'vilakumadathil-enclave',
            title: 'Vilakkumadathil Enclave',
            concept: 'Vilakkumadathil Enclave is a thoughtfully designed residential community that harmonizes modern architectural sensibilities with tropical design principles. Situated on a contoured site, the master plan embraces the natural topography by stepping the villas down the sloping terrain, creating a dynamic and visually engaging linear profile. The project offers a serene, secure, and climate-responsive living environment surrounded by lush greenery.',
            meta: 'Residential / Gated Villa Community',
            img: '/images/vilakumadathil-enclave/1.webp'
        },
        {
            id: 'white-field-homes',
            title: 'White Field Home\'s',
            concept: 'White Field Homes is an exclusive enclave of eight independent villas characterized by bold geometric forms and biophilic design. By integrating lush greenery directly into the building’s facade and utilizing a rich palette of wood, stone, and glass, the project creates a sophisticated retreat from the urban bustle. Each unit is a balance of private luxury and open, light-filled architecture, designed for the modern family that values both style and sustainability.',
            meta: 'Residential / Gated Villa Community',
            img: '/images/white-field-homes/1.webp'
        }
    ];

    useGSAP(() => {
        const isMobileView = window.innerWidth < 768;
        
        if (isMobileView) {
            const cards = gsap.utils.toArray('.project-card-wrapper');
            cards.forEach((card, index) => {
                if (index === 0) {
                    // Hero card animation - fade in immediately on load
                    gsap.from(card, {
                        opacity: 0,
                        duration: 1.8,
                        ease: 'power2.out',
                        delay: 0.1
                    });
                } else {
                    // Subsequent cards trigger on scroll
                    gsap.from(card, {
                        scrollTrigger: {
                            trigger: card,
                            start: "top bottom-=50",
                            toggleActions: "play none none reverse"
                        },
                        y: 60,
                        opacity: 0,
                        duration: 1.2,
                        ease: 'power3.out'
                    });
                }
            });
        } else {
            // Original desktop animation
            gsap.from('.project-card-wrapper', {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.2
            });
        }
    }, { scope: container });

    return (
        <div ref={container} style={{ minHeight: "100vh", position: "relative" }}>
            {/* Background Noise */}
            <div className="noise-overlay"></div>

            {/* Custom Premium Styles for Architecture Portfolio Interaction */}
            <style dangerouslySetInnerHTML={{ __html: `
                .custom-project-card {
                    transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
                    will-change: transform;
                }
                .custom-project-card:hover {
                    transform: translateY(-5px);
                }
                .custom-project-img {
                    transition: transform 900ms cubic-bezier(0.22, 1, 0.36, 1) !important;
                    will-change: transform;
                    transform: scale(1) translate3d(0, 0, 0);
                }
                .custom-project-card:hover .custom-project-img {
                    transform: scale(1.05) translate3d(0, 0, 0);
                }
                .project-title-arrow {
                    position: absolute;
                    left: 100%;
                    margin-left: 0.4rem;
                    opacity: 0;
                    transform: translateX(-6px);
                    transition: opacity 400ms cubic-bezier(0.22, 1, 0.36, 1), transform 400ms cubic-bezier(0.22, 1, 0.36, 1);
                    font-weight: 300;
                }
                .custom-project-card:hover .project-title-arrow {
                    opacity: 1;
                    transform: translateX(0);
                }

                /* --- MOBILE-ONLY PREMIUM REDESIGN --- */
                @media (max-width: 768px) {
                    .portfolio-container {
                        padding-left: 0 !important;
                        padding-right: 0 !important;
                    }
                    .portfolio-grid {
                        gap: 5rem !important; /* Generous white space */
                        display: flex;
                        flex-direction: column;
                    }
                    .custom-project-card {
                        margin-bottom: 2rem;
                    }
                    /* Subtle zoom on tap for mobile */

                    .mobile-img-container {
                        border-radius: 16px !important;
                        aspect-ratio: 4/5 !important; /* More cinematic vertical ratio */
                        margin-left: 1.25rem;
                        margin-right: 1.25rem;
                        width: calc(100% - 2.5rem) !important;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
                    }
                    .mobile-img-container::after {
                        content: "";
                        position: absolute;
                        top: 0; left: 0; right: 0; bottom: 0;
                        background: linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.65) 100%);
                        z-index: 10;
                        pointer-events: none;
                        border-radius: 16px;
                    }
                    .mobile-text-overlay {
                        display: flex !important;
                        position: absolute;
                        top: 0;
                        left: 0;
                        right: 0;
                        bottom: 0;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        z-index: 20;
                        text-align: center;
                        padding: 2rem;
                    }
                    .mobile-title {
                        color: #ffffff;
                        text-transform: uppercase;
                        font-weight: 300;
                        letter-spacing: 0.25em;
                        font-size: 1.6rem;
                        margin-bottom: 0.75rem;
                        text-shadow: 0 4px 12px rgba(0,0,0,0.4);
                        line-height: 1.2;
                    }
                    .mobile-category {
                        color: rgba(255,255,255,0.75);
                        font-size: 0.75rem;
                        letter-spacing: 0.2em;
                        text-transform: uppercase;
                        font-weight: 400;
                    }
                    .desktop-title-meta {
                        display: none !important;
                    }
                    .desktop-concept {
                        padding: 0 1.5rem;
                        text-align: center;
                        margin-top: 1rem !important;
                    }
                    /* Subtle zoom on tap for mobile */
                    .custom-project-card:active .custom-project-img {
                        transform: scale(1.05) translate3d(0, 0, 0);
                    }
                }
                @media (min-width: 769px) {
                    .mobile-text-overlay {
                        display: none !important;
                    }
                }
            `}} />

            {/* Global Navbar */}
            <Navbar />

            <main style={{ paddingTop: '15vh' }} className="w-full flex flex-col items-center">
                {/* Portfolio Grid */}
                <div className="portfolio-container w-[90%] max-w-[1400px] mx-auto pb-24 md:pb-[15vh] mt-10 md:mt-0">
                    <div className="portfolio-grid flex flex-wrap justify-center gap-y-16 md:gap-y-20 gap-x-6 md:gap-x-8 w-full items-start">
                        {projects.map((project) => {
                            return (
                                <div className="project-card-wrapper w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)]" key={project.id}>
                                    <Link 
                                        href={`/projects/${project.id}`} 
                                        className="custom-project-card flex flex-col w-full group no-underline cursor-pointer p-2 md:p-4 hover:bg-[rgba(144,26,23,0.02)] rounded-2xl transition-all duration-500"
                                    >
                                        {/* Bulletproof 16:10 Aspect Ratio Container */}
                                        <div className="w-full relative overflow-hidden rounded-xl bg-[rgba(144,26,23,0.02)] mb-2 mobile-img-container" style={{ paddingTop: '62.5%' }}>
                                            <Image 
                                                src={project.img} 
                                                alt={project.title} 
                                                fill 
                                                quality={100}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" 
                                                style={{ 
                                                    objectFit: 'cover',
                                                    position: 'absolute',
                                                    top: 0,
                                                    left: 0,
                                                    width: '100%',
                                                    height: '100%'
                                                }} 
                                                className="custom-project-img"
                                            />
                                            <div className="mobile-text-overlay hidden">
                                                <h2 className="mobile-title">{project.title}</h2>
                                                <span className="mobile-category">{project.meta}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-center text-center gap-3 mt-6">
                                            <div className="desktop-title-meta flex flex-col items-center text-center gap-2">
                                                <h2 className="text-[1.3rem] font-medium text-[var(--text-primary)] uppercase tracking-wide transition-colors duration-300 relative inline-flex items-center justify-center">
                                                    {project.title}
                                                    <span className="project-title-arrow">→</span>
                                                </h2>
                                                <span className="text-[0.9rem] font-light text-[var(--text-secondary)] uppercase tracking-wider opacity-80">
                                                    {project.meta}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <footer className="footer" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '10vh', paddingBottom: '4vh', height: '70vh' }}>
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
