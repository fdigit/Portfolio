"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseVx: number;
    baseVy: number;
    radius: number;
    isAccent: boolean;
}

export default function ConstellationCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { resolvedTheme } = useTheme();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const isDark =
            resolvedTheme === "dark" ||
            document.documentElement.classList.contains("dark");

        // Palette matched to Swiss Studio Editorial (zero gradients, low opacity for crisp readability)
        const palette = isDark
            ? {
                  node: "234, 234, 240",
                  line: "234, 234, 240",
                  accent: "249, 115, 22",
                  nodeAlpha: 0.28,
                  accentNodeAlpha: 0.4,
                  lineMaxAlpha: 0.2,
                  cursorLineMaxAlpha: 0.38,
              }
            : {
                  node: "22, 24, 31",
                  line: "22, 24, 31",
                  accent: "234, 88, 12",
                  nodeAlpha: 0.24,
                  accentNodeAlpha: 0.38,
                  lineMaxAlpha: 0.18,
                  cursorLineMaxAlpha: 0.35,
              };

        const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        let prefersReducedMotion = reducedMotionQuery.matches;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let particles: Particle[] = [];
        let rafId: number | null = null;
        let isVisible = true;
        let isPageVisible = !document.hidden;

        const mouse = {
            x: 0,
            y: 0,
            active: false,
        };

        const getConfig = (w: number) => {
            const isMobile = w < 768;
            return {
                count: isMobile ? 28 : Math.min(72, Math.max(46, Math.floor((w * 52) / 1280))),
                linkDist: isMobile ? 105 : 140,
                cursorDist: isMobile ? 120 : 175,
                repelDist: isMobile ? 90 : 130,
                speed: isMobile ? 0.28 : 0.38,
            };
        };

        const createParticles = (w: number, h: number) => {
            const { count, speed } = getConfig(w);
            const next: Particle[] = [];
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;
                const mag = speed * (0.45 + Math.random() * 0.75);
                const vx = Math.cos(angle) * mag;
                const vy = Math.sin(angle) * mag;
                next.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx,
                    vy,
                    baseVx: vx,
                    baseVy: vy,
                    radius: 1.5 + Math.random() * 1.4,
                    isAccent: i % 6 === 0,
                });
            }
            return next;
        };

        const resize = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            const nextWidth = Math.max(1, Math.floor(rect.width));
            const nextHeight = Math.max(1, Math.floor(rect.height));
            const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

            const sizeChanged = nextWidth !== width || nextHeight !== height || nextDpr !== dpr;
            if (!sizeChanged) return;

            const prevWidth = width;
            const prevHeight = height;
            width = nextWidth;
            height = nextHeight;
            dpr = nextDpr;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const targetCount = getConfig(width).count;
            if (particles.length === 0 || Math.abs(particles.length - targetCount) > 10) {
                particles = createParticles(width, height);
            } else if (prevWidth > 0 && prevHeight > 0) {
                const scaleX = width / prevWidth;
                const scaleY = height / prevHeight;
                for (const p of particles) {
                    p.x = Math.min(width, Math.max(0, p.x * scaleX));
                    p.y = Math.min(height, Math.max(0, p.y * scaleY));
                }
            }

            if (prefersReducedMotion) {
                drawFrame(false);
            }
        };

        const drawFrame = (advance: boolean) => {
            const { linkDist, cursorDist, repelDist } = getConfig(width);
            const linkDistSq = linkDist * linkDist;
            const cursorDistSq = cursorDist * cursorDist;
            const repelDistSq = repelDist * repelDist;

            ctx.clearRect(0, 0, width, height);

            if (advance) {
                for (const p of particles) {
                    if (mouse.active) {
                        const dx = p.x - mouse.x;
                        const dy = p.y - mouse.y;
                        const distSq = dx * dx + dy * dy;

                        if (distSq > 0.01 && distSq < repelDistSq) {
                            const dist = Math.sqrt(distSq);
                            const force = (1 - dist / repelDist) * 0.14;
                            p.vx += (dx / dist) * force;
                            p.vy += (dy / dist) * force;
                        }
                    }

                    // Gently ease velocity back to natural drift so motion stays smooth and calm
                    p.vx += (p.baseVx - p.vx) * 0.035;
                    p.vy += (p.baseVy - p.vy) * 0.035;

                    // Clamp max speed to avoid jarring jumps
                    const maxSpeed = 1.6;
                    const currentSpeed = Math.hypot(p.vx, p.vy);
                    if (currentSpeed > maxSpeed) {
                        p.vx = (p.vx / currentSpeed) * maxSpeed;
                        p.vy = (p.vy / currentSpeed) * maxSpeed;
                    }

                    p.x += p.vx;
                    p.y += p.vy;

                    // Soft edge bounce
                    if (p.x < 0) {
                        p.x = 0;
                        p.vx = Math.abs(p.vx);
                        p.baseVx = Math.abs(p.baseVx);
                    } else if (p.x > width) {
                        p.x = width;
                        p.vx = -Math.abs(p.vx);
                        p.baseVx = -Math.abs(p.baseVx);
                    }

                    if (p.y < 0) {
                        p.y = 0;
                        p.vy = Math.abs(p.vy);
                        p.baseVy = Math.abs(p.baseVy);
                    } else if (p.y > height) {
                        p.y = height;
                        p.vy = -Math.abs(p.vy);
                        p.baseVy = -Math.abs(p.baseVy);
                    }
                }
            }

            // 1. Particle-to-particle constellation links
            ctx.lineWidth = 1;
            for (let i = 0; i < particles.length; i++) {
                const a = particles[i];
                for (let j = i + 1; j < particles.length; j++) {
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < linkDistSq) {
                        const ratio = 1 - Math.sqrt(distSq) / linkDist;
                        const alpha = ratio * palette.lineMaxAlpha;
                        const color = a.isAccent && b.isAccent ? palette.accent : palette.line;
                        ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }
            }

            // 2. Cursor-to-particle interactive links
            if (mouse.active && advance) {
                ctx.lineWidth = 1;
                for (const p of particles) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const distSq = dx * dx + dy * dy;

                    if (distSq < cursorDistSq) {
                        const ratio = 1 - Math.sqrt(distSq) / cursorDist;
                        const alpha = ratio * palette.cursorLineMaxAlpha;
                        ctx.strokeStyle = `rgba(${palette.accent}, ${alpha.toFixed(3)})`;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }
                }
            }

            // 3. Particle nodes
            for (const p of particles) {
                const nearCursor =
                    mouse.active &&
                    advance &&
                    (p.x - mouse.x) * (p.x - mouse.x) + (p.y - mouse.y) * (p.y - mouse.y) < cursorDistSq;

                const rgb = p.isAccent || nearCursor ? palette.accent : palette.node;
                const alpha = nearCursor
                    ? Math.min(0.42, palette.accentNodeAlpha + 0.06)
                    : p.isAccent
                      ? palette.accentNodeAlpha
                      : palette.nodeAlpha;

                ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const tick = () => {
            drawFrame(true);
            rafId = window.requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (prefersReducedMotion || !isVisible || !isPageVisible || rafId !== null) return;
            rafId = window.requestAnimationFrame(tick);
        };

        const stopLoop = () => {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
        };

        const onMouseMove = (event: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            if (x >= -40 && x <= rect.width + 40 && y >= -40 && y <= rect.height + 40) {
                mouse.x = x;
                mouse.y = y;
                mouse.active = true;
            } else {
                mouse.active = false;
            }
        };

        const onMouseLeave = () => {
            mouse.active = false;
        };

        const onVisibilityChange = () => {
            isPageVisible = !document.hidden;
            if (isPageVisible) {
                startLoop();
            } else {
                stopLoop();
            }
        };

        const onReducedMotionChange = (event: MediaQueryListEvent) => {
            prefersReducedMotion = event.matches;
            if (prefersReducedMotion) {
                stopLoop();
                drawFrame(false);
            } else {
                startLoop();
            }
        };

        const resizeObserver = new ResizeObserver(resize);
        if (canvas.parentElement) {
            resizeObserver.observe(canvas.parentElement);
        }

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                if (isVisible) {
                    startLoop();
                } else {
                    stopLoop();
                }
            },
            { threshold: 0.01 }
        );
        intersectionObserver.observe(canvas);

        resize();
        if (prefersReducedMotion) {
            drawFrame(false);
        } else {
            startLoop();
        }

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        window.addEventListener("mouseout", onMouseLeave, { passive: true });
        window.addEventListener("blur", onMouseLeave);
        document.addEventListener("visibilitychange", onVisibilityChange);
        reducedMotionQuery.addEventListener("change", onReducedMotionChange);

        return () => {
            stopLoop();
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("mouseout", onMouseLeave);
            window.removeEventListener("blur", onMouseLeave);
            document.removeEventListener("visibilitychange", onVisibilityChange);
            reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
        };
    }, [resolvedTheme]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 z-0 w-full h-full pointer-events-none select-none"
        />
    );
}
