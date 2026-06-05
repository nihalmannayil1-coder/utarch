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
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Architecture-Interior-Landscape.png" alt="Architecture + Interior + Landscape" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Architecture + Interior",
            desc: "We transform existing properties through tailored design solutions, offering exterior enhancements and complete interior makeovers from planning to completion.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Architecture-Interior.png" alt="Architecture + Interior" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Interior + Landscape + Facade",
            desc: "We seamlessly combine interior design, landscape planning, and facade enhancement to create beautiful, functional, and visually striking living spaces.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Interior-Landscape-Facade.png" alt="Interior + Landscape + Facade" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Interior Design",
            desc: "We deliver comprehensive interior design solutions, guiding every stage from design concepts and technical drawings to site supervision and project completion.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Interior-Design.png" alt="Interior Design" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Renovation and Retrofitting of Buildings",
            desc: "We reimagine existing properties through strategic design interventions, creating refreshed and functional spaces with minimal structural modifications.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Renovation-Retrofitting.png" alt="Renovation and Retrofitting of Buildings" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Project Management",
            desc: "We facilitate effective project management solutions, ensuring smooth coordination, reduced risks, and successful project delivery from start to finish.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Project-Management.png" alt="Project Management" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Show Flats for Developers",
            desc: "We design immersive show flats that combine elegance and functionality, showcasing the property's finest features to leave a lasting impression on potential buyers.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Show-Flats-for-Developers.png" alt="Show Flats for Developers" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Mechanical + Electrical + Plumbing (MEP)",
            desc: "We partner with experienced industry experts to deliver dependable solutions that ensure the success of every project.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/MECHANICAL-ELECTRICAL-PLUMBING-MEP.png" alt="Mechanical + Electrical + Plumbing (MEP)" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Landscape Design",
            desc: "We create customized landscape designs that blend natural beauty with practical functionality, enhancing the character and usability of every outdoor space.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Landscape-Design.png" alt="Landscape Design" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Architecture Conservation",
            desc: "We provide comprehensive conservation services, from detailed analysis and restoration planning to ongoing maintenance, safeguarding the integrity of every structure.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Architecture-Conservation.png" alt="Architecture Conservation" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Urban Design",
            desc: "We provide urban design services that strategically plan and shape the physical and social environment of cities, creating vibrant, sustainable, and inclusive urban spaces.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Urban-Design.png" alt="Urban Design" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
            )
        },
        {
            title: "Graphic Design",
            desc: "We work with trusted and experienced professionals who deliver the best solutions for your project.",
            icon: (
                <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image src="/services-icons/Graphic-Design.png" alt="Graphic Design" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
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
        gsap.from('.services-hero-title .word', {
            y: '110%',
            duration: 1,
            stagger: 0.1,
            ease: 'power4.out',
            delay: 0.1
        });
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
                {/* Hero Header */}
                <header className="px-4 md:px-[5vw] mb-16 md:mb-24 flex flex-col items-center text-center md:items-start md:text-left">
                    <span className="ml-0 md:ml-[8vw] lg:ml-[10vw] text-[0.85rem] uppercase tracking-[0.2em] text-[var(--text-secondary)] font-bold mb-4">Core Competencies</span>
                    <h1 className="services-hero-title text-[clamp(2.5rem,7vw,7rem)] font-light leading-[0.95] mb-6 text-[var(--text-primary)]">
                        <span className="line"><span className="word">Our Services.</span></span>
                    </h1>
                    <p className="md:ml-[8vw] lg:ml-[10vw] text-[1.05rem] font-light leading-[1.8] text-[var(--text-secondary)] max-w-[600px] mt-2 px-4 md:px-0">
                        We offer a bespoke, end-to-end suite of spatial and structural design services, meticulously planning, designing, and managing every detail from raw concept to finished execution.
                    </p>
                </header>

                {/* Services Grid */}
                <section className="px-4 md:px-[5vw] pb-24 md:pb-[15vh]" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '2rem', maxWidth: '1400px', width: '100%' }}>
                        {services.map((service, idx) => (
                                <div
                                    key={idx}
                                    style={{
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
                                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                        <span style={{ fontSize: '0.82rem', fontWeight: 600, letterSpacing: '0.25em', color: '#901A17', marginBottom: '1.1rem', display: 'block', textTransform: 'uppercase' }}>
                                            {(idx + 1).toString().padStart(2, '0')}
                                        </span>
                                        <h3 style={{ fontSize: '1.15rem', fontWeight: 500, color: '#901A17', marginBottom: '1rem', lineHeight: 1.35, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                            {service.title}
                                        </h3>
                                        <p style={{ fontSize: '0.92rem', fontWeight: 300, lineHeight: 1.9, color: '#B35C5A' }}>
                                            {service.desc}
                                        </p>
                                    </div>
                                    <div style={{ width: '100%', marginTop: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '240px', color: '#901A17' }}>
                                        {service.icon}
                                    </div>
                                </div>
                        ))}
                    </div>
                </section>

                {/* Our Process Section */}
                <section className="process-section px-4 md:px-[5vw] py-16 md:py-32 flex flex-col items-center">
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

            </main>
        </div>
    );
}
