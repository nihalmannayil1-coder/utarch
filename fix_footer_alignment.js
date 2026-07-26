const fs = require('fs');

const files = [
    'src/app/page.js',
    'src/app/about/page.js',
    'src/app/contact/page.js',
    'src/app/services/page.js',
    'src/app/projects/page.js',
    'src/app/projects/[category]/page.js',
];

files.forEach(f => {
    const fullPath = 'c:/Users/jasil/OneDrive/Desktop/ut-arch/' + f;
    let content = fs.readFileSync(fullPath, 'utf8');

    // Fix copyright div - remove order classes, keep it simple
    content = content.replace(
        /<div className="text-\[0\.8rem\] opacity-75 tracking-wider order-2 md:order-1">/g,
        '<div className="text-[0.8rem] opacity-75 tracking-wider">'
    );

    // Fix icons div - remove order classes
    content = content.replace(
        /<div className="flex gap-6 items-center order-1 md:order-2">/g,
        '<div className="flex gap-6 items-center">'
    );

    // Fix container - remove flex-col on mobile so it stays row always
    content = content.replace(
        /className="(w-\[90%\]|w-full) max-w-\[1[45]00px\] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-\[rgba\(144,26,23,0\.08\)\] pt-6 pb-6( px-4 md:px-\[4vw\])?"/g,
        (match) => {
            // replace flex-col md:flex-row with just flex-row
            return match.replace('flex flex-col md:flex-row', 'flex flex-row');
        }
    );

    fs.writeFileSync(fullPath, content, 'utf8');
    console.log('Updated:', f);
});
