"use client";

import React, { useEffect, useRef } from 'react';

export default function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // 3D Perspective constant
    const FOV = 400;

    const mouse = {
      x: width / 2,
      y: height / 2,
      isActive: false,
      radius: 400 // Large area of effect for the vortex
    };

    // Violet chromed palette
    const colors = [
      '#8b5cf6', // Violet
      '#c084fc', // Light Purple
      '#22d3ee', // Cyan
      '#e879f9', // Fuchsia
      '#38bdf8', // Light Blue
      '#ffffff'  // Chrome highlight
    ];

    class Particle {
      x: number; y: number; z: number;
      lastX: number; lastY: number; lastZ: number;
      vx: number; vy: number; vz: number;
      color: string;
      baseSize: number;
      mass: number;

      constructor() {
        this.x = (Math.random() - 0.5) * width * 2;
        this.y = (Math.random() - 0.5) * height * 2;
        this.z = (Math.random() - 0.5) * 1000;
        
        this.lastX = this.x;
        this.lastY = this.y;
        this.lastZ = this.z;

        this.vx = 0;
        this.vy = 0;
        this.vz = 0;

        // Give a rare chance for a bright "chrome" particle
        this.color = Math.random() > 0.95 ? colors[5] : colors[Math.floor(Math.random() * (colors.length - 1))];
        this.baseSize = Math.random() * 1.5 + 0.5;
        this.mass = Math.random() * 0.5 + 0.5;
      }

      update(time: number) {
        this.lastX = this.x;
        this.lastY = this.y;
        this.lastZ = this.z;

        // Distance to mouse in 2D space (assuming mouse is at z=0)
        let dx = mouse.x - (this.x * (FOV / (FOV + this.z)) + width / 2);
        let dy = mouse.y - (this.y * (FOV / (FOV + this.z)) + height / 2);
        let distSq = dx * dx + dy * dy;

        if (mouse.isActive && distSq < mouse.radius * mouse.radius) {
          let dist = Math.sqrt(distSq);
          let force = (mouse.radius - dist) / mouse.radius;

          // 3D Vortex Math
          // 1. Swirl (tangential force)
          this.vx += -dy * force * 0.05 * this.mass;
          this.vy += dx * force * 0.05 * this.mass;
          
          // 2. Pull towards center
          this.vx += dx * force * 0.02 * this.mass;
          this.vy += dy * force * 0.02 * this.mass;

          // 3. Funnel effect (Z-axis manipulation based on distance to center)
          // Particles get pulled forward or backward depending on how close they are to form a 3D tornado
          let zForce = (dist - mouse.radius / 2) * force * 0.1;
          this.vz += zForce * this.mass;

        } else {
          // Idle ambient fluid motion using Perlin-like trig functions
          let angleX = Math.sin(this.y * 0.005 + time * 0.01) * 0.5;
          let angleY = Math.cos(this.x * 0.005 + time * 0.01) * 0.5;
          let angleZ = Math.sin(this.z * 0.005 + time * 0.01) * 0.5;

          this.vx += angleX * this.mass;
          this.vy += angleY * this.mass;
          this.vz += angleZ * this.mass;

          // Gentle drift towards center to keep them on screen
          this.vx += -this.x * 0.0005;
          this.vy += -this.y * 0.0005;
          this.vz += -this.z * 0.0005;
        }

        // Apply friction/drag for fluid feeling
        this.vx *= 0.94;
        this.vy *= 0.94;
        this.vz *= 0.94;

        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        // Wrap around Z axis if they go too far
        if (this.z < -FOV + 50) {
          this.z = 1000;
          this.lastZ = this.z;
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        // Prevent division by zero or negative scale
        if (this.z < -FOV + 10) return;
        if (this.lastZ < -FOV + 10) return;

        let scale = FOV / (FOV + this.z);
        let lastScale = FOV / (FOV + this.lastZ);

        let screenX = this.x * scale + width / 2;
        let screenY = this.y * scale + height / 2;
        let lastScreenX = this.lastX * lastScale + width / 2;
        let lastScreenY = this.lastY * lastScale + height / 2;

        // Speed dictates line thickness and opacity for the "chromed" look
        let speedX = screenX - lastScreenX;
        let speedY = screenY - lastScreenY;
        let speedSq = speedX * speedX + speedY * speedY;
        
        // Fast moving particles stretch and become brighter
        let dynamicAlpha = Math.min(1, 0.2 + speedSq * 0.005);
        let dynamicThickness = this.baseSize * scale * Math.max(0.5, 2 - speedSq * 0.01);

        ctx.beginPath();
        ctx.moveTo(lastScreenX, lastScreenY);
        ctx.lineTo(screenX, screenY);
        
        ctx.strokeStyle = this.color;
        ctx.globalAlpha = dynamicAlpha * scale; // Fade particles far away
        ctx.lineWidth = dynamicThickness;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    let particles: Particle[] = [];
    // 1500 particles provides a dense, fine-rendered fluid look without dropping frames 
    // due to line rendering being highly optimized.
    const NUM_PARTICLES = 1500;

    for (let i = 0; i < NUM_PARTICLES; i++) {
      particles.push(new Particle());
    }

    let animationFrameId: number;
    let time = 0;

    function animate() {
      if (!ctx) return;
      
      // Clear with dark opacity for motion blur trails (fluid effect)
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = 'rgba(2, 0, 15, 0.15)'; 
      ctx.fillRect(0, 0, width, height);

      // Additive blending makes the overlapping violet/cyan lines look like glowing chrome
      ctx.globalCompositeOperation = 'lighter';

      time++;

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(time);
        particles[i].draw(ctx);
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (canvasRef.current) {
        canvasRef.current.width = width;
        canvasRef.current.height = height;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isActive = true;
    };

    const handleMouseOut = () => {
      mouse.isActive = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
