const fs = require('fs');
const pageJs = fs.readFileSync('c:/Users/jasil/OneDrive/Desktop/ut-arch/src/app/page.js', 'utf8');
const contactJs = fs.readFileSync('c:/Users/jasil/OneDrive/Desktop/ut-arch/src/app/contact/page.js', 'utf8');

const footerMatch = pageJs.match(/{\/\* Footer \*\/}[\s\S]*?<\/footer>/);
if (footerMatch) {
    const footerContent = footerMatch[0];
    const newContactJs = contactJs.replace(/<footer[\s\S]*?<\/footer>/, footerContent);
    fs.writeFileSync('c:/Users/jasil/OneDrive/Desktop/ut-arch/src/app/contact/page.js', newContactJs, 'utf8');
    console.log('Successfully updated contact/page.js');
} else {
    console.log('Could not find footer in page.js');
}
