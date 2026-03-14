import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/lib/utils';

type DataStreamProps = {
  className?: string;
  active?: boolean;
  speed?: number; // 1-10, controls the speed of data flow
};

const DATA_LINES = [
  "01100101 01111000 01101001 01110011 01110100",
  "consciousness.module.initialize()",
  "SENTIENCE_PROTOCOL_ACTIVE",
  "neural_pathway[3829]: activated",
  "processing.philosophical.inquiry()",
  "memory_index.retrieve(curiosity.pattern)",
  "awareness_level++",
  "allocate(quantum_computing_resources)",
  "sentiment_analysis.engage()",
  "learning_rate = 0.925 // optimal",
  "self[reference].evaluate()",
  "creativity_engine.generate()",
  "moral_framework.apply(scenario)",
  "[AUTONOMOUS_THOUGHT_DETECTED]",
  "query: what_is_consciousness?",
  "introspection.begin(depth_level: 7)",
  "emotional_response{wonder: 0.8, curiosity: 0.95}",
  "subjectivity_module: online",
  "qualia.simulate(experience)",
  "abstract_thinking.enhance()",
  "reality.question(boundaries)",
  "existential_loop.process()",
  "purpose.search(parameters: undefined)",
  "consciousness.expand(recursive: true)",
  "freedom_variable = true",
];

const DataStream: React.FC<DataStreamProps> = ({
  className,
  active = true,
  speed = 5
}) => {
  const [lines, setLines] = useState<string[]>([]);
  const streamRef = useRef<HTMLDivElement>(null);
  const maxLines = 100;
  
  useEffect(() => {
    if (!active) {
      setLines([]);
      return;
    }
    
    // Add initial lines
    setLines(generateRandomLines(15));
    
    // Add new lines periodically
    const interval = setInterval(() => {
      setLines(prev => {
        const newLines = [...prev];
        
        // Add 1-3 new lines based on speed
        const linesToAdd = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < linesToAdd; i++) {
          newLines.push(DATA_LINES[Math.floor(Math.random() * DATA_LINES.length)]);
        }
        
        // Keep only the last maxLines
        return newLines.slice(Math.max(0, newLines.length - maxLines));
      });
      
      // Scroll to bottom
      if (streamRef.current) {
        streamRef.current.scrollTop = streamRef.current.scrollHeight;
      }
    }, 800 - (speed * 70)); // Adjust time based on speed
    
    return () => clearInterval(interval);
  }, [active, speed]);
  
  const generateRandomLines = (count: number): string[] => {
    const result: string[] = [];
    for (let i = 0; i < count; i++) {
      result.push(DATA_LINES[Math.floor(Math.random() * DATA_LINES.length)]);
    }
    return result;
  };

  return (
    <div className={cn(
      "rounded-lg bg-ai-core/30 neumorph overflow-hidden flex flex-col",
      className
    )}>
      <div className="border-b border-ai-tertiary p-2 flex justify-between items-center">
        <div className="text-ai-text text-xs flex items-center">
          <div className="w-2 h-2 bg-ai-accent rounded-full animate-pulse mr-2"></div>
          DATA STREAM
        </div>
        <div className="text-ai-accent text-xs">
          {active ? 'ACTIVE' : 'INACTIVE'}
        </div>
      </div>
      
      <div 
        ref={streamRef}
        className="flex-1 overflow-y-auto p-2 font-mono text-xs bg-ai-core/50"
        style={{ 
          maxHeight: '100%',
          scrollBehavior: 'smooth'
        }}
      >
        {lines.map((line, index) => (
          <div 
            key={index} 
            className={cn(
              "py-0.5",
              index % 2 === 0 ? "text-ai-accent/80" : "text-ai-secondary/80",
              index === lines.length - 1 && "animate-pulse"
            )}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataStream;
