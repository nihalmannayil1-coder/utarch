"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// ScrollReveal helper component declared at module level to prevent re-creation during renders
function ScrollReveal({ children }) {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = React.useRef();

    React.useEffect(() => {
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

export default function CategoryPage({ params }) {
    const { category } = React.use(params);
    const carouselRef = React.useRef(null);
    const [currentSlide, setCurrentSlide] = React.useState(1);
    
    // Interactive gallery state
    const [activeImage, setActiveImage] = React.useState(null);
    const [isTransitioning, setIsTransitioning] = React.useState(false);

    // Reset active image when category changes
    React.useEffect(() => {
        setActiveImage(null);
    }, [category]);

    const handleScroll = () => {
        if (carouselRef.current && window.innerWidth < 768) {
            const { scrollLeft, clientWidth } = carouselRef.current;
            const children = Array.from(carouselRef.current.children);
            let closestIndex = 0;
            let minDistance = Infinity;
            const center = scrollLeft + clientWidth / 2;
            
            children.forEach((child, index) => {
                const childCenter = child.offsetLeft + child.offsetWidth / 2 - carouselRef.current.offsetLeft;
                const distance = Math.abs(center - childCenter);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIndex = index;
                }
            });
            setCurrentSlide(closestIndex + 1);
        }
    };

    const projectData = {
        'aaram': {
            title: 'Aaram',
            concept: 'Aaram is envisioned as more than a house—it is a slow, breathing habitat where architecture dissolves into landscape, and time softens its pace. Rooted in the cultural memory of Kerala’s domestic spaces, the residence reinterprets tradition through a contemporary lens, crafting a home that feels both timeless and quietly modern.',
            meta: 'Residential • Completed',
            specs: {
                'Project Type': 'Residential',
                'Status': 'Completed',
                'Location': 'Pandikad, Kerala',
                'Area': '4000 Sqft'
            },
            img: '/images/aaram/1.webp',
            gallery: [
                '/images/aaram/1.webp',
                '/images/aaram/2.webp',
                '/images/aaram/3.3.webp',
                '/images/aaram/4.webp',
                '/images/aaram/5.webp',
                '/images/aaram/6.webp',
                '/images/aaram/8.webp',
                '/images/aaram/9.1.webp',
                '/images/aaram/entry.webp',
                '/images/aaram/storey 7.webp'
            ]
        },
        'box-house': {
            title: 'Box House',
            concept: 'The Box House is a contemporary residential project characterized by its striking composition of intersecting cubic volumes. Set against a lush backdrop, the exterior features a stark white color palette that emphasizes the clean lines and geometric purity of the structure. The design effectively plays with light, transparency, and solid forms to create a highly modern aesthetic.',
            meta: 'Residential • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Completed',
                'Location': 'Manjeri, Kerala',
                'Area': '2920 Sqft'
            },
            img: '/images/box-house/KOMA0350.webp',
            gallery: [
                '/images/box-house/KOMA0346.webp',
                '/images/box-house/KOMA0350.webp',
                '/images/box-house/KOMA0358.webp',
                '/images/box-house/KOMA0376.webp',
                '/images/box-house/KOMA0382.webp',
                '/images/box-house/KOMA0384.webp',
                '/images/box-house/KOMA0390.webp'
            ]
        },
        'evara': {
            title: 'Evara',
            concept: 'Evara is a contemporary residential project that strikes a delicate balance between stark modernist geometry and warm, earthy tropicalism. Designed to be a serene sanctuary, the home embraces a seamless indoor-outdoor living experience. The architectural narrative is driven by clean lines, abundant natural light, and a rich, tactile material palette that invites nature directly into the daily lives of its residents.',
            meta: 'Residential & Interior • Completed',
            specs: {
                'Project Type': 'Residential Architecture & Interior Design',
                'Status': 'Completed',
                'Location': 'Manjeri, Kerala',
                'Area': '3100 Sqft'
            },
            img: '/images/evara/DSC01740.webp',
            gallery: [
                '/images/evara/DSC01740.webp',
                '/images/evara/DSC01742.webp',
                '/images/evara/DSC01751.webp',
                '/images/evara/DSC01760.webp',
                '/images/evara/DSC01777.webp',
                '/images/evara/DSC01779.webp',
                '/images/evara/DSC01790.webp',
                '/images/evara/DSC01799.webp',
                '/images/evara/DSC01845 (1).webp',
                '/images/evara/DSC01870.webp',
                '/images/evara/DSC01872.webp',
                '/images/evara/DSC01874.webp',
                '/images/evara/DSC01879.webp',
                '/images/evara/DSC01881.webp',
                '/images/evara/DSC01892.webp',
                '/images/evara/DSC01896.webp',
                '/images/evara/DSC01901.webp',
                '/images/evara/DSC01907.webp',
                '/images/evara/DSC01909.webp',
                '/images/evara/DSC01910.webp',
                '/images/evara/DSC01914.webp',
                '/images/evara/IMG_20250116_231224_185.webp',
                '/images/evara/IMG_20250116_231224_218.webp',
                '/images/evara/IMG_20250116_231254_260.webp',
                '/images/evara/IMG_20250116_231254_561.webp',
                '/images/evara/IMG_20250116_231304_584.webp',
                '/images/evara/IMG_20250116_231305_035.webp'
            ]
        },
        'komachi-park': {
            title: 'Komachi Park',
            concept: 'Komachi Park is a large cultural and ecological project that brings together creative spaces, learning areas, and hospitality in one vibrant destination. The design is focused on building a strong community connection while respecting nature, using well-planned zones and photographic scenery and distinctive architectural elements.',
            meta: 'Hospitality & Master Planning • Completed',
            specs: {
                'Project Type': 'Master Planning / Hospitality',
                'Status': 'Completed',
                'Location': 'Wayanad, Kerala',
                'Area': '4.5 Acre'
            },
            img: '/images/komachi-park/PHOTO 1.webp',
            gallery: [
                '/images/komachi-park/PHOTO 1.webp',
                '/images/komachi-park/MASTER PLAN.webp'
            ]
        },
        'project-180': {
            title: 'Project 180°',
            concept: 'Project 180° is a boutique grooming space that blends minimalist sophistication with a refined spatial experience. The design contrasts raw concrete-finish walls with the warmth of a timber vanity, creating a balanced and tactile environment. A linear ceiling light enhances depth and functionality, while clean joinery is softened by an arched portal that defines spatial flow. The result is a premium interior that fuses industrial textures with elegant minimalism.',
            meta: 'Retail & Boutique • Completed',
            specs: {
                'Project Type': 'Retail & Boutique Architecture',
                'Status': 'Completed',
                'Location': 'Pandikad, Kerala',
                'Area': '300 Sqft'
            },
            img: '/images/project-180/1.webp',
            gallery: [
                '/images/project-180/1.webp',
                '/images/project-180/2.webp',
                '/images/project-180/3.webp'
            ]
        },
        'the-overhang': {
            title: 'The Overhang',
            concept: 'The Overhang is a calm, modern home that blends simple design with lush greenery. It’s created as a peaceful space where the indoors and outdoors feel connected. The house features a clean, box-like upper floor that extends outward, creating a striking overhang. The ground level is kept open and light, reducing the building’s impact on the site. The white exterior highlights the greenery around it, while deep balconies provide shade and keep the interiors cool. Plants play a big role in the design: creepers hang down from the roof, covering parts of the building like a natural curtain. This adds beauty, improves privacy, reduces heat, and creates soft, moving shadows inside the home.',
            meta: 'Residential & Interior • Completed',
            specs: {
                'Project Type': 'Residential Architecture & Interior Design',
                'Status': 'Completed',
                'Location': 'Manjeri, Kerala',
                'Area': '4000 Sqft'
            },
            img: '/images/the-overhang/1.webp',
            gallery: [
                '/images/the-overhang/1.webp',
                '/images/the-overhang/1.1.webp',
                '/images/the-overhang/1.3.webp',
                '/images/the-overhang/2.webp',
                '/images/the-overhang/2.1.webp',
                '/images/the-overhang/3.webp',
                '/images/the-overhang/4.webp',
                '/images/the-overhang/4.1.webp',
                '/images/the-overhang/5.webp',
                '/images/the-overhang/6.webp',
                '/images/the-overhang/7.webp',
                '/images/the-overhang/8.webp',
                '/images/the-overhang/8.1.webp',
                '/images/the-overhang/9.webp',
                '/images/the-overhang/9.1.webp'
            ]
        },
        'vm-tower': {
            title: 'VM Tower',
            concept: 'VM Tower represents a seamless synthesis of contemporary architectural design and functional versatility. Conceived as a premier mixed-use development, the project successfully bridges the gap between dynamic commercial enterprise and tranquil residential living. Set against a lush, tropical backdrop, the building stands as a modern landmark that prioritizes both aesthetic elegance and everyday utility.',
            meta: 'Mixed-Use Commercial • Completed',
            specs: {
                'Project Type': 'Mixed-Use (Commercial & Residential)',
                'Status': 'Completed',
                'Location': 'Manjeri, Kerala',
                'Area': '8000 Sqft'
            },
            img: '/images/vm-tower/_DSC7115.webp',
            gallery: [
                '/images/vm-tower/_DSC7112.webp',
                '/images/vm-tower/_DSC7115.webp',
                '/images/vm-tower/_DSC7118.webp',
                '/images/vm-tower/_DSC7127.webp',
                '/images/vm-tower/_DSC7142.webp',
                '/images/vm-tower/_DSC7148.webp',
                '/images/vm-tower/_DSC7149.webp',
                '/images/vm-tower/_DSC7161.webp',
                '/images/vm-tower/_DSC7162.webp',
                '/images/vm-tower/_DSC7169.webp',
                '/images/vm-tower/_DSC7179.webp',
                '/images/vm-tower/_DSC7208.webp',
                '/images/vm-tower/_DSC7215.webp',
                '/images/vm-tower/_DSC7253.webp',
                '/images/vm-tower/_DSC7257.webp',
                '/images/vm-tower/_DSC7261.webp',
                '/images/vm-tower/_DSC7265.webp',
                '/images/vm-tower/_DSC7270.webp',
                '/images/vm-tower/_DSC7273.webp',
                '/images/vm-tower/_DSC7278.webp',
                '/images/vm-tower/_DSC7297.webp',
                '/images/vm-tower/_DSC7308.webp',
                '/images/vm-tower/_DSC7310.webp',
                '/images/vm-tower/_DSC7340.webp',
                '/images/vm-tower/_DSC7363.webp',
                '/images/vm-tower/_DSC7365.webp',
                '/images/vm-tower/_DSC7367.webp',
                '/images/vm-tower/_DSC7370.webp',
                '/images/vm-tower/_DSC7374.webp',
                '/images/vm-tower/_DSC7376.webp'
            ]
        },
        'vihaara': {
            title: 'Vihaara',
            concept: 'Vihaara—meaning a place of relaxation and quiet refuge—is a contemporary residential project that reimagines traditional tropical vernacular architecture through a minimalist, modernist lens. Designed to "breathe," the residence establishes a seamless dialogue between built form and nature, balancing raw tactile materials with light, airy volumes. Inside, Vihaara unfolds as an open-plan, multi-level sanctuary where the boundaries between indoors and outdoors are intentionally blurred.',
            meta: 'Residential & Interior • Completed',
            specs: {
                'Project Type': 'Residential Architecture & Interior Design',
                'Status': 'Completed',
                'Location': 'Manjeri, Kerala',
                'Area': '2500 Sqft'
            },
            img: '/images/vihaara/1.webp',
            gallery: [
                '/images/vihaara/1.webp',
                '/images/vihaara/2.webp',
                '/images/vihaara/2.1.webp',
                '/images/vihaara/3.webp',
                '/images/vihaara/3.1.webp',
                '/images/vihaara/4.webp',
                '/images/vihaara/4.1.webp',
                '/images/vihaara/5.webp',
                '/images/vihaara/5.1.webp',
                '/images/vihaara/6.webp',
                '/images/vihaara/7.webp',
                '/images/vihaara/8.webp',
                '/images/vihaara/9.webp',
                '/images/vihaara/ggn.webp',
                '/images/vihaara/htthn.webp',
                '/images/vihaara/rehth.webp'
            ]
        }
    };

    const data = projectData[category];

    const handleThumbnailClick = (imgSrc) => {
        // Only run on mobile as requested
        if (window.innerWidth >= 768) return;
        
        const currentActive = activeImage || data?.img;
        if (imgSrc === currentActive || isTransitioning) return;
        
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveImage(imgSrc);
            setIsTransitioning(false);
        }, 300);
    };

    if (!data) {
        notFound();
    }

    // Split concept into sentences for staggered line/sentence animation
    const sentences = data.concept ? data.concept.split(/(?<=[.!?])\s+/) : [];

    return (
        <main className="min-h-screen bg-transparent text-[var(--text-primary)] pb-32 w-full overflow-x-hidden relative max-w-[100vw]">
            <style dangerouslySetInnerHTML={{ __html: `

                /* ============================================
                   MOBILE-ONLY PREMIUM REDESIGN
                   max-width: 768px
                ============================================ */
                @media (max-width: 768px) {

                    /* --- Mobile Explicit Padding --- */
                    .mobile-page-padding {
                        padding-left: 2rem !important; /* 32px side padding */
                        padding-right: 2rem !important;
                        box-sizing: border-box !important;
                    }

                    /* --- Carousel Gallery --- */
                    .mobile-gallery-carousel {
                        display: flex !important;
                        flex-wrap: nowrap !important;
                        overflow-x: auto !important;
                        scroll-snap-type: x mandatory !important;
                        gap: 1.25rem !important;
                        padding-bottom: 0.5rem !important;
                        margin-left: -2rem;
                        margin-right: -2rem;
                        padding-left: 2rem;
                        padding-right: 2rem;
                        -webkit-overflow-scrolling: touch;
                        scrollbar-width: none;
                    }
                    .mobile-gallery-carousel::-webkit-scrollbar { display: none; }
                    .mobile-gallery-item {
                        flex: 0 0 80% !important;
                        scroll-snap-align: center !important;
                        aspect-ratio: 4/5 !important;
                        border-radius: 14px !important;
                        box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important;
                        transition: transform 0.4s ease, opacity 0.4s ease;
                    }

                    /* --- Hero Image --- */
                    .hero-image-container {
                        border-radius: 14px !important;
                        margin-top: 0.75rem !important;
                        box-shadow: 0 12px 32px rgba(0,0,0,0.1) !important;
                        height: 68vh !important;
                        margin-bottom: 1.5rem !important; /* 24px spacing below hero */
                    }

                    /* --- Counter --- */
                    .gallery-counter {
                        display: block !important;
                        text-align: right;
                        font-size: 0.72rem;
                        letter-spacing: 0.3em;
                        text-transform: uppercase;
                        opacity: 0.5;
                        margin-bottom: 1rem;
                        font-weight: 500;
                    }

                    /* --- Info panel: full editorial layout --- */
                    .mobile-info-section {
                        margin-top: 0 !important;
                        padding-top: 0 !important;
                        border-top: none !important;
                        gap: 0 !important;
                    }

                    /* Section block: generous vertical spacing */
                    .mobile-section-block {
                        padding-top: 2.5rem;
                        padding-bottom: 2.5rem;
                        border-bottom: 1px solid rgba(0,0,0,0.07);
                    }
                    .mobile-section-block:last-child {
                        border-bottom: none;
                    }

                    /* Section eyebrow label */
                    .mobile-eyebrow {
                        display: block;
                        font-size: 0.65rem;
                        font-weight: 700;
                        letter-spacing: 0.3em;
                        text-transform: uppercase;
                        opacity: 0.45;
                        margin-bottom: 0.85rem;
                    }

                    /* Project title */
                    .mobile-project-title {
                        font-size: 2rem !important; /* 32px */
                        font-weight: 300 !important;
                        letter-spacing: 0.08em !important;
                        line-height: 1.1 !important;
                        text-transform: uppercase;
                    }

                    /* Concept text */
                    .mobile-concept-text {
                        font-size: 1.05rem !important; /* ~16.8px */
                        line-height: 1.85 !important;
                        font-weight: 300 !important;
                        opacity: 0.88;
                        max-width: 100%;
                        text-align: justify !important;
                    }

                    /* Specs: stacked rows — label on top, value below */
                    .mobile-spec-row {
                        display: flex;
                        flex-direction: column;
                        gap: 0.25rem;
                        padding-top: 1.1rem;
                        padding-bottom: 1.1rem;
                        border-bottom: 1px solid rgba(0,0,0,0.06);
                    }
                    .mobile-spec-row:last-child {
                        border-bottom: none;
                    }
                    .mobile-spec-label {
                        font-size: 0.65rem;
                        font-weight: 700;
                        letter-spacing: 0.25em;
                        text-transform: uppercase;
                        opacity: 0.45;
                    }
                    .mobile-spec-value {
                        font-size: 0.97rem;
                        font-weight: 300;
                        line-height: 1.5;
                        opacity: 0.9;
                    }

                    /* Hide the original desktop spec layout on mobile */
                    .desktop-spec-row {
                        display: none !important;
                    }
                    .mobile-specs-list {
                        display: flex !important;
                    }
                }

                /* Desktop: hide mobile-spec layout */
                @media (min-width: 769px) {
                    .gallery-counter { display: none !important; }
                    .mobile-section-block { padding-top: 0; padding-bottom: 0; border-bottom: none; }
                    .mobile-eyebrow { display: none !important; }
                    .mobile-specs-list { display: none !important; }
                    .desktop-spec-row { display: flex !important; }
                    .mobile-concept-text { line-height: inherit !important; font-size: inherit !important; }
                    .mobile-project-title { font-size: 2.2rem !important; }
                }
            `}} />
            
            {/* Top Back Nav */}
            <div className="mobile-page-padding md:px-[5vw] pt-8">
                <Link 
                    href="/projects" 
                    className="inline-flex items-center gap-2 text-[0.9rem] font-medium tracking-wide no-underline text-[var(--text-primary)] opacity-70 hover:opacity-100 transition-opacity duration-300"
                >
                    ← BACK TO PROJECTS
                </Link>
            </div>

            {/* Hero Image */}
            <section className="mobile-page-padding md:px-[5vw] pt-5 pb-4 md:pb-12 w-full">
                <div className="hero-image-container w-full h-[65vh] relative overflow-hidden rounded-2xl bg-[rgba(144,26,23,0.02)] shadow-sm">
                    <Image 
                        src={activeImage || data.img} 
                        alt={data.title} 
                        fill 
                        priority 
                        quality={100}
                        style={{ objectFit: 'cover' }} 
                        sizes="(max-width: 768px) 100vw, 95vw"
                        className={`transition-opacity duration-300 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
                    />
                </div>
            </section>

            {/* Main Content Layout */}
            <div className="mobile-page-padding md:px-[5vw] flex flex-col lg:flex-row gap-12 lg:gap-24 w-full items-start pt-4 md:pt-20">
                
                {/* Gallery carousel column */}
                <div className="w-full lg:w-[65%] flex flex-col">
                    <div className="gallery-counter">
                        {currentSlide} / {data.gallery ? data.gallery.length : 3}
                    </div>
                    <div 
                        ref={carouselRef}
                        onScroll={handleScroll}
                        className="mobile-gallery-carousel grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5"
                    >
                        {data.gallery ? (
                            data.gallery.map((imgSrc, index) => {
                                const isActive = imgSrc === (activeImage || data.img);
                                return (
                                    <div 
                                        key={index} 
                                        onClick={() => handleThumbnailClick(imgSrc)}
                                        className={`mobile-gallery-item aspect-[4/5] overflow-hidden relative rounded-xl transition-all duration-300 shadow-sm cursor-pointer ${isActive ? 'border-2 border-[var(--accent-maroon)] opacity-100 scale-[1.02]' : 'bg-[rgba(144,26,23,0.02)] opacity-60 hover:opacity-100'}`}
                                    >
                                        <Image 
                                            src={imgSrc} 
                                            alt={`${data.title} view ${index + 1}`} 
                                            fill 
                                            quality={95}
                                            style={{ objectFit: 'cover' }} 
                                            sizes="(max-width: 768px) 85vw, 33vw" 
                                        />
                                    </div>
                                );
                            })
                        ) : (
                            [1, 2, 3].map((item) => (
                                <div 
                                    key={item} 
                                    className="mobile-gallery-item aspect-[4/5] bg-[rgba(144,26,23,0.02)] flex items-center justify-center text-[var(--text-secondary)] text-xs rounded-xl"
                                >
                                    IMAGE PLACEHOLDER
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Info panel */}
                <div className="w-full lg:w-[30%] lg:sticky lg:top-[14vh] flex flex-col self-start mobile-info-section">
                    
                    {/* ── Project Title ── */}
                    <div className="mobile-section-block flex flex-col gap-2 border-b border-[rgba(144,26,23,0.08)] pb-6 pt-8 md:pt-4">
                        <span className="mobile-eyebrow text-[0.8rem] font-semibold tracking-[0.15em] text-[var(--text-secondary)] uppercase section-label">
                            Project
                        </span>
                        <h2 className="mobile-project-title text-[2.2rem] md:text-[2.6rem] font-light tracking-wider text-[var(--text-primary)] m-0 leading-tight uppercase animate-title-reveal">
                            {data.title}
                        </h2>
                    </div>

                    {/* ── Concept Overview ── */}
                    <ScrollReveal>
                        <div className="mobile-section-block flex flex-col gap-3">
                            <span className="mobile-eyebrow text-[0.8rem] font-semibold tracking-[0.15em] text-[var(--text-secondary)] uppercase section-label">
                                Concept Overview
                            </span>
                            <p className="mobile-concept-text text-[1rem] md:text-[1.2rem] font-light leading-relaxed text-[var(--text-primary)] m-0">
                                {sentences.map((sentence, idx) => (
                                    <span key={idx} className="concept-sentence-wrapper">
                                        <span 
                                            className="concept-sentence" 
                                            style={{ transitionDelay: `${idx * 150}ms` }}
                                        >
                                            {sentence}{' '}
                                        </span>
                                    </span>
                                ))}
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* ── Specifications ── */}
                    <ScrollReveal>
                        <div className="mobile-section-block flex flex-col gap-1">
                            <span className="mobile-eyebrow text-[0.8rem] font-semibold tracking-[0.15em] text-[var(--text-secondary)] uppercase section-label mb-1">
                                Specifications
                            </span>

                            {/* Desktop layout: side-by-side */}
                            {data.specs ? (
                                <div className="flex flex-col gap-3 mt-1">
                                    {Object.entries(data.specs).map(([key, val], idx) => (
                                        <div 
                                            key={key} 
                                            className="desktop-spec-row spec-row spec-divider flex justify-between gap-4 pb-2.5 text-[0.95rem] md:text-[1rem] font-normal tracking-wide text-[var(--text-primary)]"
                                            style={{ transitionDelay: `${idx * 150}ms` }}
                                        >
                                            <span className="opacity-60 uppercase text-[0.75rem] font-semibold tracking-wider flex-shrink-0">{key}</span>
                                            <span className="font-light spec-value text-right leading-snug">{val}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="desktop-spec-row text-[0.95rem] md:text-[1.05rem] font-medium tracking-widest text-[var(--text-primary)] uppercase opacity-90 spec-row">
                                    {data.meta}
                                </div>
                            )}

                            {/* Mobile layout: label above value (stacked) */}
                            {data.specs ? (
                                <div className="mobile-specs-list hidden flex-col">
                                    {Object.entries(data.specs).map(([key, val]) => (
                                        <div key={key} className="mobile-spec-row">
                                            <span className="mobile-spec-label">{key}</span>
                                            <span className="mobile-spec-value text-[var(--text-primary)]">{val}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="mobile-specs-list hidden">
                                    <div className="mobile-spec-row">
                                        <span className="mobile-spec-label">Category</span>
                                        <span className="mobile-spec-value text-[var(--text-primary)]">{data.meta}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollReveal>
                </div>

            </div>
        </main>
    );
}
