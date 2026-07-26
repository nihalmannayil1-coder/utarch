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

    // Add ml-auto to the icons container to force it to the right
    const oldIconsDiv = '<div className="flex gap-6 items-center">';
    const newIconsDiv = '<div className="flex gap-6 items-center ml-auto">';
    
    if (content.includes(oldIconsDiv)) {
        content = content.replace(oldIconsDiv, newIconsDiv);
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated:', f);
    } else if (content.includes(newIconsDiv)) {
        console.log('Already has ml-auto:', f);
    } else {
        console.log('WARNING - icons div not found:', f);
    }
});
