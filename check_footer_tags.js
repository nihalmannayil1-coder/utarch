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
        const match = content.match(/<footer[^>]*>/);
        console.log(f + ': ' + (match ? match[0] : 'not found'));
    }
});
