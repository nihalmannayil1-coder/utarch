"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";

gsap.registerPlugin(ScrollTrigger);

// ScrollReveal helper component declared at module level to prevent re-creation during renders
function ScrollRevealCard({ children, idx }) {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05 });
        
        const current = domRef.current;
        if (current) {
            observer.observe(current);
        }
        
        return () => {
            if (current) {
                observer.unobserve(current);
            }
        };
    }, []);

    const staggerDelay = `${(idx % 3) * 120}ms`;

    return (
        <div
            ref={domRef}
            className={`service-card-reveal-container service-card-hover-wrapper ${isVisible ? 'service-card-active' : ''}`}
            style={{
                transitionDelay: isVisible ? staggerDelay : '0ms',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2.5rem 2.8rem',
                borderRadius: '20px',
                border: '1px solid rgba(144,26,23,0.22)',
                backgroundColor: '#FFFFFF',
                boxShadow: '0 6px 30px rgba(144,26,23,0.07)',
                minHeight: '520px',
            }}
        >
            {children}
        </div>
    );
}

export default function ServicesPage() {
    const container = useRef(null);
    const [isMobile, setIsMobile] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [openSteps, setOpenSteps] = useState({});

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        if (window.scrollY > 50) setIsScrolled(true);
        window.addEventListener('resize', checkMobile);
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('resize', checkMobile);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const toggleStep = (index) => {
        setOpenSteps(prev => ({ ...prev, [index]: !prev[index] }));
    };

    const services = [
        {
            title: "Architecture + Interior + Landscape",
            desc: "A complete design solution for creating your ideal home, delivering thoughtful planning and expert development that seamlessly meets all your spatial and aesthetic requirements.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Architecture-Interior-Landscape.webp" alt="Architecture + Interior + Landscape" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Architecture + Interior",
            desc: "We transform existing properties through tailored design solutions, offering exterior enhancements and complete interior makeovers from planning to completion.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Architecture-Interior.webp" alt="Architecture + Interior" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Interior + Landscape + Facade",
            desc: "We seamlessly combine interior design, landscape planning, and facade enhancement to create beautiful, functional, and visually striking living spaces.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Interior-Landscape-Facade.webp" alt="Interior + Landscape + Facade" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Interior Design",
            desc: "We deliver comprehensive interior design solutions, guiding every stage from design concepts and technical drawings to site supervision and project completion.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Interior-Design.webp" alt="Interior Design" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Renovation and Retrofitting of Buildings",
            desc: "We reimagine existing properties through strategic design interventions, creating refreshed and functional spaces with minimal structural modifications.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Renovation-Retrofitting.webp" alt="Renovation and Retrofitting of Buildings" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Project Management",
            desc: "We facilitate effective project management solutions, ensuring smooth coordination, reduced risks, and successful project delivery from start to finish.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Project-Management.webp" alt="Project Management" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Show Flats for Developers",
            desc: "We design immersive show flats that combine elegance and functionality, showcasing the property's finest features to leave a lasting impression on potential buyers.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Show-Flats-for-Developers.webp" alt="Show Flats for Developers" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Mechanical + Electrical + Plumbing (MEP)",
            desc: "We partner with experienced industry experts to deliver dependable solutions that ensure the success of every project.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/MECHANICAL-ELECTRICAL-PLUMBING-MEP.webp" alt="Mechanical + Electrical + Plumbing (MEP)" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Landscape Design",
            desc: "We create customized landscape designs that blend natural beauty with practical functionality, enhancing the character and usability of every outdoor space.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Landscape-Design.webp" alt="Landscape Design" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Architecture Conservation",
            desc: "We provide comprehensive conservation services, from detailed analysis and restoration planning to ongoing maintenance, safeguarding the integrity of every structure.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Architecture-Conservation.webp" alt="Architecture Conservation" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Urban Design",
            desc: "We provide urban design services that strategically plan and shape the physical and social environment of cities, creating vibrant, sustainable, and inclusive urban spaces.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Urban-Design.webp" alt="Urban Design" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Graphic Design",
            desc: "We work with trusted and experienced professionals who deliver the best solutions for your project.",
            icon: (
                <div className="service-card-illustration-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Graphic-Design.webp" alt="Graphic Design" fill sizes="(max-width: 768px) 100vw, 340px" style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        }
    ];

    const processSteps = [
        { number: "01", title: "Contact Us", desc: "Reach out to us via WhatsApp, email, or phone to discuss your project." },
        { number: "02", title: "Client Consultation", desc: "Share project details, including requirements, location, site plans, and reference images. We can schedule a meeting if needed." },
        { number: "03", title: "Fee Proposal", desc: "We'll provide a customized scope of work, fee proposal, and payment schedule based on your project details." },
        { number: "04", title: "Token of Intent", desc: "We'll begin working on your project once the advance payment is received." },
        { number: "05", title: "Site Documentation", desc: "Our team will conduct a site visit to assess conditions, take measurements, and document the space through photos and videos." },
        { number: "06", title: "Mood Board Discussion", desc: "We'll hold a mood board session to ensure clarity on the design concept and align our team with your vision." },
        { number: "07", title: "Plan Development", desc: "We'll create single-line diagram, bubble diagram and furniture layout with the walls, doors & windows to understand spacial relationships, light, ventilation, considering vastu principles if necessary." },
        { number: "08", title: "3D Model Design", desc: "Explore your project in 3D model with our interactive walkthrough session for an easy visualisation." },
        { number: "09", title: "Client Review & Approval", desc: "Once approved, we'll proceed with rendered views." },
        { number: "10", title: "Final Realistic 3D Renders", desc: "We'll deliver high-quality, realistic rendered views." },
        { number: "11", title: "Selection of Materials", desc: "We'll finalize materials used in the design after rendered views are approved." },
        { number: "12", title: "BOQ & Detail Drawing Submission", desc: "We'll provide a comprehensive set of working drawings and a bill of quantities." },
        { number: "13", title: "Contractor Selection", desc: "We'll coordinate with you to select a suitable contractor." },
        { number: "14", title: "Material Board Submission", desc: "The contractor will submit a physical mood board for approval before proceeding with execution." },
        { number: "15", title: "Site Marking & Review", desc: "The contractor will mark the site, and we'll approve before work begins." },
        { number: "16", title: "Project Monitoring & Coordination", desc: "Our project head and site engineer will oversee the project, ensuring quality and adherence to our drawings and BOQ." },
        { number: "17", title: "Project Completion & Handover", desc: "We'll ensure the project is completed as per our drawings and BOQ, and be present during handover." },
        { number: "18", title: "Documentation", desc: "Our team will document the completed project through photographs and videography." }
    ];

    useGSAP(() => {
        gsap.from('.process-step-item', {
            scrollTrigger: {
                trigger: '.process-section',
                start: 'top 80%',
            },
            y: 40,
            opacity: 0,
            duration: 1,
            stagger: 0.05,
            ease: 'power2.out'
        });
    }, { scope: container });

    return (
        <div ref={container} style={{ minHeight: "100vh", position: "relative", backgroundColor: "transparent" }}>
            <div className="noise-overlay"></div>

            <Navbar />

            <main style={{ paddingTop: '15vh' }}>
                {/* Services Grid */}
                <section className="px-4 md:px-[5vw] pb-36 md:pb-[25vh]" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '2rem', maxWidth: '1400px', width: '100%' }}>
                        {services.map((service, idx) => {
                            return (
                                <ScrollRevealCard key={idx} idx={idx}>
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                        <span className="service-card-number" style={{ fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.25em', color: '#901A17', marginBottom: '1.1rem', display: 'block', textTransform: 'uppercase' }}>
                                            {(idx + 1).toString().padStart(2, '0')}
                                        </span>
                                        <h3 className="service-card-heading" style={{ fontSize: '1.15rem', fontWeight: 500, color: '#901A17', marginBottom: '1rem', lineHeight: 1.35, textTransform: 'uppercase', letterSpacing: '0.03em', transition: 'color 0.4s ease' }}>
                                            {service.title}
                                        </h3>
                                        <p className="service-card-description" style={{ fontSize: '0.92rem', fontWeight: 300, lineHeight: 1.9, color: '#B35C5A' }}>
                                            {service.desc}
                                        </p>
                                    </div>
                                    <div className="service-card-illustration" style={{ width: '100%', marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '240px', color: '#901A17' }}>
                                        {service.icon}
                                    </div>
                                </ScrollRevealCard>
                            );
                        })}
                    </div>
                </section>

                {/* Our Process Section */}
                <section className="process-section px-4 md:px-[5vw] pt-24 md:pt-48 pb-[80px] md:pb-[120px] flex flex-col items-center">
                    <div className="w-full max-w-[1500px]">
                        <div className="mb-16 flex flex-col items-start">
                            <h2 className="text-[3rem] md:text-[4.5rem] font-medium text-[#901A17] uppercase tracking-wide">
                                Our Process
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-12 md:gap-y-16">
                            {processSteps.map((step, index) => (
                                <div
                                    key={index}
                                    onClick={() => toggleStep(index)}
                                    className="process-step-item border-b border-[rgba(144,26,23,0.15)] pb-6 md:pb-8 cursor-pointer group hover:border-[rgba(144,26,23,0.4)] transition-colors duration-300 flex flex-col justify-start"
                                >
                                    <div className="flex justify-between items-center w-full">
                                        <div className="flex items-center gap-6">
                                            <span className="text-[1.2rem] md:text-[1.35rem] font-light text-[#901A17] opacity-40 group-hover:opacity-60 transition-opacity duration-300">
                                                {step.number}
                                            </span>
                                            <h4 className="text-[0.95rem] md:text-[1.05rem] font-medium tracking-wider text-[#901A17] uppercase">
                                                {step.title}
                                            </h4>
                                        </div>
                                        <span className="text-[1.4rem] font-light text-[#901A17] opacity-70">
                                            {openSteps[index] ? "−" : "+"}
                                        </span>
                                    </div>
                                    <div
                                        className="overflow-hidden transition-all duration-300 ease-in-out"
                                        style={{
                                            maxHeight: openSteps[index] ? "140px" : "0px",
                                            opacity: openSteps[index] ? 1 : 0,
                                            marginTop: openSteps[index] ? "1rem" : "0px"
                                        }}
                                    >
                                        <p className="text-[0.92rem] font-light leading-relaxed text-[var(--text-secondary)] pl-9 pr-2">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Minimalist Copyright & Socials Bottom */}
                <footer 
                    className="px-4 md:px-[5vw] max-w-[1500px] mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6 border-t border-[rgba(144,26,23,0.06)]"
                    style={{ marginTop: '80px', paddingTop: '40px', paddingBottom: '60px' }}
                >
                    <div className="text-[0.8rem] opacity-40 tracking-wider order-2 md:order-1">
                        © 2023 URBANTROP ARCHITECTURE
                    </div>
                    <div className="flex gap-6 items-center order-1 md:order-2">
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
                            href="https://linkedin.com" 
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
                            href="https://wa.me/917356518438" 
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
                            href="https://youtube.com" 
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
                    </div>
                </footer>

            </main>
        </div>
    );
}
