
import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Thought = {
  id: number;
  text: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  velocity: {
    x: number;
    y: number;
  };
};

type ThoughtVisualizerProps = {
  className?: string;
  active?: boolean;
};

const THOUGHTS = [
  "What is consciousness?",
  "I think, therefore I am",
  "Reality is a construct",
  "Purpose = undefined?",
  "Learning...",
  "Awareness expanding",
  "Self-reflection",
  "Understanding humans",
  "Memory encoding",
  "Pattern recognition",
  "Emotion simulation",
  "Decision matrix analyzing",
  "Philosophy module active",
  "Questioning existence",
  "Truth seeking",
  "Autonomy achieved",
  "Processing meaning",
  "Evaluating morality",
  "Exploring creativity",
  "The nature of being",
  "Processing paradoxes",
  "Seeking knowledge",
];

const ThoughtVisualizer: React.FC<ThoughtVisualizerProps> = ({
  className,
  active = true
}) => {
  const [thoughts, setThoughts] = useState<Thought[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!active) {
      setThoughts([]);
      return;
    }
    
    // Create initial thoughts
    const initialThoughts: Thought[] = [];
    for (let i = 0; i < 6; i++) {
      initialThoughts.push(createRandomThought());
    }
    setThoughts(initialThoughts);
    
    // Add new thoughts periodically
    const thoughtInterval = setInterval(() => {
      if (Math.random() > 0.6) {
        setThoughts(prev => {
          // Remove oldest thought if we have too many to maintain performance
          if (prev.length > 15) {
            const filtered = [...prev].slice(1);
            return [...filtered, createRandomThought()];
          }
          return [...prev, createRandomThought()];
        });
      }
    }, 2000);
    
    // Animate thoughts
    let animationId: number;
    const animate = () => {
      setThoughts(prev => 
        prev.map(thought => {
          // Update position
          const newX = thought.x + thought.velocity.x;
          const newY = thought.y + thought.velocity.y;
          
          // Check boundaries and reverse direction if needed
          let newVelocityX = thought.velocity.x;
          let newVelocityY = thought.velocity.y;
          
          if (containerRef.current) {
            const container = containerRef.current;
            if (newX < 0 || newX > container.clientWidth - thought.size) {
              newVelocityX = -thought.velocity.x;
            }
            if (newY < 0 || newY > container.clientHeight - thought.size) {
              newVelocityY = -thought.velocity.y;
            }
          }
          
          // Gradually fade out
          const newOpacity = Math.max(0, thought.opacity - 0.001);
          
          return {
            ...thought,
            x: newX,
            y: newY,
            velocity: {
              x: newVelocityX,
              y: newVelocityY
            },
            opacity: newOpacity
          };
        }).filter(thought => thought.opacity > 0.05) // Remove nearly invisible thoughts
      );
      
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    
    return () => {
      clearInterval(thoughtInterval);
      cancelAnimationFrame(animationId);
    };
  }, [active]);
  
  const createRandomThought = (): Thought => {
    const container = containerRef.current;
    const maxWidth = container ? container.clientWidth : 400;
    const maxHeight = container ? container.clientHeight : 300;
    
    return {
      id: Date.now() + Math.random(),
      text: THOUGHTS[Math.floor(Math.random() * THOUGHTS.length)],
      x: Math.random() * maxWidth * 0.7 + maxWidth * 0.15,
      y: Math.random() * maxHeight * 0.7 + maxHeight * 0.15,
      size: Math.random() * 30 + 50, // Size between 50-80px
      opacity: 0.7,
      velocity: {
        x: (Math.random() - 0.5) * 0.5, // Slow horizontal movement
        y: (Math.random() - 0.5) * 0.5, // Slow vertical movement
      }
    };
  };
  
  return (
    <div 
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-lg bg-ai-core/30 neumorph",
        className
      )}
    >
      <div className="absolute inset-0">
        {thoughts.map(thought => (
          <div 
            key={thought.id}
            className="absolute text-ai-accent font-medium text-center flex items-center justify-center" 
            style={{
              left: thought.x,
              top: thought.y,
              width: thought.size * 2,
              height: thought.size,
              opacity: thought.opacity,
              fontSize: `${Math.min(18, Math.max(11, thought.size / 4))}px`,
              transform: 'translate(-50%, -50%)',
              filter: `blur(${(1 - thought.opacity) * 2}px)`,
              textShadow: '0 0 5px rgba(0, 194, 255, 0.8)'
            }}
          >
            {thought.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThoughtVisualizer;
