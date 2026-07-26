const fs = require('fs');
const getFooter = f => {
    let content = fs.readFileSync('c:/Users/jasil/OneDrive/Desktop/ut-arch/src/app/' + f, 'utf8');
    let match = content.match(/<div className="([^"]*border-t[^"]*)">/);
    return match ? match[1] : null;
};
const contact = getFooter('contact/page.js');
console.log('contact:', contact);
console.log('about matches?', getFooter('about/page.js') === contact);
console.log('projects matches?', getFooter('projects/page.js') === contact);
console.log('projects/[category] matches?', getFooter('projects/[category]/page.js') === contact);
