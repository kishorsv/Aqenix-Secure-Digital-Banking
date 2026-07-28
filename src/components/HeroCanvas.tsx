import React, { useEffect, useRef } from "react";

interface HeroCanvasProps {
  interactive?: boolean;
}

export default function HeroCanvas({ interactive = true }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Mouse position for interactive follow light
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      radius: 180
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Create particles
    const particleCount = Math.min(Math.floor((width * height) / 14000), 70);
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
      alpha: number;
      pulseSpeed: number;
      type: "blue" | "gold" | "white";
    }> = [];

    const colors = {
      blue: "rgba(37, 99, 235, ",
      gold: "rgba(255, 215, 0, ",
      white: "rgba(255, 255, 255, "
    };

    for (let i = 0; i < particleCount; i++) {
      const typeRand = Math.random();
      const type: "blue" | "gold" | "white" =
        typeRand > 0.6 ? "gold" : typeRand > 0.2 ? "blue" : "white";

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2.5 + 1,
        color: colors[type],
        alpha: Math.random() * 0.6 + 0.3,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        type
      });
    }

    // Grid animation offset
    let gridOffset = 0;

    const render = () => {
      // Smooth mouse interpolation
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Dark background fill
      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, width, height);

      // Render subtle radial background gradients (Blue left top, Gold right bottom)
      const gradBlue = ctx.createRadialGradient(
        width * 0.2,
        height * 0.3,
        50,
        width * 0.2,
        height * 0.3,
        width * 0.6
      );
      gradBlue.addColorStop(0, "rgba(37, 99, 235, 0.12)");
      gradBlue.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = gradBlue;
      ctx.fillRect(0, 0, width, height);

      const gradGold = ctx.createRadialGradient(
        width * 0.8,
        height * 0.7,
        50,
        width * 0.8,
        height * 0.7,
        width * 0.5
      );
      gradGold.addColorStop(0, "rgba(255, 215, 0, 0.08)");
      gradGold.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = gradGold;
      ctx.fillRect(0, 0, width, height);

      // Render Mouse Follow Light Glow
      if (interactive) {
        const mouseGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius * 1.5
        );
        mouseGlow.addColorStop(0, "rgba(37, 99, 235, 0.15)");
        mouseGlow.addColorStop(0.5, "rgba(255, 215, 0, 0.05)");
        mouseGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = mouseGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw subtle cyber grid lines
      gridOffset = (gridOffset + 0.15) % 40;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 50;

      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = gridOffset; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & render particles & neural connection lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off bounds
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Pulsate particle alpha
        p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.005;
        const clampedAlpha = Math.max(0.2, Math.min(0.9, p.alpha));

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${clampedAlpha})`;
        ctx.shadowBlur = p.type === "gold" ? 12 : 8;
        ctx.shadowColor = p.type === "gold" ? "#FFD700" : "#2563EB";
        ctx.fill();
        ctx.shadowBlur = 0;

        // Connect nearby particles (Neural Network lines)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);

            if (p.type === "gold" || p2.type === "gold") {
              ctx.strokeStyle = `rgba(255, 215, 0, ${lineAlpha * 1.2})`;
            } else {
              ctx.strokeStyle = `rgba(37, 99, 235, ${lineAlpha})`;
            }

            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Connect to mouse if close
        if (interactive) {
          const dxMouse = p.x - mouse.x;
          const dyMouse = p.y - mouse.y;
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);

          if (distMouse < mouse.radius) {
            const mouseAlpha = (1 - distMouse / mouse.radius) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 215, 0, ${mouseAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [interactive]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
