"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function ImageSequence() {
    const canvasRef = useRef(null);
    const frameCount = 121;
    
    // Create an object to hold the current frame index
    const seqInfo = useRef({ frame: 0 });
    
    // Array to hold preloaded images
    const imagesRef = useRef([]);

    // Preload images
    useEffect(() => {
        const currentPath = (index) => 
            `/frames hero/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`;

        for (let i = 0; i < frameCount; i++) {
            const img = new Image();
            img.src = currentPath(i);
            imagesRef.current.push(img);
        }
    }, []);

    useGSAP(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        // Function to draw image covering the canvas (like object-fit cover)
        const render = () => {
            if (!canvas || !ctx || imagesRef.current.length === 0) return;
            
            // Handle window resizing
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            const img = imagesRef.current[seqInfo.current.frame];
            
            if (img && img.complete) {
                // Calculate cover math
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;
                
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                // Darken the image slightly so text is readable
                ctx.globalAlpha = 0.5;
                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };

        // Render initial frame once the first image is loaded
        if (imagesRef.current[0]) {
            imagesRef.current[0].onload = render;
        }
        
        // Ensure rendering on resize
        window.addEventListener("resize", render);

        // ScrollTrigger animation
        gsap.to(seqInfo.current, {
            frame: frameCount - 1,
            snap: "frame",
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "+=800%", // Increased from 300% to 800% to significantly reduce animation speed
                scrub: 1.2, // Increased from 0.5 to 1.2 for butter-smooth interpolation
                pin: true,
                onUpdate: render // Render the canvas on every update
            }
        });

        return () => {
            window.removeEventListener("resize", render);
        };
    }, []);

    return (
        <canvas 
            ref={canvasRef} 
            style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                width: '100%', 
                height: '100%', 
                zIndex: 0,
                objectFit: 'cover' // fallback
            }}
        />
    );
}
