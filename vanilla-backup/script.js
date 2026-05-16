// Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time)=>{
  lenis.raf(time * 1000)
})
gsap.ticker.lagSmoothing(0)

// Preloader Animation
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    // Animate progress bar
    tl.to('.progress-bar', {
        width: '100%',
        duration: 1.5,
        ease: 'power3.inOut'
    })
    // Show text
    .to('.preloader-text', {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
    }, "-=0.5")
    // Hide preloader
    .to('.preloader', {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
        delay: 0.5
    })
    // Hero Text Reveal
    .from('.hero-title .word', {
        y: '110%',
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out'
    }, "-=0.5")
    .to('.hero-tagline', {
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
    }, "-=0.5")
    .to('.scroll-indicator', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out'
    }, "-=0.5");
});

// ScrollTrigger Animations for Projects
const projects = document.querySelectorAll('.project-section');

projects.forEach((project, i) => {
    const img = project.querySelector('.project-img');
    const info = project.querySelector('.project-info');

    // Image Parallax Effect
    gsap.to(img, {
        scale: 1,
        y: "10%",
        ease: "none",
        scrollTrigger: {
            trigger: project,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // Text Reveal on scroll
    gsap.to(info, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: project,
            start: "top 60%",
            toggleActions: "play reverse play reverse"
        }
    });
});

// Footer Animation
gsap.from('.footer-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    }
});

// Subtle Canvas Background Animation (Geometric Lines)
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Draw slow moving architectural lines
let time = 0;
function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;

    const spacing = 50;
    
    ctx.beginPath();
    // Vertical lines
    for(let x = 0; x < width; x += spacing) {
        let offset = Math.sin(time + x * 0.01) * 20;
        ctx.moveTo(x, 0);
        ctx.lineTo(x + offset, height);
    }
    // Horizontal lines
    for(let y = 0; y < height; y += spacing) {
        let offset = Math.cos(time + y * 0.01) * 20;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y + offset);
    }
    
    // A single red accent line that moves slowly
    ctx.strokeStyle = 'rgba(184, 29, 29, 0.2)'; // Accent Red
    ctx.moveTo(width / 2 + Math.sin(time * 0.5) * 200, 0);
    ctx.lineTo(width / 2 - Math.sin(time * 0.5) * 200, height);
    
    ctx.stroke();

    time += 0.005;
    requestAnimationFrame(draw);
}

draw();
