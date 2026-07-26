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
        
        // Target 1: The w-[90%] ... w-full string
        content = content.replace(/<div className="w-\[90%\] max-w-\[1400px\] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-\[rgba\(144,26,23,0\.08\)\] pt-6 w-full">/g, '<div className="w-[90%] max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-[rgba(144,26,23,0.08)] pt-6 pb-6">');
        
        // Target 2: The w-full max-w-[1500px] string
        content = content.replace(/<div className="w-full max-w-\[1500px\] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-\[rgba\(144,26,23,0\.06\)\] pt-6 pb-6 px-4 md:px-\[4vw\]">/g, '<div className="w-[90%] max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-5 border-t border-[rgba(144,26,23,0.08)] pt-6 pb-6">');

        fs.writeFileSync(p, content, 'utf8');
        console.log('Updated ' + f);
    }
});
