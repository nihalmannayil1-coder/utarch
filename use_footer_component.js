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

    // 1. Find the footer tags
    const startIdx = content.indexOf('<footer');
    const endIdx = content.indexOf('</footer>');

    if (startIdx !== -1 && endIdx !== -1) {
        // Replace with <Footer />
        content = content.substring(0, startIdx) + '<Footer />' + content.substring(endIdx + 9);
        
        // 2. Add the import if not present
        if (!content.includes('import Footer from "@/components/Footer"')) {
            // Find the last import
            let lastImportIdx = content.lastIndexOf('import ');
            if (lastImportIdx !== -1) {
                let endOfLastImport = content.indexOf(';', lastImportIdx);
                if (endOfLastImport !== -1) {
                    content = content.substring(0, endOfLastImport + 1) + '\nimport Footer from "@/components/Footer";' + content.substring(endOfLastImport + 1);
                } else {
                    content = 'import Footer from "@/components/Footer";\n' + content;
                }
            } else {
                content = 'import Footer from "@/components/Footer";\n' + content;
            }
        }
        
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Successfully componentized:', f);
    } else {
        console.log('Could not find footer tags in', f);
    }
});
