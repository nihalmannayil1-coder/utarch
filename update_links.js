const fs=require('fs');
const path=require('path');
const files=[
    'src/app/page.js',
    'src/app/about/page.js',
    'src/app/services/page.js',
    'src/app/projects/page.js',
    'src/app/contact/page.js'
];
files.forEach(f=>{
    const p=path.join('c:/Users/jasil/OneDrive/Desktop/ut-arch',f);
    if(fs.existsSync(p)){
        let c=fs.readFileSync(p,'utf8');
        c=c.replace(/href="https:\/\/wa\.me\/916283506040"/g,'href="https://wa.me/message/KE7LTT4ETVAYN1"');
        c=c.replace(/href="https:\/\/youtube\.com"/g,'href="https://youtube.com/@urbantroparchitecture?si=uymXmsWCWWTnVyj7"');
        c=c.replace(/href="https:\/\/linkedin\.com"/g,'href="https://www.linkedin.com/company/135443924/admin/dashboard/"');
        fs.writeFileSync(p,c,'utf8');
        console.log('Updated '+f);
    }
});
