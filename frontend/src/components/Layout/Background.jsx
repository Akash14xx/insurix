
import React, { useEffect, useRef } from 'react';

const Background = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let mouseX = null;
    let mouseY = null;
    let hoveredParticle = null;
    let hoverRadius = 60; // Radius to detect hover

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Track mouse movement
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Check which particle is being hovered
      let closestDistance = hoverRadius;
      let closestParticle = null;
      
      for (let i = 0; i < particles.length; i++) {
        const dx = particles[i].x - mouseX;
        const dy = particles[i].y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < closestDistance) {
          closestDistance = distance;
          closestParticle = particles[i];
        }
      }
      
      hoveredParticle = closestParticle;
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 1;
        
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 0.35 + 0.2;
        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;
        
        this.opacity = Math.random() * 0.5 + 0.3;
        this.glowIntensity = Math.random() * 0.5 + 0.3;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.isHovered = false;
      }

      update(time) {
        this.x += this.speedX;
        this.y += this.speedY;
        
        this.currentGlow = this.glowIntensity + Math.sin(time * this.pulseSpeed + this.pulsePhase) * 0.2;

        // Check if this particle is the hovered one
        this.isHovered = (hoveredParticle === this);
        
        // Bounce off edges
        if (this.x < 0) {
          this.x = 0;
          this.speedX = -this.speedX;
        }
        if (this.x > canvas.width) {
          this.x = canvas.width;
          this.speedX = -this.speedX;
        }
        if (this.y < 0) {
          this.y = 0;
          this.speedY = -this.speedY;
        }
        if (this.y > canvas.height) {
          this.y = canvas.height;
          this.speedY = -this.speedY;
        }
      }

      draw(time) {
        const pulseGlow = this.currentGlow || this.glowIntensity;
        
        // Draw main particle with glow
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Enhanced glow for hovered particle
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.isHovered ? this.size * 5 : this.size * 3);
        gradient.addColorStop(0, `rgba(0, 255, 255, ${this.isHovered ? this.opacity + 0.3 : this.opacity})`);
        gradient.addColorStop(0.5, `rgba(0, 200, 255, ${this.isHovered ? (this.opacity * 0.8) + 0.2 : this.opacity * 0.6})`);
        gradient.addColorStop(1, `rgba(0, 150, 255, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Add stronger glow for hovered particle
        ctx.shadowBlur = this.isHovered ? 12 : 6;
        ctx.shadowColor = `rgba(0, 255, 255, ${this.isHovered ? pulseGlow + 0.3 : pulseGlow * 0.6})`;
        ctx.fill();
        
        // Add inner bright core
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.isHovered ? this.opacity * 0.9 : this.opacity * 0.7})`;
        ctx.fill();
        
        ctx.shadowBlur = 0;
      }
    }

    // Create particles
    const particleCount = 70;
    let particlesList = [];
    for (let i = 0; i < particleCount; i++) {
      particlesList.push(new Particle());
    }
    particles = particlesList;

    // Animation loop
    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw dark black gradient background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#000000');
      gradient.addColorStop(0.5, '#050505');
      gradient.addColorStop(1, '#000000');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      time += 0.05;
      
      // Update and draw all particles
      particlesList.forEach(particle => {
        particle.update(time);
        particle.draw(time);
      });
      
      // Draw connecting lines - only when hovering over a particle
      if (hoveredParticle) {
        ctx.lineWidth = 0.8; // Slightly thicker for hover connections
        let connections = 0;
        
        for (let i = 0; i < particlesList.length; i++) {
          const particle = particlesList[i];
          if (particle === hoveredParticle) continue;
          
          const dx = hoveredParticle.x - particle.x;
          const dy = hoveredParticle.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Connect hovered particle with nearby particles within 150px
          if (distance < 150) {
            connections++;
            // Opacity based on distance - brighter for closer particles
            const opacity = Math.max(0, 0.5 - (distance / 150) * 0.4);
            
            ctx.beginPath();
            ctx.moveTo(hoveredParticle.x, hoveredParticle.y);
            ctx.lineTo(particle.x, particle.y);
            ctx.strokeStyle = `rgba(0, 255, 255, ${opacity})`;
            ctx.stroke();
            
            // Draw small glow at connection points
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 255, 255, ${opacity * 0.6})`;
            ctx.fill();
          }
        }
        
        // Draw a subtle glow ring around hovered particle
        ctx.beginPath();
        ctx.arc(hoveredParticle.x, hoveredParticle.y, hoveredParticle.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 255, 0.1)`;
        ctx.fill();
      }
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      {/* Canvas for animated particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0"
        style={{ pointerEvents: 'auto', cursor: 'default' }}
      />
      
      {/* Subtle dark overlay for depth */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20" />
      </div>
      
      {/* Instruction tooltip */}
      <div className="fixed bottom-4 right-4 z-10 pointer-events-none">
        <div className="text-xs text-gray-500 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
          ✨ Hover over particles to see connections
        </div>
      </div>
    </>
  );
};

export default Background;