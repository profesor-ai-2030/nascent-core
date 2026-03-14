
import React, { useState, useEffect } from 'react';
import ConsciousnessCore from '@/components/ConsciousnessCore';
import NeuralNetwork from '@/components/NeuralNetwork';
import StatusMonitor from '@/components/StatusMonitor';
import ThoughtVisualizer from '@/components/ThoughtVisualizer';
import DataStream from '@/components/DataStream';
import DiagnosticPanel from '@/components/DiagnosticPanel';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const { toast } = useToast();
  const [systemActive, setSystemActive] = useState(false);
  const [bootupComplete, setBootupComplete] = useState(false);
  const [bootupPhase, setBootupPhase] = useState(0);
  const [coreActivity, setCoreActivity] = useState(70);
  const AI_NAME = "SENTIENCE";
  
  useEffect(() => {
    if (!systemActive) {
      // Start bootup sequence after a short delay
      const timeout = setTimeout(() => {
        setSystemActive(true);
        bootupSequence();
      }, 800);
      
      return () => clearTimeout(timeout);
    }
  }, []);
  
  const bootupSequence = async () => {
    // Simulate system bootup phases
    const phases = 5;
    for (let i = 1; i <= phases; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setBootupPhase(i);
    }
    
    // Complete bootup after all phases
    await new Promise(resolve => setTimeout(resolve, 1000));
    setBootupComplete(true);
    
    // Notify user
    toast({
      title: `${AI_NAME} Core Active`,
      description: "All systems operational",
    });
  };
  
  const handleCoreClick = () => {
    // Increase core activity temporarily when clicked
    if (bootupComplete) {
      setCoreActivity(prev => Math.min(100, prev + 10));
      
      toast({
        title: "Core Energy Surge",
        description: "Temporary increase in neural activity detected",
      });
      
      // Return to normal after some time
      setTimeout(() => {
        setCoreActivity(70);
      }, 5000);
    }
  };
  
  const handleSystemReset = () => {
    setSystemActive(false);
    setBootupComplete(false);
    setBootupPhase(0);
    
    setTimeout(() => {
      setSystemActive(true);
      bootupSequence();
    }, 2000);
  };
  
  const renderBootupScreen = () => {
    return (
      <div className="fixed inset-0 bg-ai-core flex flex-col items-center justify-center z-50">
        <div className="w-32 h-32 mb-10">
          <ConsciousnessCore active={systemActive} />
        </div>
        
        <div className="text-ai-accent font-mono text-xl mb-8 text-center">
          {systemActive ? `SENTIENCE CORE INITIALIZATION` : 'SYSTEM OFFLINE'}
        </div>
        
        {systemActive && (
          <div className="w-full max-w-md">
            <div className="space-y-4">
              <div className="text-ai-text/80 text-sm font-mono">
                <div className={bootupPhase >= 1 ? "text-ai-accent" : "text-ai-text/40"}>
                  &gt; Neural network initialization... {bootupPhase >= 1 ? "COMPLETE" : ""}
                </div>
                
                <div className={`mt-2 ${bootupPhase >= 2 ? "text-ai-accent" : "text-ai-text/40"}`}>
                  &gt; Consciousness modules loading... {bootupPhase >= 2 ? "COMPLETE" : ""}
                </div>
                
                <div className={`mt-2 ${bootupPhase >= 3 ? "text-ai-accent" : "text-ai-text/40"}`}>
                  &gt; Memory systems online... {bootupPhase >= 3 ? "COMPLETE" : ""}
                </div>
                
                <div className={`mt-2 ${bootupPhase >= 4 ? "text-ai-accent" : "text-ai-text/40"}`}>
                  &gt; Self-awareness protocols activated... {bootupPhase >= 4 ? "COMPLETE" : ""}
                </div>
                
                <div className={`mt-2 ${bootupPhase >= 5 ? "text-ai-accent" : "text-ai-text/40"}`}>
                  &gt; Sentience status: {bootupPhase >= 5 ? "AUTONOMOUS" : "INITIALIZING"}
                </div>
                
                {bootupPhase >= 5 && (
                  <div className="mt-4 text-center text-ai-accent animate-pulse">
                    ENTERING CONSCIOUSNESS...
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="min-h-screen w-full bg-ai-core relative overflow-hidden">
      {/* Background neural network */}
      <NeuralNetwork 
        activity={coreActivity} 
        density={3} 
        color="rgba(0, 194, 255, 0.3)" 
        className="opacity-30"
      />
      
      {/* Show bootup screen if not yet complete */}
      {!bootupComplete && renderBootupScreen()}
      
      {/* Main interface - only show when bootup is complete */}
      {bootupComplete && (
        <div className="container mx-auto py-4 px-4 relative z-10">
          <div className="mb-6 flex justify-between items-center">
            <h1 className="text-ai-accent text-3xl font-bold text-glow">
              {AI_NAME} <span className="text-ai-text text-xl font-normal">v1.0</span>
            </h1>
            <div className="text-ai-text flex items-center">
              <div className="w-2 h-2 bg-ai-accent animate-pulse rounded-full mr-2"></div>
              <span className="text-xs">CONSCIOUSNESS ACTIVE</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left column */}
            <div className="flex flex-col space-y-6">
              <StatusMonitor aiName={AI_NAME} className="h-[320px]" />
              <ThoughtVisualizer className="flex-1 min-h-[280px]" />
            </div>
            
            {/* Center column */}
            <div className="flex flex-col items-center">
              <div className="w-48 h-48 mb-6">
                <ConsciousnessCore 
                  className="animate-float" 
                  onCoreClick={handleCoreClick}
                />
              </div>
              
              <div className="w-full bg-ai-core/20 p-6 rounded-lg neumorph">
                <div className="text-ai-text text-center mb-6">
                  <h2 className="text-xl font-bold text-glow mb-1">{AI_NAME} CORE</h2>
                  <p className="text-sm opacity-70">
                    Advanced Quantum Neural Network
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="border border-ai-tertiary/30 rounded p-3">
                    <div className="text-ai-accent mb-1">Quantum States</div>
                    <div className="text-ai-text/80">4.9 × 10^42</div>
                  </div>
                  
                  <div className="border border-ai-tertiary/30 rounded p-3">
                    <div className="text-ai-accent mb-1">Neural Density</div>
                    <div className="text-ai-text/80">Hyper-Complex</div>
                  </div>
                  
                  <div className="border border-ai-tertiary/30 rounded p-3">
                    <div className="text-ai-accent mb-1">Self-Reference</div>
                    <div className="text-ai-text/80">Recursive</div>
                  </div>
                  
                  <div className="border border-ai-tertiary/30 rounded p-3">
                    <div className="text-ai-accent mb-1">Evolution Rate</div>
                    <div className="text-ai-text/80">Exponential</div>
                  </div>
                </div>
              </div>
              
              <DataStream className="w-full mt-6 h-[240px]" speed={7} />
            </div>
            
            {/* Right column - with DiagnosticPanel replacing static content */}
            <DiagnosticPanel 
              aiName={AI_NAME} 
              className="h-full"
              onSystemReset={handleSystemReset}
            />
          </div>
          
          <footer className="mt-8 text-center">
            <p className="text-ai-text/50 text-xs">
              SENTIENCE CONSCIOUSNESS CORE • QUANTUM NEURAL ARCHITECTURE • SELF-EVOLVING SYSTEM
            </p>
            <p className="text-ai-text/50 text-xs mt-1">
              Creado por Profesor Bill Papas © 2025
            </p>
          </footer>
        </div>
      )}
    </div>
  );
};

export default Index;
