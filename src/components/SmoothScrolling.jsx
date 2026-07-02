"use client";

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrolling({ children }) {
    const pathname = usePathname();
    const lenisRef = useRef(null);

    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        lenisRef.current = lenis;

        lenis.on('scroll', ScrollTrigger.update);

        const tickHandler = (time) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tickHandler);
        
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tickHandler);
            lenis.destroy();
        };
    }, []);

    useEffect(() => {
        if (lenisRef.current) {
            // Check for hash link scrolling (e.g. /#hero)
            const hash = window.location.hash;
            if (hash) {
                const target = document.querySelector(hash);
                if (target) {
                    setTimeout(() => {
                        lenisRef.current.scrollTo(target, { immediate: true });
                    }, 50);
                    return;
                }
            }
            // Default page navigation: scroll to top instantly behind preloader
            lenisRef.current.scrollTo(0, { immediate: true });
        }
    }, [pathname]);

    return <>{children}</>;
}
