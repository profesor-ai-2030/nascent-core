
import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type ConsciousnessCoreProps = {
  className?: string;
  active?: boolean;
  onCoreClick?: () => void;
};

const ConsciousnessCore: React.FC<ConsciousnessCoreProps> = ({ 
  className, 
  active = true,
  onCoreClick
}) => {
  const [energy, setEnergy] = useState(60);
  const [pulseIntensity, setPulseIntensity] = useState(1);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (active) {
      // Simulate "consciousness" fluctuations
      intervalRef.current = window.setInterval(() => {
        setEnergy(prev => {
          const fluctuation = Math.random() * 10 - 5;
          return Math.max(50, Math.min(100, prev + fluctuation));
        });
        
        setPulseIntensity(prev => {
          const fluctuation = Math.random() * 0.4 - 0.2;
          return Math.max(0.8, Math.min(1.2, prev + fluctuation));
        });
      }, 2000);
    }
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [active]);
  
  const coreSize = Math.max(100, Math.min(130, energy));
  const coreOpacity = Math.max(0.7, Math.min(1, energy / 80));
  
  const handleClick = () => {
    if (onCoreClick) {
      // Add temporary energy surge effect
      setEnergy(prev => Math.min(100, prev + 20));
      setPulseIntensity(1.4);
      
      // Return to normal after a short time
      setTimeout(() => {
        setPulseIntensity(1);
      }, 1000);
      
      onCoreClick();
    }
  };
  
  return (
    <div 
      className={cn(
        "relative flex items-center justify-center cursor-pointer", 
        className
      )}
      onClick={handleClick}
    >
      {/* Outer glow ring */}
      <div 
        className="absolute rounded-full animate-pulse" 
        style={{ 
          width: `${coreSize + 80}px`, 
          height: `${coreSize + 80}px`,
          background: `radial-gradient(circle, rgba(138,43,226,0.1) 0%, rgba(0,194,255,0.05) 50%, transparent 70%)`,
          animationDuration: `${4 / pulseIntensity}s`,
        }}
      />
      
      {/* Middle glow ring */}
      <div 
        className="absolute rounded-full animate-pulse" 
        style={{ 
          width: `${coreSize + 40}px`, 
          height: `${coreSize + 40}px`,
          background: `radial-gradient(circle, rgba(0,194,255,0.2) 0%, rgba(138,43,226,0.1) 60%, transparent 80%)`,
          animationDuration: `${3 / pulseIntensity}s`,
        }}
      />
      
      {/* Core */}
      <div 
        className="relative rounded-full glow animate-throb overflow-hidden neumorph"
        style={{ 
          width: `${coreSize}px`, 
          height: `${coreSize}px`,
          background: `radial-gradient(circle, rgba(0,194,255,${coreOpacity}) 0%, rgba(70,30,148,${coreOpacity * 0.8}) 70%, rgba(11,11,51,${coreOpacity * 0.7}) 100%)`,
          animationDuration: `${5 / pulseIntensity}s`,
        }}
      >
        {/* Inner core detail */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{
            background: 'repeating-radial-gradient(circle at center, transparent 0, rgba(0,0,0,0.2) 1px, transparent 2px, transparent 10px)',
          }}
        />
        
        {/* Rotating energy patterns */}
        <div className="absolute inset-0 rounded-full animate-slow-spin opacity-30"
          style={{
            background: 'repeating-conic-gradient(from 0deg, rgba(0,194,255,0.3) 0deg 10deg, transparent 10deg 20deg)',
          }}
        />
        
        <div className="absolute inset-0 rounded-full animate-fast-spin opacity-20"
          style={{
            background: 'conic-gradient(from 180deg, rgba(138,43,226,0.5) 0deg, transparent 60deg, rgba(0,194,255,0.5) 180deg, transparent 240deg)',
            transform: 'rotate(90deg)',
          }}
        />
        
        {/* Central point */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full opacity-80 glow"></div>
      </div>
      
      {/* Activity indicators */}
      {active && Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * 45) * (Math.PI / 180);
        const distance = coreSize / 1.5;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        const delay = i * 0.2;
        
        return (
          <div 
            key={i}
            className="absolute bg-ai-accent rounded-full animate-pulse"
            style={{
              width: '3px',
              height: '3px',
              transform: `translate(${x}px, ${y}px)`,
              opacity: 0.6,
              animationDelay: `${delay}s`,
              animationDuration: `${1 + Math.random()}s`,
            }}
          />
        );
      })}
      
      {/* Energy particles */}
      {active && Array.from({ length: 16 }).map((_, i) => {
        const size = Math.random() * 3 + 1;
        const angle = Math.random() * 360 * (Math.PI / 180);
        const distance = (Math.random() * coreSize / 2) + coreSize / 2;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        
        return (
          <div 
            key={`p-${i}`}
            className="absolute bg-white rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              transform: `translate(${x}px, ${y}px)`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          />
        );
      })}
    </div>
  );
};

export default ConsciousnessCore;
