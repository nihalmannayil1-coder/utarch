const fs = require('fs');
const path = require('path');
function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('page.js')) {
            results.push(file);
        }
    });
    return results;
}
const pages = walk('c:/Users/jasil/OneDrive/Desktop/ut-arch/src/app');
pages.forEach(p => {
    let c = fs.readFileSync(p, 'utf8');
    const fallback = c.match(/<div className="([^"]*border-t[^"]*)">/);
    if (fallback) console.log(p.replace(/\\/g, '/') + ': ' + fallback[1]);
});
