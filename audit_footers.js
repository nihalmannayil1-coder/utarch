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

    // Find border-t line and log it
    const match = content.match(/<div className="([^"]*border-t[^"]*)">/);
    if (match) {
        console.log(f + ':\n  ' + match[1] + '\n');
    } else {
        console.log(f + ': NO FOOTER FOUND\n');
    }
});
