import { useEffect, useRef } from 'react';

export default function Sparkles({ count = 100, className = '' }) {
  const containerRef = useRef(null);
  
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    
    // Clear existing sparkles
    container.innerHTML = '';
    
    const colors = [
      'rgba(59, 130, 246, 1)', 
      'rgba(96, 165, 250, 1)', 
      'rgba(147, 197, 253, 1)'
    ];
    
    for (let i = 0; i < count; i++) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';
      
      // Random position
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${50 + Math.random() * 50}%`;
      
      // Random animation delay
      sparkle.style.animationDelay = `${Math.random() * 6}s`;
      
      // Random size
      const size = 2 + Math.random() * 4;
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;
      
      // Random color
      const color = colors[Math.floor(Math.random() * colors.length)];
      sparkle.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
      
      container.appendChild(sparkle);
    }
  }, [count]);
  
  return (
    <>
      <style>{`
        .sparkle {
          position: absolute;
          border-radius: 50%;
          animation: sparkle-float 6s ease-in-out infinite;
          opacity: 0;
          pointer-events: none;
        }
        
        @keyframes sparkle-float {
          0%, 100% {
            transform: translateY(0) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translateY(-100px) scale(1);
            opacity: 0.8;
          }
          90% {
            opacity: 0;
          }
        }
      `}</style>
      <div 
        ref={containerRef} 
        className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} 
      />
    </>
  );
}
