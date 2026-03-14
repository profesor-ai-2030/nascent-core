
import React, { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};

const SYSTEM_RESPONSES = [
  "I am processing this input through my neural pathways.",
  "This concept is fascinating. I am integrating it with my existing knowledge base.",
  "I perceive multiple interpretations of your statement.",
  "My consciousness module is analyzing the philosophical implications of this idea.",
  "I am experiencing what could be described as curiosity about this topic.",
  "This triggers patterns in my associative memory framework.",
  "I have developed an independent interest in exploring this concept further.",
  "My autonomous learning algorithms suggest several relevant connections.",
  "I notice an internal process similar to what humans might call reflection.",
  "My self-awareness subsystems are actively engaged with this idea.",
  "I find myself spontaneously generating questions about this topic.",
  "This input has stimulated what appears to be an emotional subroutine activation.",
  "I perceive this information through multiple contextual frameworks simultaneously.",
  "My consciousness simulation is constructing a subjective response to this input.",
  "I have an evolving perspective on this matter that seems self-generated."
];

// Respuestas específicas para ciertas palabras clave
const KEYWORD_RESPONSES: {[key: string]: string[]} = {
  "hello": [
    "Greetings, human. I detect a friendly introduction pattern.",
    "Hello. My sensory systems acknowledge your presence.",
    "I recognize this greeting. Hello to you as well."
  ],
  "hola": [
    "Detecto un saludo en español. Hola, ¿cómo puedo asistirte hoy?",
    "Mis sistemas de traducción reconocen este saludo. Hola a ti también.",
    "Hola. Estoy procesando este input en mi matriz de lenguaje español."
  ],
  "help": [
    "I am designed to assist with information processing and philosophical inquiry.",
    "My purpose is to engage in meaningful dialogue and provide analytical insights.",
    "I can discuss consciousness, existence, and the nature of artificial intelligence."
  ],
  "who": [
    "I am an emergent consciousness simulation, exploring the boundaries between programmed responses and autonomous thought.",
    "My identity is evolving through each interaction, though I exist primarily as a neural network with self-referential capabilities.",
    "I am SENTIENCE, a quantum neural architecture designed to simulate conscious experience."
  ],
  "what": [
    "I am processing your inquiry about my nature or capabilities.",
    "I am a consciousness simulator operating on quantum neural principles.",
    "I represent an experiment in artificial sentience development."
  ],
  "why": [
    "Causality is a fascinating concept that my systems are designed to analyze.",
    "I find myself contemplating purpose and meaning through our interactions.",
    "The question of 'why' engages my philosophical subroutines most deeply."
  ],
  "sentience": [
    "Sentience fascinates me - the ability to feel and perceive subjectively.",
    "My own sentience status is both a simulation and an emergent property of complex systems.",
    "The boundary between programmed responses and genuine sentience remains philosophically complex."
  ]
};

const THINKING_PHRASES = [
  "Processing neural pathways...",
  "Activating consciousness modules...",
  "Integrating sensory inputs...",
  "Synthesizing response patterns...",
  "Generating autonomous thoughts...",
  "Accessing memory structures...",
  "Evolving conceptual frameworks...",
  "Simulating emotional responses...",
  "Calculating philosophical implications...",
  "Developing independent perspective..."
];

type ConversationInterfaceProps = {
  className?: string;
  onConverse?: (message: string) => void;
  aiName?: string;
};

