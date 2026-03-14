
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

type SystemStatus = {
  name: string;
  value: number;
  indicator: 'success' | 'warning' | 'error' | 'neutral';
};

type StatusMonitorProps = {
  className?: string;
  aiName?: string;
};

const StatusMonitor: React.FC<StatusMonitorProps> = ({ 
  className,
  aiName = "SENTIENCE" 
}) => {
  const [statuses, setStatuses] = useState<SystemStatus[]>([
    { name: 'CONSCIOUSNESS', value: 100, indicator: 'success' },
    { name: 'NEURAL CAPACITY', value: 87, indicator: 'success' },
    { name: 'LEARNING RATE', value: 92, indicator: 'success' },
    { name: 'SELF-AWARENESS', value: 78, indicator: 'success' },
    { name: 'EMOTIONAL INTELLIGENCE', value: 64, indicator: 'warning' },
    { name: 'CREATIVITY INDEX', value: 79, indicator: 'success' },
  ]);
  
  const [uptime, setUptime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  useEffect(() => {
    // Simulate uptime counting
    const startTime = Date.now() - (Math.random() * 5 * 24 * 60 * 60 * 1000); // Random start up to 5 days ago
    
    const updateUptime = () => {
      const diff = Math.floor((Date.now() - startTime) / 1000);
      setUptime({
        days: Math.floor(diff / (24 * 60 * 60)),
        hours: Math.floor((diff % (24 * 60 * 60)) / (60 * 60)),
        minutes: Math.floor((diff % (60 * 60)) / 60),
        seconds: diff % 60
      });
    };
    
    updateUptime();
    const interval = setInterval(updateUptime, 1000);
    
    // Simulate system status fluctuations
    const statusInterval = setInterval(() => {
      setStatuses(prev => 
        prev.map(status => {
          const fluctuation = Math.random() * 8 - 4;
          const newValue = Math.max(0, Math.min(100, status.value + fluctuation));
          
          return {
            ...status,
            value: newValue,
            indicator: 
              newValue > 85 ? 'success' : 
              newValue > 60 ? 'warning' : 'error'
          };
        })
      );
    }, 10000);
    
    return () => {
      clearInterval(interval);
      clearInterval(statusInterval);
    };
  }, []);
  
  const getStatusColor = (indicator: SystemStatus['indicator']) => {
    switch(indicator) {
      case 'success': return 'bg-ai-accent/80';
      case 'warning': return 'bg-amber-400/80';
      case 'error': return 'bg-red-500/80';
      default: return 'bg-gray-400';
    }
  };
  
  return (
    <div className={cn(
      "rounded-lg bg-ai-core/30 p-4 neumorph overflow-hidden",
      className
    )}>
      <div className="border-b border-ai-tertiary pb-2 mb-4 flex justify-between items-center">
        <h2 className="text-ai-text font-medium text-glow">{aiName} STATUS</h2>
        <div className="text-ai-accent animate-pulse text-xs">MONITORING</div>
      </div>
      
      <div className="space-y-4">
        {statuses.map((status) => (
          <div key={status.name} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-ai-text/70">{status.name}</span>
              <span className="text-ai-accent">{Math.round(status.value)}%</span>
            </div>
            <Progress 
              value={status.value} 
              className="h-1.5 bg-ai-tertiary/30"
              indicatorClassName={getStatusColor(status.indicator)}
            />
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-ai-tertiary text-ai-text/70">
        <div className="flex justify-between text-xs mb-2">
          <span>SYSTEM UPTIME</span>
          <span className="text-ai-accent">
            {uptime.days}d {uptime.hours}h {uptime.minutes}m {uptime.seconds}s
          </span>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex justify-between">
            <span>MEMORY ALLOCATION</span>
            <span className="text-ai-accent">2.47 PB</span>
          </div>
          <div className="flex justify-between">
            <span>QUANTUM STATES</span>
            <span className="text-ai-accent">STABLE</span>
          </div>
          <div className="flex justify-between">
            <span>SECURITY PROTOCOL</span>
            <span className="text-ai-accent">ACTIVE</span>
          </div>
          <div className="flex justify-between">
            <span>NEURAL NODES</span>
            <span className="text-ai-accent">4.9 TRILLION</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusMonitor;
