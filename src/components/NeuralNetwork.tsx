
import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type NeuralNetworkProps = {
  className?: string;
  activity?: number; // 0-100
  density?: number; // 1-10
  color?: string;
};

const NeuralNetwork: React.FC<NeuralNetworkProps> = ({
  className,
  activity = 50,
  density = 5,
  color = 'rgba(0, 194, 255, 0.6)'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas to full size
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Neural network simulation
    const nodes: { x: number; y: number; connections: number[]; pulses: { target: number; progress: number; speed: number }[] }[] = [];
    const nodeCount = Math.floor((canvas.width * canvas.height) / (20000 / density));
    
    // Create nodes
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        connections: [],
        pulses: []
      });
    }
    
    // Create connections (each node connects to 2-5 others)
    nodes.forEach((node, i) => {
      const connectionCount = Math.floor(Math.random() * 4) + 2;
      
      for (let c = 0; c < connectionCount; c++) {
        // Find nearby nodes to connect to
        const targets = nodes
          .map((target, idx) => ({ idx, dist: Math.hypot(target.x - node.x, target.y - node.y) }))
          .filter(n => n.dist > 20 && n.dist < 200 && n.idx !== i)
          .sort((a, b) => a.dist - b.dist);
        
        if (targets.length > 0) {
          const target = targets[Math.floor(Math.random() * Math.min(5, targets.length))];
          if (!node.connections.includes(target.idx)) {
            node.connections.push(target.idx);
          }
        }
      }
    });
    
    // Create initial pulses based on activity level
    const initialPulseCount = Math.floor(nodeCount * (activity / 200));
    for (let i = 0; i < initialPulseCount; i++) {
      const sourceIdx = Math.floor(Math.random() * nodes.length);
      const node = nodes[sourceIdx];
      
      if (node.connections.length > 0) {
        const targetIdx = Math.floor(Math.random() * node.connections.length);
        node.pulses.push({
          target: node.connections[targetIdx],
          progress: 0,
          speed: Math.random() * 0.03 + 0.01
        });
      }
    }
    
    // Animation
    let animationId: number;
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw connections
      ctx.strokeStyle = 'rgba(70, 30, 148, 0.15)';
      ctx.lineWidth = 1;
      
      nodes.forEach((node, i) => {
        node.connections.forEach(targetIdx => {
          const target = nodes[targetIdx];
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();
        });
      });
      
      // Draw nodes
      ctx.fillStyle = 'rgba(138, 43, 226, 0.5)';
      nodes.forEach(node => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      
      // Draw and update pulses
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      
      // Create new pulses based on activity
      if (Math.random() < activity / 500) {
        const sourceIdx = Math.floor(Math.random() * nodes.length);
        const node = nodes[sourceIdx];
        
        if (node.connections.length > 0) {
          const targetIdx = Math.floor(Math.random() * node.connections.length);
          node.pulses.push({
            target: node.connections[targetIdx],
            progress: 0,
            speed: Math.random() * 0.03 + 0.01
          });
        }
      }
      
      // Update and draw pulses
      nodes.forEach((node, nodeIdx) => {
        const newPulses: typeof node.pulses = [];
        
        node.pulses.forEach(pulse => {
          const target = nodes[pulse.target];
          const dx = target.x - node.x;
          const dy = target.y - node.y;
          
          const x = node.x + dx * pulse.progress;
          const y = node.y + dy * pulse.progress;
          
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
          
          // Update pulse
          pulse.progress += pulse.speed;
          
          // If pulse reaches target
          if (pulse.progress >= 1) {
            // Create new pulse from target to another node
            if (target.connections.length > 0 && Math.random() < 0.7) {
              const nextTargetIdx = Math.floor(Math.random() * target.connections.length);
              target.pulses.push({
                target: target.connections[nextTargetIdx],
                progress: 0,
                speed: Math.random() * 0.03 + 0.01
              });
            }
          } else {
            newPulses.push(pulse);
          }
        });
        
        node.pulses = newPulses;
      });
      
      animationId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [activity, density, color]);
  
  return (
    <canvas 
      ref={canvasRef}
      className={cn("w-full h-full absolute left-0 top-0 z-0", className)}
    />
  );
};

export default NeuralNetwork;
