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

    const images = data?.gallery || (data?.img ? [data.img] : []);
    const currentActive = activeImage || data?.img;
    const indexInGallery = currentActive ? images.indexOf(currentActive) : -1;
    const currentIndex = indexInGallery !== -1 ? indexInGallery : 0;

    const handlePrev = () => {
        if (images.length <= 1 || isTransitioning) return;
        const prevIndex = (currentIndex - 1 + images.length) % images.length;
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveImage(images[prevIndex]);
            setIsTransitioning(false);
        }, 200);
    };

    const handleNext = () => {
        if (images.length <= 1 || isTransitioning) return;
        const nextIndex = (currentIndex + 1) % images.length;
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveImage(images[nextIndex]);
            setIsTransitioning(false);
        }, 200);
    };

    const handleThumbnailClick = (imgSrc) => {
        const currentActive = activeImage || data?.img;
        if (imgSrc === currentActive || isTransitioning) return;
        
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveImage(imgSrc);
            setIsTransitioning(false);
        }, 200);
    };

    if (!data) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-transparent text-[var(--text-primary)] pb-32 w-full overflow-x-hidden relative max-w-[100vw]">
            <style dangerouslySetInnerHTML={{ __html: `
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .carousel-arrow {
                    background: rgba(0, 0, 0, 0.2);
                    backdrop-filter: blur(4px);
                    -webkit-backdrop-filter: blur(4px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    transition: all 0.3s ease;
                }
                .carousel-arrow:hover {
                    background: rgba(0, 0, 0, 0.5);
                    transform: scale(1.05) translateY(-50%);
                }
            `}} />
            
            {/* Top Back Nav */}
            <div className="pl-[5vw] pr-[5vw] pt-8">
                <Link 
                    href="/projects" 
                    className="inline-flex items-center gap-2 text-[0.85rem] font-semibold tracking-widest no-underline text-[var(--text-primary)] opacity-60 hover:opacity-100 transition-opacity duration-300"
                >
                    ← BACK TO PROJECTS
                </Link>
            </div>

            {/* Main Content Layout with spacing on the left side aligning with header/nav */}
            <div className="pl-[5vw] pr-[5vw] flex flex-col lg:flex-row gap-12 lg:gap-16 w-full items-start pt-6">
                
                {/* Left Column: Image Gallery area */}
                <div className="w-full lg:w-[63%] flex flex-col gap-5">
                    
                    {/* Main Active Image Box with navigation arrows */}
                    <div className="w-full relative aspect-[16/10] overflow-hidden rounded-xl bg-[rgba(144,26,23,0.02)] shadow-sm group">
                        <Image 
                            src={activeImage || data.img} 
                            alt={data.title} 
                            fill 
                            priority 
                            quality={100}
                            style={{ objectFit: 'contain' }} 
                            sizes="(max-width: 768px) 100vw, 65vw"
                            className={`transition-opacity duration-200 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
                        />
                        
                        {/* Carousel Arrows */}
                        {images.length > 1 && (
                            <>
                                <button 
                                    onClick={handlePrev}
                                    className="carousel-arrow absolute left-4 top-1/2 -translate-y-1/2 text-white w-10 h-10 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    aria-label="Previous image"
                                >
                                    <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="15 18 9 12 15 6"></polyline>
                                    </svg>
                                </button>
                                <button 
                                    onClick={handleNext}
                                    className="carousel-arrow absolute right-4 top-1/2 -translate-y-1/2 text-white w-10 h-10 rounded-full flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    aria-label="Next image"
                                >
                                    <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="9 18 15 12 9 6"></polyline>
                                    </svg>
                                </button>
                            </>
                        )}
                    </div>

                    {/* Horizontal Thumbnail row */}
                    {images.length > 1 && (
                        <div className="w-full overflow-x-auto py-1 hide-scrollbar">
                            <div className="flex gap-3">
                                {images.map((imgSrc, index) => {
                                    const isActive = imgSrc === (activeImage || data.img);
                                    return (
                                        <button 
                                            key={index} 
                                            onClick={() => handleThumbnailClick(imgSrc)}
                                            className={`flex-shrink-0 w-24 aspect-[4/3] overflow-hidden relative rounded-lg transition-all duration-300 ${isActive ? 'ring-2 ring-[var(--accent-maroon)] opacity-100 scale-95' : 'opacity-65 hover:opacity-100'}`}
                                            aria-label={`View image ${index + 1}`}
                                        >
                                            <Image 
                                                src={imgSrc} 
                                                alt={`${data.title} view ${index + 1}`} 
                                                fill 
                                                quality={80}
                                                style={{ objectFit: 'cover' }} 
                                                sizes="96px" 
                                            />
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column: Project details (Title, Specs, Concept) */}
                <div className="w-full lg:w-[32%] flex flex-col gap-6 lg:sticky lg:top-[12vh]">
                    
                    {/* Project Title */}
                    <div>
                        <h1 className="text-[2.2rem] font-light tracking-wide text-[var(--text-primary)] m-0 leading-tight">
                            {data.title}
                        </h1>
                    </div>

                    {/* Specifications List */}
                    {data.specs && (
                        <div className="flex flex-col gap-3 py-5 border-y border-[rgba(144,26,23,0.08)]">
                            {Object.entries(data.specs).map(([key, val]) => (
                                <div key={key} className="flex text-[0.92rem] font-light tracking-wide text-[var(--text-primary)]">
                                    <span className="w-32 flex-shrink-0 opacity-60 uppercase text-[0.72rem] font-semibold tracking-widest">{key}</span>
                                    <span className="mr-3 opacity-60">:</span>
                                    <span className="opacity-90">{val}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Concept Overview (split into clean paragraphs) */}
                    <div className="flex flex-col gap-4 text-[0.98rem] leading-relaxed font-light text-[var(--text-primary)] opacity-85">
                        {data.concept ? data.concept.split(/\n\n|\n/).map((paragraph, index) => {
                            if (!paragraph.trim()) return null;
                            return <p key={index} className="m-0 text-justify">{paragraph.trim()}</p>;
                        }) : null}
                    </div>
                </div>

            </div>
        </main>
    );
}
