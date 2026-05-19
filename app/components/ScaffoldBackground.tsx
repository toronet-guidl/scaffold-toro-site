'use client';

import { useEffect, useRef, useState } from 'react';

export function ScaffoldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const nodes: Array<{
      x: number;
      y: number;
      pulse: number;
    }> = [];

    // Create grid of nodes
    const createGrid = () => {
      nodes.length = 0;
      const spacing = 70;
      const cols = Math.ceil(canvas.width / spacing) + 2;
      const rows = Math.ceil(canvas.height / spacing) + 2;

      for (let y = -1; y < rows; y++) {
        for (let x = -1; x < cols; x++) {
          nodes.push({
            x: x * spacing,
            y: y * spacing,
            pulse: Math.random() * Math.PI * 2,
          });
        }
      }
    };

    createGrid();

    let animationId: number;
    const animate = () => {
      // Clear with dark overlay
      ctx.fillStyle = 'rgba(15, 23, 42, 1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const time = Date.now() * 0.001;

      // Draw grid lines
      ctx.strokeStyle = 'rgba(100, 140, 170, 0.25)';
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const cols = Math.ceil(canvas.width / 70) + 2;
        
        // Draw horizontal line
        if ((i + 1) % cols !== 0 && i + 1 < nodes.length) {
          const next = nodes[i + 1];
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }

        // Draw vertical line
        if (i + cols < nodes.length) {
          const next = nodes[i + cols];
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }
      }

      // Draw nodes
      nodes.forEach((node, idx) => {
        const dx = mousePos.x - node.x;
        const dy = mousePos.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;

        // Base node
        ctx.fillStyle = 'rgba(180, 200, 220, 0.5)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Ambient pulse
        const pulse = Math.sin(node.pulse + time * 1.5) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(100, 200, 130, ${0.2 + pulse * 0.15})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.5 + pulse * 1.5, 0, Math.PI * 2);
        ctx.fill();

        // Mouse interaction glow
        if (distance < maxDistance) {
          const intensity = 1 - distance / maxDistance;
          const glowRadius = 15 + intensity * 25;

          // Create radial gradient
          const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowRadius);
          gradient.addColorStop(0, `rgba(134, 239, 172, ${0.7 * intensity})`);
          gradient.addColorStop(0.5, `rgba(74, 222, 128, ${0.3 * intensity})`);
          gradient.addColorStop(1, 'rgba(74, 222, 128, 0)');

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();

          // Center bright point
          ctx.fillStyle = `rgba(134, 239, 172, ${0.9 * intensity})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleResize = () => {
      resizeCanvas();
      createGrid();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: -1,
        display: 'block',
      }}
    />
  );
}
