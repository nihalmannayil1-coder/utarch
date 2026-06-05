"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const projectData = [
    {
        title: "Culina Apex",
        concept: "Brutalist minimalism harmonized with natural light and geometric flow.",
        img: "/images/slide1.png"
    },
    {
        title: "Social Void",
        concept: "A central hearth sculpted from warm cedar, textured slate, and refined steel.",
        img: "/images/slide2.png"
    },
    {
        title: "Tropical Retreat",
        concept: "Seamless outdoor integration framed by lush foliage and premium organic textiles.",
        img: "/images/slide3.png"
    }
];

export default function HeroSlider() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    // Individual asynchronous Ken Burns animations for organic motion
    const kenBurnsAnimations = [
        {
            animate: { scale: [1.02, 1.08, 1.02], x: [0, 10, 0], y: [0, -8, 0] },
            transition: { duration: 18, repeat: Infinity, ease: "linear" }
        },
        {
            animate: { scale: [1.08, 1.02, 1.08], x: [0, -8, 0], y: [0, 10, 0] },
            transition: { duration: 22, repeat: Infinity, ease: "linear" }
        },
        {
            animate: { scale: [1.03, 1.10, 1.03], x: [0, 8, 0], y: [0, -10, 0] },
            transition: { duration: 20, repeat: Infinity, ease: "linear" }
        }
    ];

    return (
        <div 
            style={{ 
                position: "relative", 
                width: isMobile ? "94%" : "92%", 
                maxWidth: "1400px",
                height: isMobile ? "75vh" : "75vh", 
                marginTop: isMobile ? "2vh" : "8vh", 
                overflow: "hidden", 
                backgroundColor: "#FFFFFF", // serves as solid white lines between panels
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                gap: isMobile ? "4px" : "12px",
                borderRadius: "4px"
            }}
        >
            {/* 3 Split Interactive Panels */}
            {projectData.map((project, index) => {
                const isHovered = hoveredIndex === index;
                const isAnyHovered = hoveredIndex !== null;

                // Responsive flex width / height calculations
                const getFlexValue = () => {
                    if (isMobile) return 1;
                    if (isHovered) return 1.5;
                    if (isAnyHovered) return 0.75;
                    return 1;
                };

                return (
                    <motion.div
                        key={index}
                        onMouseEnter={() => !isMobile && setHoveredIndex(index)}
                        onMouseLeave={() => !isMobile && setHoveredIndex(null)}
                        onTouchStart={() => isMobile && setHoveredIndex(index === hoveredIndex ? null : index)}
                        style={{
                            position: "relative",
                            flex: getFlexValue(),
                            height: isMobile ? "33.33%" : "100%",
                            overflow: "hidden",
                            cursor: "pointer",
                            transition: "flex 0.6s cubic-bezier(0.16, 1, 0.3, 1), height 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
                        }}
                    >
                        {/* Ken Burns Breathing Image */}
                        <motion.div
                            animate={kenBurnsAnimations[index].animate}
                            transition={kenBurnsAnimations[index].transition}
                            style={{
                                position: "absolute",
                                width: "100%",
                                height: "100%",
                                transition: "filter 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                                filter: isHovered 
                                    ? "blur(0px) brightness(1.05)" 
                                    : isAnyHovered 
                                        ? "blur(2px) brightness(0.6)" 
                                        : "blur(0px) brightness(0.9)"
                            }}
                        >
                            <Image 
                                src={project.img} 
                                alt={project.title} 
                                fill 
                                priority={index === 0} 
                                sizes="(max-width: 768px) 100vw, 33vw"
                                style={{ objectFit: "cover" }} 
                            />
                        </motion.div>

                        {/* Interactive Frost/Shadow Overlay */}
                        <div
                            style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                width: "100%",
                                height: "100%",
                                background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.75) 100%)",
                                transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                                opacity: isHovered ? 0.3 : isAnyHovered ? 0.8 : 0.5,
                                pointerEvents: "none",
                                zIndex: 1
                            }}
                        />

                        {/* Architectural Typography Labels */}
                        <div 
                            style={{ 
                                position: "absolute", 
                                bottom: isMobile ? "2.5vh" : "6vh", 
                                left: "2rem", 
                                right: "2rem", 
                                zIndex: 10, 
                                color: "#FFFFFF",
                                pointerEvents: "none"
                            }}
                        >
                            {/* Slide Number Indicator */}
                            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
                                <span style={{ fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.25em", opacity: 0.7 }}>
                                    {`UT.0${index + 1}`}
                                </span>
                                <motion.div
                                    style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.4)" }}
                                    animate={{ width: isHovered ? "50px" : "15px" }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                />
                            </div>

                            {/* Project Title */}
                            <h3 
                                style={{ 
                                    fontSize: "clamp(1.2rem, 1.8vw, 2.5rem)", 
                                    fontWeight: 200, 
                                    textTransform: "uppercase", 
                                    letterSpacing: "0.08em", 
                                    margin: 0, 
                                    lineHeight: 1.2,
                                    textShadow: "0 2px 10px rgba(0,0,0,0.3)"
                                }}
                            >
                                {project.title}
                            </h3>

                            {/* Expandable Concept Description */}
                            <motion.p
                                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                animate={{
                                    height: isHovered || (isMobile && isHovered) ? "auto" : 0,
                                    opacity: isHovered || (isMobile && isHovered) ? 0.85 : 0,
                                    marginTop: isHovered || (isMobile && isHovered) ? 8 : 0
                                }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                style={{
                                    fontSize: "clamp(0.8rem, 1.1vw, 1.05rem)",
                                    fontWeight: 300,
                                    lineHeight: 1.5,
                                    color: "#F5F5F5",
                                    margin: 0,
                                    overflow: "hidden"
                                }}
                            >
                                {project.concept}
                            </motion.p>
                        </div>
                    </motion.div>
                );
            })}


        </div>
    );
}
