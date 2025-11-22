import React from 'react';
import { ArrowRight, Layers, Zap, Activity } from 'lucide-react';

const ComplexityViz: React.FC = () => {
  const metrics = [
    { 
        name: "Self-Attention", 
        complexity: "O(n² · d)", 
        sequential: "O(1)", 
        pathLength: "O(1)",
        color: "border-brand-500 bg-brand-500/10",
        textColor: "text-brand-400",
        icon: Zap
    },
    { 
        name: "Recurrent (RNN)", 
        complexity: "O(n · d²)", 
        sequential: "O(n)", 
        pathLength: "O(n)",
        color: "border-orange-500 bg-orange-500/10",
        textColor: "text-orange-400",
        icon: Activity
    },
    { 
        name: "Convolutional", 
        complexity: "O(k · n · d²)", 
        sequential: "O(1)", 
        pathLength: "O(log_k(n))",
        color: "border-blue-500 bg-blue-500/10",
        textColor: "text-blue-400",
        icon: Layers
    },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
            {metrics.map((m, idx) => (
                <div key={idx} className={`relative p-6 rounded-2xl border ${m.color} flex flex-col items-center text-center hover:scale-105 transition-transform`}>
                    <div className={`p-3 rounded-full bg-slate-900 border border-slate-700 mb-4 ${m.textColor}`}>
                        <m.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-6">{m.name}</h3>
                    
                    <div className="space-y-4 w-full">
                        <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Max Path Length</div>
                            <div className={`text-2xl font-mono font-bold ${m.name === 'Self-Attention' ? 'text-green-400' : 'text-slate-400'}`}>
                                {m.pathLength}
                            </div>
                            {m.name === 'Recurrent (RNN)' && <div className="text-[10px] text-red-400 mt-1">Bad for long sentences</div>}
                            {m.name === 'Self-Attention' && <div className="text-[10px] text-green-400 mt-1">Instant access</div>}
                        </div>

                        <div className="w-full h-[1px] bg-slate-700/50"></div>

                        <div>
                            <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Sequential Ops</div>
                            <div className={`text-lg font-mono font-bold ${m.name === 'Recurrent (RNN)' ? 'text-red-400' : 'text-green-400'}`}>
                                {m.sequential}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        <div className="mt-8 p-4 bg-slate-800/50 rounded-lg text-sm text-slate-400 text-center border border-slate-700">
            <span className="font-bold text-white">Key Insight:</span> Shorter path lengths make it easier to learn long-range dependencies. 
            Self-Attention connects any two words in a constant number of operations.
        </div>
    </div>
  );
};

export default ComplexityViz;