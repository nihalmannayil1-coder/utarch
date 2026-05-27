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

            const isMobile = width < 768;
            const cx = width * -0.05; // Placed slightly off-screen bottom-left for dynamic sweeping arcs
            const cy = height * 1.05;
            const maxRadius = Math.max(width, height) * 1.5;
            const step = isMobile ? 35 : 45; // Density of contour lines

            // 1. Draw static survey ticks/coordinate crosshairs for architectural blueprint structure
            ctx.strokeStyle = 'rgba(144, 26, 23, 0.06)';
            ctx.lineWidth = 0.8;
            const tickSpacing = isMobile ? 180 : 300;
            for (let tx = tickSpacing; tx < width; tx += tickSpacing) {
                for (let ty = tickSpacing; ty < height; ty += tickSpacing) {
                    ctx.beginPath();
                    ctx.moveTo(tx - 5, ty);
                    ctx.lineTo(tx + 5, ty);
                    ctx.moveTo(tx, ty - 5);
                    ctx.lineTo(tx, ty + 5);
                    ctx.stroke();
                }
            }

            // 2. Draw Topographic Contour Lines
            let contourIndex = 0;
            for (let r = 60; r < maxRadius; r += step) {
                const isIndexContour = contourIndex % 5 === 0;
                
                // Index contours are bolder and darker to represent major elevation steps
                ctx.strokeStyle = isIndexContour ? 'rgba(144, 26, 23, 0.22)' : 'rgba(144, 26, 23, 0.11)';
                ctx.lineWidth = isIndexContour ? 1.1 : 0.65;
                
                ctx.beginPath();
                const numPoints = isMobile ? 80 : 140; // Maintain performance while keeping curves ultra-smooth
                
                for (let i = 0; i <= numPoints; i++) {
                    const angle = (i / numPoints) * Math.PI * 0.5; // Only need to sweep from 0 to 90 degrees to cover bottom-left to top-right
                    
                    // Multi-frequency wave calculation for natural soil/terrain shapes
                    const dist1 = Math.sin(angle * 3.5 + time + r * 0.001) * (r * 0.05 + 10);
                    const dist2 = Math.cos(angle * 1.8 - time * 0.6 + r * 0.002) * (r * 0.03 + 6);
                    const dist3 = Math.sin(angle * 6.0 + time * 1.2) * 3;
                    
                    const distortion = dist1 + dist2 + dist3;
                    const radius = Math.max(10, r + distortion);
                    
                    const x = cx + Math.cos(angle) * radius;
                    const y = cy - Math.sin(angle) * radius; // Subtract because cy is bottom-anchored
                    
                    if (i === 0) {
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.stroke();

                // 3. Draw Elevation Labels on Index Contours (e.g. +105.0m, +110.0m)
                if (isIndexContour && r >= 200) {
                    // Lock text labels along a beautiful diagonal sweep
                    const labelAngle = Math.PI * 0.22;
                    
                    const dist1 = Math.sin(labelAngle * 3.5 + time + r * 0.001) * (r * 0.05 + 10);
                    const dist2 = Math.cos(labelAngle * 1.8 - time * 0.6 + r * 0.002) * (r * 0.03 + 6);
                    const dist3 = Math.sin(labelAngle * 6.0 + time * 1.2) * 3;
                    const distortion = dist1 + dist2 + dist3;
                    const radius = Math.max(10, r + distortion);
                    
                    const textX = cx + Math.cos(labelAngle) * radius;
                    const textY = cy - Math.sin(labelAngle) * radius;

                    // Ensure labels are visible on screen
                    if (textX > 50 && textX < width - 50 && textY > 50 && textY < height - 50) {
                        ctx.save();
                        ctx.font = "300 8px 'Nohemi', sans-serif";
                        ctx.fillStyle = "rgba(144, 26, 23, 0.65)";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";

                        const elevation = (100 + contourIndex * 2.5).toFixed(1);
                        const labelText = `+ ${elevation}m`;
                        const textWidth = ctx.measureText(labelText).width;

                        // Create clean masking background rectangle so lines don't cross through typography
                        ctx.fillStyle = "#FFFFFF";
                        ctx.fillRect(textX - textWidth/2 - 4, textY - 6, textWidth + 8, 12);

                        // Draw architectural label
                        ctx.fillStyle = "rgba(144, 26, 23, 0.65)";
                        ctx.fillText(labelText, textX, textY);
                        ctx.restore();
                    }
                }
                contourIndex++;
            }

            // 4. Draw Dashed Red Survey Datum / Section plane
            ctx.save();
            ctx.strokeStyle = 'rgba(144, 26, 23, 0.35)';
            ctx.lineWidth = 1.0;
            ctx.setLineDash([12, 4, 3, 4]); // Chain-dashed line
            ctx.beginPath();
            
            // Draw elegant sweep across the screen
            const secPoints = isMobile ? 30 : 60;
            for (let i = 0; i <= secPoints; i++) {
                const t = i / secPoints;
                const x = t * width;
                const y = height * 0.35 + t * height * 0.45 + Math.sin(t * Math.PI + time * 0.15) * 40;
                
                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();

            // Label the Section Boundary
            ctx.font = "500 7px 'Nohemi', sans-serif";
            ctx.fillStyle = "rgba(144, 26, 23, 0.70)";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.setLineDash([]); // Reset dash for text background mask
            
            // Draw labels at both ends
            const label1X = width * 0.1;
            const label1Y = height * 0.35 + 0.1 * height * 0.45 + Math.sin(0.1 * Math.PI + time * 0.15) * 40;
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(label1X - 32, label1Y - 6, 64, 12);
            ctx.fillStyle = "rgba(144, 26, 23, 0.70)";
            ctx.fillText("SURVEY DATUM A", label1X, label1Y);

            const label2X = width * 0.9;
            const label2Y = height * 0.35 + 0.9 * height * 0.45 + Math.sin(0.9 * Math.PI + time * 0.15) * 40;
            ctx.fillStyle = "#FFFFFF";
            ctx.fillRect(label2X - 32, label2Y - 6, 64, 12);
            ctx.fillStyle = "rgba(144, 26, 23, 0.70)";
            ctx.fillText("SURVEY DATUM A", label2X, label2Y);
            
            ctx.restore();

            // Increment time for slow breathing movement (extremely subtle and elegant)
            time += 0.0018;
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
