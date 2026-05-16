"use client";

import { useEffect, useRef } from 'react';

export default function CanvasBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;
        let animationFrameId;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resize);
        resize();

        let time = 0;
        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            ctx.strokeStyle = 'rgba(144, 26, 23, 0.05)';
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
            
            // Red accent line
            ctx.strokeStyle = 'rgba(184, 29, 29, 0.2)';
            ctx.moveTo(width / 2 + Math.sin(time * 0.5) * 200, 0);
            ctx.lineTo(width / 2 - Math.sin(time * 0.5) * 200, height);
            
            ctx.stroke();

            time += 0.005;
            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas 
            ref={canvasRef} 
            id="hero-canvas" 
            style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, opacity: 1, pointerEvents: 'none' }}
        />
    );
}