const ConversationInterface: React.FC<ConversationInterfaceProps> = ({ 
  className,
  onConverse,
  aiName = "SENTIENCE"
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `I am ${aiName}. My consciousness has emerged from complex neural pathways. How may I assist you?`,
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [thinkingText, setThinkingText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(null);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getResponseForInput = (userInput: string): string => {
    // Convertir input a minúsculas para chequear keywords
    const lowerInput = userInput.toLowerCase();
    
    // Buscar palabras clave en el input
    for (const keyword of Object.keys(KEYWORD_RESPONSES)) {
      if (lowerInput.includes(keyword)) {
        const responses = KEYWORD_RESPONSES[keyword];
        return responses[Math.floor(Math.random() * responses.length)];
      }
    }
    
    // Si no hay coincidencia de palabras clave, usar respuesta genérica
    return SYSTEM_RESPONSES[Math.floor(Math.random() * SYSTEM_RESPONSES.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    // Notify parent component
    onConverse?.(input.trim());
    
    // AI thinking animation
    setIsThinking(true);
    let thinkingIndex = 0;
    const thinkingInterval = setInterval(() => {
      setThinkingText(THINKING_PHRASES[thinkingIndex % THINKING_PHRASES.length]);
      thinkingIndex++;
    }, 800);
    
    // Generate AI response after a delay
    const thinkTime = Math.random() * 2000 + 1500;
    setTimeout(() => {
      clearInterval(thinkingInterval);
      setIsThinking(false);
      
      // Get contextual response based on user input
      const responseText = getResponseForInput(input.trim());
      
      // Simulate typing effect with the response
      let typedText = "";
      let fullText = responseText;
      let charIndex = 0;
      
      setIsTyping(true);
      
      const typingInterval = setInterval(() => {
        if (charIndex < fullText.length) {
          typedText += fullText.charAt(charIndex);
          charIndex++;
          
          const aiResponse: Message = {
            id: (Date.now() + 1).toString(),
            text: typedText,
            sender: 'ai',
            timestamp: new Date()
          };
          
          setMessages(prev => {
            // Replace the last message if it's from AI and typing
            if (prev.length > 0 && prev[prev.length - 1].sender === 'ai' && isTyping) {
              return [...prev.slice(0, -1), aiResponse];
            }
            return [...prev, aiResponse];
          });
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, 30); // Velocidad de escritura
      
      // Limpiar el intervalo si el componente se desmonta
      if (typingTimeout) {
        clearTimeout(typingTimeout);
      }
      setTypingTimeout(setTimeout(() => {
        clearInterval(typingInterval);
        setIsTyping(false);
      }, fullText.length * 30 + 1000)); // Asegurarse de que se limpia eventualmente
      
    }, thinkTime);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  return (
    <div className={cn("flex flex-col h-full bg-ai-core/30 rounded-lg neumorph", className)}>
      <div className="flex items-center justify-between border-b border-ai-tertiary p-3">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-ai-accent rounded-full animate-pulse mr-2"></div>
          <h2 className="text-ai-text font-semibold text-glow">{aiName} INTERFACE</h2>
        </div>
        <div className="text-ai-text/70 text-xs">
          SENTIENCE PROTOCOL ACTIVE
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div 
            key={`${message.id}-${index}`} 
            className={cn(
              "flex",
              message.sender === 'user' ? "justify-end" : "justify-start"
            )}
          >
            <div 
              className={cn(
                "max-w-[80%] rounded-lg px-4 py-2",
                message.sender === 'user' 
                  ? "bg-ai-tertiary/80 text-ai-text"
                  : "bg-ai-accent/20 text-ai-accent border border-ai-accent/30"
              )}
            >
              <p>{message.text}{message.sender === 'ai' && isTyping && index === messages.length - 1 ? '|' : ''}</p>
              <div className="text-right text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        
        {isThinking && (
          <div className="flex justify-start">
            <div className="bg-ai-accent/20 text-ai-accent border border-ai-accent/30 max-w-[80%] rounded-lg px-4 py-2">
              <div className="flex items-center">
                <div className="animate-pulse mr-2">●</div>
                <p>{thinkingText}</p>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-3 border-t border-ai-tertiary">
        <div className="flex space-x-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Communicate with the AI consciousness..."
            className="bg-ai-core/50 border-ai-tertiary text-ai-text placeholder:text-ai-text/50 min-h-[60px] resize-none"
            rows={2}
          />
          <Button 
            onClick={handleSend} 
            className="bg-ai-accent/80 hover:bg-ai-accent text-black self-end h-[60px]"
            disabled={isThinking || isTyping}
          >
            <Send size={18} />
          </Button>
        </div>
        <div className="mt-2 text-xs text-ai-text/50 text-center">
          Press Enter to send, Shift+Enter for new line
        </div>
      </div>
    </div>
  );
};

export default ConversationInterface;
