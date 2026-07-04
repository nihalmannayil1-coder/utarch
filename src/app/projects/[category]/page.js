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
            concept: 'Aaram is envisioned as more than a house—it is a slow, breathing habitat where architecture dissolves into landscape, and time softens its pace.\n\nRooted in the cultural memory of Kerala’s domestic spaces, the residence reinterprets tradition through a contemporary lens, crafting a home that feels both timeless and quietly modern.',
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
            concept: 'The Box House is a contemporary residential project characterized by its striking composition of intersecting cubic volumes.\n\nSet against a lush backdrop, the exterior features a stark white color palette that emphasizes the clean lines and geometric purity of the structure. The design effectively plays with light, transparency, and solid forms to create a highly modern aesthetic.',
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
            concept: 'Evara is a contemporary residential project that strikes a delicate balance between stark modernist geometry and warm, earthy tropicalism. Designed to be a serene sanctuary, the home embraces a seamless indoor-outdoor living experience.\n\nThe architectural narrative is driven by clean lines, abundant natural light, and a rich, tactile material palette that invites nature directly into the daily lives of its residents.',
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
            concept: 'Komachi Park is a large cultural and ecological project that brings together creative spaces, learning areas, and hospitality in one vibrant destination.\n\nThe design is focused on building a strong community connection while respecting nature, using well-planned zones, photographic scenery, and distinctive architectural elements.',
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
            concept: 'The Overhang is a calm, modern home that blends simple design with lush greenery, created as a peaceful space where the indoors and outdoors feel connected. The house features a clean, box-like upper floor that extends outward, creating a striking overhang.\n\nThe white exterior highlights the surrounding greenery, while deep balconies provide shade to keep the interiors cool. creepers hang down from the roof, covering parts of the building like a natural curtain to improve privacy, reduce heat, and create soft, moving shadows inside.',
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
            concept: 'VM Tower represents a seamless synthesis of contemporary architectural design and functional versatility. Conceived as a premier mixed-use development, the project successfully bridges the gap between dynamic commercial enterprise and tranquil residential living.\n\nSet against a lush, tropical backdrop, the building stands as a modern landmark that prioritizes both aesthetic elegance and everyday utility.',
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
            concept: 'Vihaara—meaning a place of relaxation and quiet refuge—is a contemporary residential project that reimagines traditional tropical vernacular architecture through a minimalist, modernist lens.\n\nDesigned to "breathe," the residence establishes a seamless dialogue between built form and nature, balancing raw tactile materials with light, airy volumes. Inside, the home unfolds as an open-plan, multi-level sanctuary where the boundaries between indoors and outdoors are intentionally blurred.',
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
        },
        'ash-house': {
            title: 'Ash House',
            concept: 'The Ash House is a contemporary residence that reinterprets traditional vernacular architecture through a minimalist lens. Defined by a striking contrast of a monolithic grey upper volume and an exposed red-brick base, the design balances raw architectural expression with lush greenery.\n\nDeep terracotta-gable roofs provide climate-responsive shading and rain protection, while perforated brick jalli screens enhance privacy, natural ventilation, and daylight, creating a seamless connection between architecture and nature.',
            meta: 'Residential Architecture • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Ongoing',
                'Location': 'Areekode, Kerala',
                'Area': '3300 SQFT'
            },
            img: '/images/ash-house/1.webp',
            gallery: [
                '/images/ash-house/1.webp',
                '/images/ash-house/2.webp',
                '/images/ash-house/3.webp',
                '/images/ash-house/4.webp',
                '/images/ash-house/5.webp',
                '/images/ash-house/6.webp',
                '/images/ash-house/7.webp',
                '/images/ash-house/8.webp',
                '/images/ash-house/9.webp'
            ]
        },
        'club-house': {
            title: 'Cube House',
            concept: 'CUBE HOUSE is a contemporary residence designed around a series of simple, interlocking geometric forms. Defined by its clean white exterior and minimalist aesthetic, the design creates a striking visual identity through the stacking and shifting of cubic volumes. This arrangement enhances the play of light and shadow, giving the home a balanced sense of depth, simplicity, and architectural elegance.',
            meta: 'Residential Architecture • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Completed',
                'Location': 'Manjeri, Kerala',
                'Area': '3700 SQFT'
            },
            img: '/images/club-house/1.webp',
            gallery: [
                '/images/club-house/1.webp',
                '/images/club-house/2.webp',
                '/images/club-house/3.webp',
                '/images/club-house/4.webp'
            ]
        },
        'illam': {
            title: 'Illam',
            concept: 'Project "Illam" is a masterclass in adapting traditional regional architecture for a contemporary lifestyle. Rooted deeply in cultural heritage, this expansive residence balances the earthy, timeless elegance of classic vernacular design with the functional clarity of modern living. Set against a backdrop of rich, manicured landscaping, the home stands as a proud homage to local craftsmanship.',
            meta: 'Residential Architecture • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Ongoing',
                'Location': 'Calicut, Kerala',
                'Area': '4600 SQFT'
            },
            img: '/images/illam/1.webp',
            gallery: [
                '/images/illam/1.webp',
                '/images/illam/2.webp',
                '/images/illam/3.webp',
                '/images/illam/4.webp',
                '/images/illam/5.webp',
                '/images/illam/6.webp',
                '/images/illam/7.webp',
                '/images/illam/8.webp',
                '/images/illam/9.webp',
                '/images/illam/10.webp',
                '/images/illam/11.webp',
                '/images/illam/12.webp',
                '/images/illam/13.webp',
                '/images/illam/14.webp'
            ]
        },
        'maison-blanche': {
            title: 'Maison Blanche',
            concept: 'Maison Blanche is a modern classical residence that combines timeless elegance with contemporary living. Defined by its clean white façade, balanced proportions, decorative detailing, and expansive glazing, the design creates a bright and welcoming atmosphere. Thoughtfully integrated with landscaped surroundings, the residence offers a refined architectural expression that emphasizes comfort, sophistication, and a strong connection between indoor and outdoor spaces.',
            meta: 'Residential Architecture • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Ongoing',
                'Location': 'Calicut, Kerala',
                'Area': '2780 SQFT'
            },
            img: '/images/maison-blanche/1.webp',
            gallery: [
                '/images/maison-blanche/1.webp',
                '/images/maison-blanche/2.webp',
                '/images/maison-blanche/3.webp',
                '/images/maison-blanche/4.webp',
                '/images/maison-blanche/5.webp',
                '/images/maison-blanche/6.webp'
            ]
        },
        'masjid': {
            title: 'Palakkad Kizhake Jumah Masjid',
            concept: 'The architectural concept centers on the interplay of purity, light, and geometry. The design utilizes a bold circular footprint for the main prayer hall, symbolizing eternity and spiritual focus. By juxtaposing stark, white contemporary massing with classical Islamic elements—such as pointed arches and grand ribbed domes—the design bridges historical reverence with future-forward aesthetics.',
            meta: 'Religious Architecture • Completed',
            specs: {
                'Project Type': 'Religious Architecture',
                'Status': 'Ongoing',
                'Location': 'Palakad , Kerala',
                'Area': '17665 SQFT'
            },
            img: '/images/masjid/1.webp',
            gallery: [
                '/images/masjid/1.webp',
                '/images/masjid/2.webp',
                '/images/masjid/3.webp',
                '/images/masjid/4.webp',
                '/images/masjid/5.webp',
                '/images/masjid/6.webp',
                '/images/masjid/7.webp',
                '/images/masjid/8.webp',
                '/images/masjid/9.webp',
                '/images/masjid/10.webp',
                '/images/masjid/11.webp',
                '/images/masjid/12.webp',
                '/images/masjid/13.webp'
            ]
        },
        'mewa': {
            title: 'Mewa',
            concept: 'Located in Kerala, this proposed mixed-use development, seamlessly blends premium residential and commercial spaces. The contemporary design features exposed concrete, dark grey panels, and black metal accents, creating a clean and modern aesthetic. Deep recessed balconies provide passive shading while enhancing views, making the building well-suited to Kerala’s tropical climate.',
            meta: 'Mixed Use • Completed',
            specs: {
                'Project Type': 'Mixed Use',
                'Status': 'Ongoing',
                'Location': 'Calicut, Kerala',
                'Area': '3100 SQFT'
            },
            img: '/images/mewa/1.webp',
            gallery: [
                '/images/mewa/1.webp',
                '/images/mewa/2.webp',
                '/images/mewa/3.webp',
                '/images/mewa/4.webp',
                '/images/mewa/5.webp',
                '/images/mewa/6.webp',
                '/images/mewa/7.webp',
                '/images/mewa/8.webp',
                '/images/mewa/9.webp'
            ]
        },
        'siraj-residence': {
            title: 'Sand & Slit',
            concept: 'The residence is defined by its striking, monolithic upper volume clad in a warm, sandy-toned stone that mirrors the regional desert landscape. This geometric block features a dramatic cantilever, which cleverly serves a dual purpose: maximizing the internal footprint of the upper level while providing a natural, shaded carport below.\n\nA defining architectural gesture is the elegant radius curve carved into the upper right facade. This subtle curve breaks up the rigid, rectilinear lines of the structure, creating a soft interplay of light and shadow as the Dubai sun moves throughout the day.',
            meta: 'Residential • Completed',
            specs: {
                'Project Type': 'Residential',
                'Status': 'Ongoing',
                'Location': 'Ajman, Uae',
                'Area': '2600 SQFT'
            },
            img: '/images/siraj-residence/1.webp',
            gallery: [
                '/images/siraj-residence/1.webp',
                '/images/siraj-residence/2.webp',
                '/images/siraj-residence/3.webp',
                '/images/siraj-residence/4.webp'
            ]
        },
        'the-grid': {
            title: 'The Grid',
            concept: 'The Grid is a contemporary residential development designed to explore the intersection of structural modularity and climate-responsive living. The project’s core philosophy is anchored in a rigorous, geometric grid that organizes the primary facade into distinct, readable volumes. By extruding these white, cuboid frames, the architecture creates deep, sheltered balcony spaces that extend the interior living environment outward while providing essential solar shading for the residents.',
            meta: 'Apartment • Completed',
            specs: {
                'Project Type': 'Apartment',
                'Status': 'Ongoing',
                'Location': 'Perinthelmanna, Kerala',
                'Area': '16581 SQFT'
            },
            img: '/images/the-grid/1.webp',
            gallery: [
                '/images/the-grid/1.webp',
                '/images/the-grid/2.webp',
                '/images/the-grid/3.webp',
                '/images/the-grid/4.webp',
                '/images/the-grid/5.webp',
                '/images/the-grid/6.webp',
                '/images/the-grid/7.webp'
            ]
        },
        'the-ivory-arches': {
            title: 'The Ivory Arches',
            concept: 'The Ivory Arches is a luxury residential enclave that seamlessly merges the grandeur of neoclassical architecture with the clean lines of contemporary design. Nestled within a dynamic, sloping terrain, this bespoke collection of luxury villas is designed to offer an elevated lifestyle, characterized by timeless elegance, sophisticated detailing, and an intimate connection to its environment.',
            meta: 'Residential Master Plan / Urban Villa • Completed',
            specs: {
                'Project Type': 'Residential Master Plan / Urban Villa',
                'Status': 'Ongoing',
                'Location': 'Calicut, Kerala',
                'Area': '86 CENT'
            },
            img: '/images/the-ivory-arches/1.webp',
            gallery: [
                '/images/the-ivory-arches/1.webp',
                '/images/the-ivory-arches/2.webp',
                '/images/the-ivory-arches/3.webp',
                '/images/the-ivory-arches/4.webp',
                '/images/the-ivory-arches/5.webp',
                '/images/the-ivory-arches/6.webp',
                '/images/the-ivory-arches/7.webp',
                '/images/the-ivory-arches/8.webp',
                '/images/the-ivory-arches/9.webp'
            ]
        },
        'the-retreat-house': {
            title: 'The Retreat House',
            concept: 'The Retreat House is a contemporary tropical residence designed as a calm sanctuary that reconnects everyday living with nature. Blending clean modern lines with tropical architectural elements, the home features pitched roofs, deep overhangs, shaded semi-open spaces, and a warm natural material palette.\n\nDesigned for climatic responsiveness, the residence emphasizes seamless indoor-outdoor living through landscaped courtyards, abundant natural light, ventilation, and a strong connection to greenery—creating a relaxed, comfortable, and nature-driven living experience.',
            meta: 'Residential Architecture • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Ongoing',
                'Location': 'Manjeri, Kerala',
                'Area': '2750 SQFT'
            },
            img: '/images/the-retreat-house/1.webp',
            gallery: [
                '/images/the-retreat-house/1.webp',
                '/images/the-retreat-house/2.webp',
                '/images/the-retreat-house/3.webp',
                '/images/the-retreat-house/4.webp',
                '/images/the-retreat-house/5.webp',
                '/images/the-retreat-house/6.webp'
            ]
        },
        'verandah': {
            title: 'Verandah',
            concept: 'VERANDAH is a celebration of transitional spaces, reimagining traditional tropical vernacular architecture through a refined, contemporary lens. The project draws heavy inspiration from kerala vernacular homes, prioritizing a seamless connection with nature, microclimate management, and cultural rootedness. The design centers around the namesake element—the veranda—acting as a buffer zone that blurs the line between the rich landscape and the intimate interiors.',
            meta: 'Residential Architecture • Completed',
            specs: {
                'Project Type': 'Residential Architecture',
                'Status': 'Ongoing',
                'Location': 'Malappuram, Kerala',
                'Area': '2950 SQFT'
            },
            img: '/images/verandah/1.webp',
            gallery: [
                '/images/verandah/1.webp',
                '/images/verandah/2.webp',
                '/images/verandah/3.webp',
                '/images/verandah/4.webp',
                '/images/verandah/5.webp',
                '/images/verandah/6.webp',
                '/images/verandah/7.webp',
                '/images/verandah/8.webp',
                '/images/verandah/9.webp',
                '/images/verandah/10.webp'
            ]
        },
        'vilakumadathil-enclave': {
            title: 'Vilakkumadathil Enclave',
            concept: 'Vilakkumadathil Enclave is a thoughtfully designed residential community that harmonizes modern architectural sensibilities with tropical design principles. Situated on a contoured site, the master plan embraces the natural topography by stepping the villas down the sloping terrain, creating a dynamic and visually engaging linear profile. The project offers a serene, secure, and climate-responsive living environment surrounded by lush greenery.',
            meta: 'Residential / Gated Villa Community • Completed',
            specs: {
                'Project Type': 'Residential / Gated Villa Community',
                'Status': 'Ongoing',
                'Location': 'Manjeri, Kerala',
                'Area': '67 CENT'
            },
            img: '/images/vilakumadathil-enclave/1.webp',
            gallery: [
                '/images/vilakumadathil-enclave/1.webp',
                '/images/vilakumadathil-enclave/2.webp',
                '/images/vilakumadathil-enclave/3.webp',
                '/images/vilakumadathil-enclave/4.webp',
                '/images/vilakumadathil-enclave/5.webp',
                '/images/vilakumadathil-enclave/6.webp',
                '/images/vilakumadathil-enclave/7.webp',
                '/images/vilakumadathil-enclave/8.webp',
                '/images/vilakumadathil-enclave/9.webp',
                '/images/vilakumadathil-enclave/10.webp',
                '/images/vilakumadathil-enclave/11.webp'
            ]
        },
        'white-field-homes': {
            title: 'White Field Home\'s',
            concept: 'White Field Homes is an exclusive enclave of eight independent villas characterized by bold geometric forms and biophilic design. By integrating lush greenery directly into the building’s facade and utilizing a rich palette of wood, stone, and glass, the project creates a sophisticated retreat from the urban bustle. Each unit is a balance of private luxury and open, light-filled architecture, designed for the modern family that values both style and sustainability.\n\nThe site planning maximizes the footprint of each independent unit while providing shared amenities, including a dedicated children’s play area and a landscaped central driveway. It is a project where contemporary form meets functional serenity.',
            meta: 'Residential / Gated Villa Community • Completed',
            specs: {
                'Project Type': 'Residential / Gated Villa Community',
                'Status': 'Ongoing',
                'Location': 'Manjeri, Kerala',
                'Area': '75 CENT'
            },
            img: '/images/white-field-homes/1.webp',
            gallery: [
                '/images/white-field-homes/1.webp',
                '/images/white-field-homes/2.webp',
                '/images/white-field-homes/3.webp',
                '/images/white-field-homes/4.webp',
                '/images/white-field-homes/5.webp',
                '/images/white-field-homes/6.webp',
                '/images/white-field-homes/7.webp',
                '/images/white-field-homes/8.webp',
                '/images/white-field-homes/9.webp',
                '/images/white-field-homes/10.webp',
                '/images/white-field-homes/11.webp',
                '/images/white-field-homes/12.webp',
                '/images/white-field-homes/13.webp',
                '/images/white-field-homes/14.webp',
                '/images/white-field-homes/15.webp',
                '/images/white-field-homes/16.webp',
                '/images/white-field-homes/17.webp',
                '/images/white-field-homes/18.webp',
                '/images/white-field-homes/19.webp',
                '/images/white-field-homes/20.webp'
            ]
        }
    };

    const data = projectData[category];

    const images = data?.gallery || (data?.img ? [data.img] : []);
    const currentActive = activeImage || data?.img;
    const indexInGallery = currentActive ? images.indexOf(currentActive) : -1;
    const currentIndex = indexInGallery !== -1 ? indexInGallery : 0;

    const handlePrev = () => {
        if (images.length <= 1) return;
        const prevIndex = (currentIndex - 1 + images.length) % images.length;
        setActiveImage(images[prevIndex]);
    };

    const handleNext = () => {
        if (images.length <= 1) return;
        const nextIndex = (currentIndex + 1) % images.length;
        setActiveImage(images[nextIndex]);
    };

    const handleThumbnailClick = (imgSrc) => {
        const currentActive = activeImage || data?.img;
        if (imgSrc === currentActive) return;
        setActiveImage(imgSrc);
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
                @media (max-width: 768px) {
                    .project-description {
                        padding-left: 24px;
                        padding-right: 24px;
                        margin-top: 20px;
                        font-size: 15px;
                        line-height: 1.8;
                        word-wrap: break-word;
                        overflow-wrap: break-word;
                        max-width: 100%;
                        box-sizing: border-box;
                    }
                    .project-description p {
                        text-align: left !important;
                    }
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
                    <div className="w-full relative aspect-[16/10] overflow-hidden rounded-xl bg-white shadow-sm group" style={{ backgroundColor: '#ffffff' }}>
                        <Image 
                            src={activeImage || data.img} 
                            alt={data.title} 
                            fill 
                            priority 
                            quality={100}
                            style={{ objectFit: 'contain', backgroundColor: '#ffffff' }} 
                            sizes="(max-width: 768px) 100vw, 65vw"
                            className="transition-opacity duration-200 ease-in-out"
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
                <div className="w-full lg:w-[32%] flex flex-col gap-6 lg:sticky lg:top-[12vh] px-6 lg:px-0">
                    
                    {/* Project Title */}
                    <div>
                        <h1 className="text-[2.2rem] font-light tracking-wide text-[var(--text-primary)] m-0 leading-tight text-justify lg:text-left">
                            {data.title}
                        </h1>
                    </div>

                    {/* Specifications List */}
                    {data.specs && (
                        <div className="flex flex-col gap-3 py-5 border-y border-[rgba(144,26,23,0.08)]">
                            {Object.entries(data.specs).map(([key, val]) => (
                                <div key={key} className="flex text-[0.92rem] font-light tracking-wide text-[var(--text-primary)] text-justify lg:text-left">
                                    <span className="w-32 flex-shrink-0 opacity-60 uppercase text-[0.72rem] font-semibold tracking-widest">{key}</span>
                                    <span className="mr-3 opacity-60">:</span>
                                    <span className="opacity-90">{val}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="project-description flex flex-col gap-4 text-[0.98rem] leading-relaxed font-light text-[var(--text-primary)] opacity-85">
                        {data.concept ? data.concept.split(/\n\n/).map((paragraph, index) => {
                            if (!paragraph.trim()) return null;
                            return <p key={index} className="m-0 text-justify lg:text-left">{paragraph.trim()}</p>;
                        }) : null}
                    </div>
                </div>

            </div>
        </main>
    );
}
