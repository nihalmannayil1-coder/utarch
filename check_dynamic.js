const fs = require('fs');
let p = 'c:/Users/jasil/OneDrive/Desktop/ut-arch/src/app/projects/[category]/page.js';
if (fs.existsSync(p)) {
    let c = fs.readFileSync(p, 'utf8');
    const match = c.match(/<footer[^>]*>/);
    console.log(match ? 'Found footer: ' + match[0] : 'No footer');
    const fallback = c.match(/<div className="([^"]*border-t[^"]*)">/);
    console.log('Bottom line: ' + (fallback ? fallback[1] : 'not found'));
} else console.log('File not found');
