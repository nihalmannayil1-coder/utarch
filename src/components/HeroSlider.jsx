"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const panelImages = [
    ["/images/replacement.jpg", "/images/slideshow/1.3.webp"],
    ["/images/slide2.webp", "/images/slideshow/3.3.webp"],
    ["/images/slide3.webp", "/images/slideshow/_DSC7115.webp"]
];

export default function HeroSlider() {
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
            {/* 3 Split Panels */}
            {panelImages.map((images, index) => {
                return (
                    <div
                        key={index}
                        style={{
                            position: "relative",
                            flex: 1,
                            height: isMobile ? "33.33%" : "100%",
                            overflow: "hidden"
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
                                filter: "blur(0px) brightness(0.9)"
                            }}
                        >
                            {images.map((imgSrc, imgIdx) => {
                                const isActive = currentImageIndices[index] === imgIdx;
                                return (
                                    <motion.div
                                        key={`${imgSrc}-${imgIdx}`}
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
                                opacity: 0.5,
                                pointerEvents: "none",
                                zIndex: 1
                            }}
                        />
                    </div>
                );
            })}
        </div>
    );
}
