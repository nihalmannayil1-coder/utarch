const fs = require('fs');
const pages = [
  'src/app/page.js',
  'src/app/about/page.js',
  'src/app/projects/page.js',
  'src/app/services/page.js',
  'src/app/contact/page.js'
];
const emailIconCode = `                        <a 
                            href="mailto:urbantroparchitecture@gmail.com" 
                            className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                            aria-label="Email"
                        >
                            <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </a>`;

for (const page of pages) {
  if (fs.existsSync(page)) {
    let content = fs.readFileSync(page, 'utf8');
    
    // Check if it already has the email icon to avoid duplicates
    if (content.includes('aria-label="Email"')) {
      console.log('Email icon already present in ' + page);
      continue;
    }

    const ytIndex = content.indexOf('aria-label="YouTube"');
    if (ytIndex !== -1) {
      // Find the closing </a> for YouTube
      const closeATag = content.indexOf('</a>', ytIndex);
      if (closeATag !== -1) {
         const insertPos = closeATag + 4;
         content = content.substring(0, insertPos) + '\n' + emailIconCode + content.substring(insertPos);
         fs.writeFileSync(page, content, 'utf8');
         console.log('Updated ' + page);
      }
    } else {
      console.log('YouTube icon not found in ' + page);
    }
  }
}
