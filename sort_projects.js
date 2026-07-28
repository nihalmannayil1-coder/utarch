const fs = require('fs');
const content = fs.readFileSync('src/app/projects/page.js', 'utf8');

const newArrayCode = `    const projects = [
        {
            id: 'vihaara',
            title: 'Vihaara',
            concept: 'Vihaara—meaning a place of relaxation and quiet refuge—reimagines traditional tropical vernacular architecture through a minimalist, modernist lens.',
            meta: 'Residential & Interior',
            img: '/images/vihaara/1.webp'
        },
        {
            id: 'the-overhang',
            title: 'The Overhang',
            concept: 'The Overhang is a calm, modern home that blends simple design with lush greenery, featuring a clean, box-like upper floor overhang.',
            meta: 'Residential & Interior',
            img: '/images/the-overhang/1.webp'
        },
        {
            id: 'evara',
            title: 'Evara',
            concept: 'Evara is a contemporary residential project that strikes a delicate balance between stark modernist geometry and warm, earthy tropicalism.',
            meta: 'Residential & Interior',
            img: '/images/evara/DSC01740.webp'
        },
        {
            id: 'aaram',
            title: 'Aaram',
            concept: 'Aaram is envisioned as more than a house—it is a slow, breathing habitat where architecture dissolves into landscape, and time softens its pace.',
            meta: 'Residential',
            img: '/images/aaram/1.webp'
        },
        {
            id: 'ash-house',
            title: 'Ash House',
            concept: 'The Ash House is a contemporary residence that reinterprets traditional vernacular architecture through a minimalist lens. Defined by a striking contrast of a monolithic grey upper volume and an exposed red-brick base, the design balances raw architectural expression with lush greenery.',
            meta: 'Residential Architecture',
            img: '/images/ash-house/1.webp'
        },
        {
            id: 'the-retreat-house',
            title: 'The Retreat House',
            concept: 'The Retreat House is a contemporary tropical residence designed as a calm sanctuary that reconnects everyday living with nature. Blending clean modern lines with tropical architectural elements, the home features pitched roofs, deep overhangs, shaded semi-open spaces, and a warm natural material palette.',
            meta: 'Residential Architecture',
            img: '/images/the-retreat-house/1.webp'
        },
        {
            id: 'box-house',
            title: 'Box House',
            concept: 'A contemporary composition of intersecting cubic volumes playing with light, transparency, and geometric purity.',
            meta: 'Residential',
            img: '/images/box-house/KOMA0350.webp'
        },
        {
            id: 'club-house',
            title: 'Cube House',
            concept: 'CUBE HOUSE is a contemporary residence designed around a series of simple, interlocking geometric forms. Defined by its clean white exterior and minimalist aesthetic, the design creates a striking visual identity through the stacking and shifting of cubic volumes. This arrangement enhances the play of light and shadow, giving the home a balanced sense of depth, simplicity, and architectural elegance.',
            meta: 'Residential Architecture',
            img: '/images/club-house/1.webp'
        },
        {
            id: 'siraj-residence',
            title: 'Sand & Slit',
            concept: 'The residence is defined by its striking, monolithic upper volume clad in a warm, sandy-toned stone that mirrors the regional desert landscape. This geometric block features a dramatic cantilever, which cleverly serves a dual purpose: maximizing the internal footprint of the upper level while providing a natural, shaded carport below.',
            meta: 'Residential',
            img: '/images/siraj-residence/1.webp'
        },
        {
            id: 'white-field-homes',
            title: 'White Field Home\\'s',
            concept: 'White Field Homes is an exclusive enclave of eight independent villas characterized by bold geometric forms and biophilic design. By integrating lush greenery directly into the building’s facade and utilizing a rich palette of wood, stone, and glass, the project creates a sophisticated retreat from the urban bustle. Each unit is a balance of private luxury and open, light-filled architecture, designed for the modern family that values both style and sustainability.',
            meta: 'Residential / Gated Villa Community',
            img: '/images/white-field-homes/1.webp'
        },
        {
            id: 'vilakumadathil-enclave',
            title: 'Vilakkumadathil Enclave',
            concept: 'Vilakkumadathil Enclave is a thoughtfully designed residential community that harmonizes modern architectural sensibilities with tropical design principles. Situated on a contoured site, the master plan embraces the natural topography by stepping the villas down the sloping terrain, creating a dynamic and visually engaging linear profile. The project offers a serene, secure, and climate-responsive living environment surrounded by lush greenery.',
            meta: 'Residential / Gated Villa Community',
            img: '/images/vilakumadathil-enclave/1.webp'
        },
        {
            id: 'the-ivory-arches',
            title: 'The Ivory Arches',
            concept: 'The Ivory Arches is a luxury residential enclave that seamlessly merges the grandeur of neoclassical architecture with the clean lines of contemporary design. Nestled within a dynamic, sloping terrain, this bespoke collection of luxury villas is designed to offer an elevated lifestyle, characterized by timeless elegance, sophisticated detailing, and an intimate connection to its environment.',
            meta: 'Residential Master Plan / Urban Villa',
            img: '/images/the-ivory-arches/1.webp'
        },
        {
            id: 'verandah',
            title: 'Verandah',
            concept: 'VERANDAH is a celebration of transitional spaces, reimagining traditional tropical vernacular architecture through a refined, contemporary lens. The project draws heavy inspiration from kerala vernacular homes, prioritizing a seamless connection with nature, microclimate management, and cultural rootedness. The design centers around the namesake element—the veranda—acting as a buffer zone that blurs the line between the rich landscape and the intimate interiors.',
            meta: 'Residential Architecture',
            img: '/images/verandah/1.webp'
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
            id: 'vm-tower',
            title: 'VM Tower',
            concept: 'VM Tower represents a seamless synthesis of contemporary architectural design and functional versatility.',
            meta: 'Mixed-Use Commercial',
            img: '/images/vm-tower/_DSC7115.webp'
        },
        {
            id: 'mewa',
            title: 'Mewa',
            concept: 'Located in Kerala, this proposed mixed-use development, seamlessly blends premium residential and commercial spaces. The contemporary design features exposed concrete, dark grey panels, and black metal accents, creating a clean and modern aesthetic. Deep recessed balconies provide passive shading while enhancing views, making the building well-suited to Kerala’s tropical climate.',
            meta: 'Mixed Use',
            img: '/images/mewa/1.webp'
        },
        {
            id: 'the-grid',
            title: 'The Grid',
            concept: 'The Grid is a contemporary residential development designed to explore the intersection of structural modularity and climate-responsive living. The project’s core philosophy is anchored in a rigorous, geometric grid that organizes the primary facade into distinct, readable volumes. By extruding these white, cuboid frames, the architecture creates deep, sheltered balcony spaces that extend the interior living environment outward while providing essential solar shading for the residents.',
            meta: 'Apartment',
            img: '/images/the-grid/1.webp'
        },
        {
            id: 'masjid',
            title: 'Palakkad Kizhake Jumah Masjid',
            concept: 'The architectural concept centers on the interplay of purity, light, and geometry. The design utilizes a bold circular footprint for the main prayer hall, symbolizing eternity and spiritual focus. By juxtaposing stark, white contemporary massing with classical Islamic elements—such as pointed arches and grand ribbed domes—the design bridges historical reverence with future-forward aesthetics.',
            meta: 'Religious Architecture',
            img: '/images/masjid/1.webp'
        },
        {
            id: 'komachi-park',
            title: 'Komachi Park',
            concept: 'Komachi Park is a large cultural and ecological project that brings together creative spaces, learning areas, and hospitality in one vibrant destination.',
            meta: 'Hospitality & Master Planning',
            img: '/images/komachi-park/PHOTO 1.webp'
        }
    ];`;

const startIndex = content.indexOf('const projects = [');
const endIndex = content.indexOf('];', startIndex) + 2;

const newContent = content.substring(0, startIndex) + newArrayCode + content.substring(endIndex);
fs.writeFileSync('src/app/projects/page.js', newContent, 'utf8');
console.log('Successfully reordered projects');
