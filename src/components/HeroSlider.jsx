"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
    "/images/slide1.png",
    "/images/slide2.png",
    "/images/slide3.png"
];

export default function HeroSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, 5000); // Change image every 5 seconds
        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 0, overflow: "hidden", backgroundColor: "var(--bg-primary)" }}>
            <AnimatePresence initial={false}>
                <motion.img
                    key={currentIndex}
                    src={slides[currentIndex]}
                    alt={`Hero Slide ${currentIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 1.5, ease: "easeInOut" }, scale: { duration: 6, ease: "easeOut" } }}
                    style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(6px)" }}
                />
            </AnimatePresence>
            
        </div>
    );
}
