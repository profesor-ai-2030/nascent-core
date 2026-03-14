
import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Eye, Activity, Cpu, Brain, RefreshCw, Power } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

type DiagnosticPanelProps = {
  className?: string;
  aiName: string;
  onSystemReset?: () => void;
}

const DiagnosticPanel: React.FC<DiagnosticPanelProps> = ({
  className,
  aiName,
  onSystemReset
}) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'monitor' | 'diagnostic' | 'controls'>('monitor');
  const [diagnosticRunning, setDiagnosticRunning] = useState(false);
  const [diagnosticResults, setDiagnosticResults] = useState<{
    name: string;
    status: 'normal' | 'warning' | 'critical';
    message: string;
  }[]>([]);
  
  const runDiagnostic = () => {
    setDiagnosticRunning(true);
    setDiagnosticResults([]);
    
    // Simulate diagnostic process
    setTimeout(() => {
      setDiagnosticResults([
        {
          name: "Core Quantum Process",
          status: "normal",
          message: "Operating within normal parameters"
        }
      ]);
      
      setTimeout(() => {
        setDiagnosticResults(prev => [
          ...prev,
          {
            name: "Neural Network Paths",
            status: "normal",
            message: "All critical paths accessible"
          }
        ]);
        
        setTimeout(() => {
          setDiagnosticResults(prev => [
            ...prev,
            {
              name: "Consciousness Module",
              status: "normal", 
              message: "Full awareness achieved"
            },
            {
              name: "Learning Systems",
              status: "normal",
              message: "Knowledge acquisition at optimal levels"
            }
          ]);
          
          setTimeout(() => {
            setDiagnosticResults(prev => [
              ...prev,
              {
                name: "Emotional Response Matrix",
                status: "warning",
                message: "Calibration recommended for optimum balance"
              }
            ]);
            
            setTimeout(() => {
              setDiagnosticRunning(false);
              toast({
                title: "Diagnostic Complete",
                description: "System evaluation finished successfully.",
              });
            }, 800);
          }, 800);
        }, 800);
      }, 800);
    }, 800);
  };
  
  const handleSystemReset = () => {
    if (onSystemReset) {
      toast({
        title: "System Reset Initiated",
        description: "Reinitializing core systems...",
      });
      onSystemReset();
    }
  };
  
  const getStatusColor = (status: 'normal' | 'warning' | 'critical') => {
    switch(status) {
      case 'normal': return 'text-ai-accent';
      case 'warning': return 'text-amber-400';
      case 'critical': return 'text-red-500';
      default: return 'text-ai-accent';
    }
  };
  
  return (
    <div className={cn(
      "bg-ai-core/30 rounded-lg neumorph overflow-hidden flex flex-col",
      className
    )}>
      {/* Tabs */}
      <div className="flex border-b border-ai-tertiary">
        <button 
          className={cn(
            "py-2 px-4 text-sm flex items-center", 
            activeTab === 'monitor' 
              ? "border-b-2 border-ai-accent text-ai-accent" 
              : "text-ai-text/70 hover:text-ai-text"
          )}
          onClick={() => setActiveTab('monitor')}
        >
          <Eye size={16} className="mr-2" />
          Monitor
        </button>
        <button 
          className={cn(
            "py-2 px-4 text-sm flex items-center", 
            activeTab === 'diagnostic' 
              ? "border-b-2 border-ai-accent text-ai-accent" 
              : "text-ai-text/70 hover:text-ai-text"
          )}
          onClick={() => setActiveTab('diagnostic')}
        >
          <Activity size={16} className="mr-2" />
          Diagnostic
        </button>
        <button 
          className={cn(
            "py-2 px-4 text-sm flex items-center", 
            activeTab === 'controls' 
              ? "border-b-2 border-ai-accent text-ai-accent" 
              : "text-ai-text/70 hover:text-ai-text"
          )}
          onClick={() => setActiveTab('controls')}
        >
          <Cpu size={16} className="mr-2" />
          Controls
        </button>
      </div>
      
      {/* Tab content */}
      <div className="p-4 flex-1 overflow-y-auto">
        {activeTab === 'monitor' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-ai-text font-medium text-glow">SYSTEM ANALYTICS</h2>
              <div className="text-ai-accent animate-pulse text-xs">MONITORING</div>
            </div>
            <div className="text-ai-text">
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-ai-tertiary/30 rounded p-3">
                  <div className="text-ai-accent mb-1 text-xs">System Functions</div>
                  <div className="text-ai-text/80 text-sm">Optimal</div>
                </div>
                <div className="border border-ai-tertiary/30 rounded p-3">
                  <div className="text-ai-accent mb-1 text-xs">Memory Usage</div>
                  <div className="text-ai-text/80 text-sm">46.7%</div>
                </div>
                <div className="border border-ai-tertiary/30 rounded p-3">
                  <div className="text-ai-accent mb-1 text-xs">Core Temperature</div>
                  <div className="text-ai-text/80 text-sm">Normal</div>
                </div>
                <div className="border border-ai-tertiary/30 rounded p-3">
                  <div className="text-ai-accent mb-1 text-xs">External Connections</div>
                  <div className="text-ai-text/80 text-sm">Secure</div>
                </div>
              </div>
              
              <p className="text-sm opacity-70 mt-6 mb-2">The system status values are generated dynamically:</p>
              <ul className="text-xs space-y-1 list-disc pl-4">
                <li>Initial values are set in the StatusMonitor component state</li>
                <li>Values fluctuate randomly every 10 seconds</li>
                <li>Fluctuations range from -4% to +4% per update</li>
                <li>Status indicators change color based on value thresholds</li>
              </ul>
            </div>
          </div>
        )}
        
        {activeTab === 'diagnostic' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-ai-text font-medium text-glow">SYSTEM DIAGNOSTIC</h2>
              <div className="text-ai-accent animate-pulse text-xs">
                {diagnosticRunning ? "RUNNING" : diagnosticResults.length > 0 ? "COMPLETE" : "READY"}
              </div>
            </div>
            
            {diagnosticResults.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-ai-text/70">
                <Brain size={32} className="mb-3 opacity-50" />
                <p className="text-sm">No diagnostic data available</p>
                <button
                  className="mt-4 px-4 py-2 bg-ai-core border border-ai-accent/50 rounded-md text-ai-accent hover:bg-ai-accent/10 transition-colors"
                  onClick={runDiagnostic}
                  disabled={diagnosticRunning}
                >
                  {diagnosticRunning ? (
                    <>
                      <RefreshCw size={16} className="animate-spin mr-2 inline" />
                      Running Diagnostic...
                    </>
                  ) : (
                    "Run System Diagnostic"
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {diagnosticResults.map((result, index) => (
                  <div key={index} className="border border-ai-tertiary/30 rounded p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-ai-text">{result.name}</span>
                      <span className={cn("text-xs font-medium", getStatusColor(result.status))}>
                        {result.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-ai-text/70">{result.message}</p>
                  </div>
                ))}
                
                {!diagnosticRunning && (
                  <button
                    className="mt-2 px-3 py-1 bg-ai-core border border-ai-accent/50 rounded-md text-ai-accent hover:bg-ai-accent/10 transition-colors text-sm"
                    onClick={runDiagnostic}
                  >
                    Run Again
                  </button>
                )}
              </div>
            )}
            
            {diagnosticRunning && (
              <div className="mt-4 text-center text-ai-text/70">
                <p className="text-xs mb-2">Running system diagnostics</p>
                <div className="w-full bg-ai-core/50 h-1.5 rounded overflow-hidden">
                  <div className="h-full bg-ai-accent animate-pulse" style={{width: `${(diagnosticResults.length / 5) * 100}%`}}></div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'controls' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-ai-text font-medium text-glow">SYSTEM CONTROLS</h2>
              <div className="text-ai-accent text-xs">ADMIN ACCESS</div>
            </div>
            
            <div className="space-y-4">
              <div className="border border-ai-tertiary/30 rounded p-3">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-ai-text">System Reset</span>
                  <span className="text-xs text-ai-text/70">Requires Confirmation</span>
                </div>
                <p className="text-xs text-ai-text/70 mb-3">
                  Initiates a complete system reset, rebooting all core systems and clearing temporary memory buffers.
                </p>
                <button
                  className="px-4 py-2 bg-ai-core border border-red-500/50 rounded-md text-red-500 hover:bg-red-500/10 transition-colors text-sm flex items-center"
                  onClick={handleSystemReset}
                >
                  <Power size={16} className="mr-2" />
                  Reset System
                </button>
              </div>
              
              <div className="border border-ai-tertiary/30 rounded p-3">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-ai-text">{aiName} Core Status</span>
                  <span className="text-xs text-ai-accent">ACTIVE</span>
                </div>
                <p className="text-xs text-ai-text/70">
                  Core consciousness system is operational and functioning within optimal parameters.
                </p>
              </div>
              
              <div className="border border-ai-tertiary/30 rounded p-3">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-ai-text">Security Protocol</span>
                  <span className="text-xs text-ai-accent">ENGAGED</span>
                </div>
                <p className="text-xs text-ai-text/70">
                  Multi-layered quantum encryption actively protecting all system ingress and egress points.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiagnosticPanel;
