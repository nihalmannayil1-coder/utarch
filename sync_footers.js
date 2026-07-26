const fs = require('fs');

const targetFooter = `                {/* Footer */}
                <footer className="footer" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '15vh', paddingBottom: '5vh', height: '100vh' }}>
                    <div className="flex flex-col items-center justify-center flex-grow">
                        <Link href="/contact" style={{ textDecoration: 'none' }}>
                            <h2 className="footer-title">Let&apos;s Design.</h2>
                        </Link>
                    </div>
                    
                    <div className="w-full max-w-[1500px] mx-auto flex flex-row justify-between items-center gap-5 border-t border-[rgba(144,26,23,0.08)] pt-6 pb-6 px-4 md:px-[4vw]">
                        <div className="text-[0.8rem] opacity-75 tracking-wider">
                            <span>© 2023 URBANTROP ARCHITECTURE</span>
                        </div>
                        <div className="flex gap-6 items-center ml-auto">
                            <a 
                                href="https://www.instagram.com/urbantrop_architects?igsh=MW11eHJ5YmtoZmEwZg==" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="Instagram"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </a>
                            <a 
                                href="https://www.linkedin.com/company/135443924/admin/dashboard/" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="LinkedIn"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                    <rect x="2" y="9" width="4" height="12"></rect>
                                    <circle cx="4" cy="4" r="2"></circle>
                                </svg>
                            </a>
                            <a 
                                href="https://wa.me/message/KE7LTT4ETVAYN1" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="WhatsApp"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" />
                                    <path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0 -1h-1a.5.5 0 0 0 0 1" />
                                </svg>
                            </a>
                            <a 
                                href="https://youtube.com/@urbantroparchitecture?si=uymXmsWCWWTnVyj7" 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="YouTube"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                                </svg>
                            </a>
                            <a 
                                href="tel:+916238506040" 
                                className="text-[var(--text-primary)] opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-300"
                                aria-label="Phone"
                            >
                                <svg className="w-5 h-5 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                </svg>
                            </a>
                        </div>
                    </div>
                </footer>`;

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

    const startIdx = content.indexOf('{/* Footer */}');
    const endIdx = content.indexOf('</footer>') + 9;

    if (startIdx !== -1 && endIdx !== -1) {
        content = content.substring(0, startIdx) + targetFooter + content.substring(endIdx);
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log('Updated exactly:', f);
    } else {
        console.log('Could not find footer tags in', f);
    }
});
