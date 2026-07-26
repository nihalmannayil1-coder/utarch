const fs = require('fs');
const files = [
    'src/app/page.js',
    'src/app/about/page.js',
    'src/app/services/page.js',
    'src/app/projects/page.js',
    'src/app/contact/page.js'
];
files.forEach(f => {
    let p = 'c:/Users/jasil/OneDrive/Desktop/ut-arch/' + f;
    if (fs.existsSync(p)) {
        let content = fs.readFileSync(p, 'utf8');
        const fallback = content.match(/<div className="([^"]*border-t[^"]*)">/);
        console.log(f + ': ' + (fallback ? fallback[1] : 'not found'));
    }
});
