import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';

export default async function CategoryPage({ params }) {
    const { category } = await params;

    const projectData = {
        'exteriora': {
            title: 'Exteriora',
            concept: 'A brutalist reinterpretation of modern living spaces. Raw concrete meets warm timber.',
            meta: 'Residential • 2026',
            img: '/images/exteriora_new_hero.jpg',
            gallery: [
                '/images/exteriora/1.1.jpg',
                '/images/exteriora/1.2.jpg',
                '/images/exteriora/1.jpg',
                '/images/exteriora/2.1.jpg',
                '/images/exteriora/2.jpg',
                '/images/exteriora/3.1.jpg',
                '/images/exteriora/3.3.jpg',
                '/images/exteriora/3.jpg',
                '/images/exteriora/DSC01740.jpg',
                '/images/exteriora/DSC01742.jpg',
                '/images/exteriora/DSC01751.jpg',
                '/images/exteriora/DSC01777.jpg',
                '/images/exteriora/DSC01779.jpg',
                '/images/exteriora/DSC01790.jpg',
                '/images/exteriora/DSC01799.jpg',
                '/images/exteriora/entry.jpg'
            ]
        },
        'atrium': {
            title: 'Atrium',
            concept: 'Ephemeral structures designed to capture and scatter natural light.',
            meta: 'Cultural • 2025',
            img: '/images/atrium.jpg',
            gallery: [
                '/images/atrium/13.jpg',
                '/images/atrium/14.jpg',
                '/images/atrium/4.jpg',
                '/images/atrium/5.jpg',
                '/images/atrium/6.jpg',
                '/images/atrium/8_2.jpg',
                '/images/atrium/8.jpg',
                '/images/atrium/9.1.jpg',
                '/images/atrium/DSC01845_1.jpg',
                '/images/atrium/DSC01870.jpg',
                '/images/atrium/DSC01874.jpg',
                '/images/atrium/DSC01879.jpg',
                '/images/atrium/DSC01881.jpg',
                '/images/atrium/DSC01892.jpg',
                '/images/atrium/IMG_1435_1.jpg',
                '/images/atrium/IMG_20250116_231224_185.jpg',
                '/images/atrium/IMG_20250116_231224_218.jpg',
                '/images/atrium/ggn.jpg',
                '/images/atrium/htthn.jpg',
                '/images/atrium/rehth.jpg'
            ]
        },
        'culina': {
            title: 'Culina',
            concept: 'A seamless blend of minimalist geometry and the surrounding natural landscape.',
            meta: 'Residential • 2025',
            img: '/images/culina.png',
            gallery: [
                '/images/culina/WhatsApp_Image_2026-05-16_at_10.07.42_PM.jpeg',
                '/images/culina/WhatsApp_Image_2026-05-16_at_10.07.42_PM_1.jpeg',
                '/images/culina/WhatsApp_Image_2026-05-16_at_10.07.43_PM.jpeg',
                '/images/culina/WhatsApp_Image_2026-05-16_at_10.07.44_PM.jpeg'
            ]
        },
        'cubiculum': {
            title: 'Cubiculum',
            concept: 'Sculpting space out of density. A breathing core within the metropolitan grid.',
            meta: 'Commercial • 2024',
            img: '/images/cubiculum.jpg',
            gallery: [
                '/images/cubiculum/6.jpg',
                '/images/cubiculum/8.jpg',
                '/images/cubiculum/DSC01914.jpg',
                '/images/cubiculum/IMG_20250116_231254_260.jpg',
                '/images/cubiculum/IMG_20250116_231254_561.jpg',
                '/images/cubiculum/_DSC7208.jpg',
                '/images/cubiculum/_DSC7215.jpg',
                '/images/cubiculum/_DSC7257.jpg',
                '/images/cubiculum/_DSC7261.jpg',
                '/images/cubiculum/_DSC7270.jpg'
            ]
        }
    };

    const data = projectData[category];

    if (!data) {
        notFound();
    }

    return (
        <main style={{ minHeight: '100vh', backgroundColor: 'transparent', color: '#000' }}>
            {/* Header / Nav */}
            <nav style={{ padding: '2rem 5vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link href="/" style={{ textDecoration: 'none', color: 'inherit', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>←</span> BACK TO STUDIO
                </Link>
                <div style={{ textTransform: 'lowercase', fontWeight: 500, fontSize: '1.2rem' }}>
                    urbantrop<span style={{fontWeight: 300}}>.</span>
                </div>
            </nav>

            {/* Hero Section */}
            <header style={{ padding: '5vh 5vw' }}>
                <h1 style={{ fontSize: 'clamp(3rem, 8vw, 8rem)', textTransform: 'uppercase', margin: 0, fontWeight: 200, lineHeight: 0.9 }}>
                    {data.title}
                </h1>
                <div style={{ marginTop: '2rem', display: 'flex', gap: '4rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <p style={{ maxWidth: '400px', fontSize: '1.1rem', lineHeight: 1.6, color: '#444' }}>
                        {data.concept}
                    </p>
                    <div style={{ fontSize: '0.9rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {data.meta}
                    </div>
                </div>
            </header>

            {/* Main Featured Image */}
            <section style={{ padding: '0 5vw', marginTop: '5vh' }}>
                <div style={{ width: '100%', height: '70vh', position: 'relative', overflow: 'hidden', borderRadius: '16px' }}>
                    <Image src={data.img} alt={data.title} fill priority style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 90vw" />
                </div>
            </section>

            {/* Related Images Gallery */}
            <section style={{ padding: '10vh 5vw', marginBottom: '10vh' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 300, marginBottom: '3rem', textTransform: 'uppercase' }}>Related Views</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {data.gallery ? (
                        data.gallery.map((imgSrc, index) => (
                            <div key={index} style={{ 
                                aspectRatio: '4/5', 
                                backgroundColor: '#EAEAEA', 
                                overflow: 'hidden',
                                position: 'relative',
                                borderRadius: '12px'
                            }}>
                                <Image src={imgSrc} alt={`${data.title} view ${index + 1}`} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" />
                            </div>
                        ))
                    ) : (
                        /* Placeholder boxes for projects without a gallery */
                        [1, 2, 3].map((item) => (
                            <div key={item} style={{ 
                                aspectRatio: '4/5', 
                                backgroundColor: '#EAEAEA', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                color: '#999',
                                fontSize: '0.9rem',
                                letterSpacing: '0.1em'
                            }}>
                                IMAGE PLACEHOLDER {item}
                            </div>
                        ))
                    )}
                </div>
            </section>
        </main>
    );
}
