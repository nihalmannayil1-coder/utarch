"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const projectData = [
    {
        title: "Culina Apex",
        concept: "Brutalist minimalism harmonized with natural light and geometric flow.",
        img: "/images/slide1.webp"
    },
    {
        title: "Social Void",
        concept: "A central hearth sculpted from warm cedar, textured slate, and refined steel.",
        img: "/images/slide2.webp"
    },
    {
        title: "Tropical Retreat",
        concept: "Seamless outdoor integration framed by lush foliage and premium organic textiles.",
        img: "/images/slide3.webp"
    }
];

const panelImages = [
    ["/images/slide1.webp", "/images/slideshow/1.3.webp"],
    ["/images/slide2.webp", "/images/slideshow/3.3.webp"],
    ["/images/slide3.webp", "/images/slideshow/_DSC7115.webp"]
];

export default function HeroSlider() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [isMobile, setIsMobile] = useState(false);
    const [currentImageIndices, setCurrentImageIndices] = useState([0, 0, 0]);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndices(prev => prev.map(val => (val === 0 ? 1 : 0)));
        }, 5000);
        return () => clearInterval(interval);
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
                marginTop: isMobile ? "10vh" : "14vh", 
                overflow: "hidden", 
                backgroundColor: "#FFFFFF", // serves as solid white lines between panels
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                gap: isMobile ? "4px" : "12px",
                borderRadius: "4px"
            }}
        >
            {/* 3 Split Interactive Panels */}
            {panelImages.map((images, index) => {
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
                            {images.map((imgSrc, imgIdx) => {
                                const isActive = currentImageIndices[index] === imgIdx;
                                return (
                                    <motion.div
                                        key={imgSrc}
                                        initial={{ opacity: imgIdx === 0 ? 1 : 0 }}
                                        animate={{ opacity: isActive ? 1 : 0 }}
                                        transition={{ duration: 1.5, ease: "easeInOut" }}
                                        style={{
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                            width: "100%",
                                            height: "100%"
                                        }}
                                    >
                                        <Image 
                                            src={imgSrc} 
                                            alt={`Slide ${index + 1} Image ${imgIdx + 1}`} 
                                            fill 
                                            priority={true} 
                                            quality={95}
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            style={{ objectFit: "cover" }} 
                                        />
                                    </motion.div>
                                );
                            })}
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


                    </motion.div>
                );
            })}


        </div>
    );
}
