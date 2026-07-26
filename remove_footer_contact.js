const fs=require('fs');
const path=require('path');
const files=[
    'src/app/page.js',
    'src/app/services/page.js',
    'src/app/projects/page.js'
];
files.forEach(f=>{
    const p=path.join('c:/Users/jasil/OneDrive/Desktop/ut-arch',f);
    if(fs.existsSync(p)){
        let c=fs.readFileSync(p,'utf8');
        const regex = /<a href="mailto:nihal@urbantroparchitecture\.com"[\s\S]*?<\/a>\s*<a href="tel:\+916283506040"[\s\S]*?<\/a>/g;
        c = c.replace(regex, '');
        fs.writeFileSync(p,c,'utf8');
        console.log('Updated '+f);
    }
});
