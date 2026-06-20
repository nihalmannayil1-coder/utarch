"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { gsap } from "gsap";

export default function PageTransition() {
    const pathname = usePathname();
    const preloaderRef = useRef(null);
    const progressBarRef = useRef(null);
    const textRef = useRef(null);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const preloader = preloaderRef.current;
        const progressBar = progressBarRef.current;
        const text = textRef.current;

        if (!preloader || !progressBar || !text) return;

        setIsAnimating(true);
        if (typeof window !== "undefined") {
            window.__pageTransitionActive = true;
        }

        // Reset state instantly to cover the viewport
        gsap.killTweensOf([preloader, progressBar, text]);
        gsap.set(preloader, { yPercent: 0, display: "flex" });
        gsap.set(progressBar, { width: "0%" });
        gsap.set(text, { opacity: 0, y: 20 });

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(preloader, { display: "none" });
                setIsAnimating(false);
                if (typeof window !== "undefined") {
                    window.__pageTransitionActive = false;
                    window.dispatchEvent(new Event("page-transition-complete"));
                }
            }
        });

        // Play the loading and slide-up transition animation
        tl.to(progressBar, { 
            width: "100%", 
            duration: 1.2, 
            ease: "power3.inOut" 
        })
        .to(text, { 
            opacity: 1, 
            y: 0, 
            duration: 0.4, 
            ease: "power2.out" 
        }, "-=0.8")
        .to(preloader, { 
            yPercent: -100, 
            duration: 0.9, 
            ease: "power4.inOut", 
            delay: 0.2 
        });

    }, [pathname]);

    return (
        <div 
            ref={preloaderRef} 
            className="preloader"
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100vh",
                backgroundColor: "var(--bg-primary)",
                zIndex: 10000,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <div 
                ref={textRef}
                className="preloader-text flex flex-col items-center justify-center text-center" 
                style={{ 
                    textTransform: 'lowercase', 
                    letterSpacing: 'normal',
                    marginBottom: '2rem'
                }}
            >
                <span className="font-medium tracking-[0.05em] text-[1.8rem] leading-none mb-1" style={{ color: 'var(--text-primary)' }}>urbantrop</span>
                <span className="font-light text-[0.95rem] tracking-[0.05em] leading-none" style={{ color: 'var(--text-primary)' }}>architecture.</span>
            </div>
            <div className="progress-bar-container">
                <div 
                    ref={progressBarRef}
                    className="progress-bar"
                ></div>
            </div>
        </div>
    );
}
