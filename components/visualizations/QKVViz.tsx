import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Key, Database, Calculator, ArrowRight } from 'lucide-react';

interface Props {
  labels: {
    query: string;
    key: string;
    value: string;
    dotProduct: string;
    softmax: string;
    output: string;
    analogy: string;
  };
}

const QKVViz: React.FC<Props> = ({ labels }) => {
  const [activeStep, setActiveStep] = useState(0);

  // Mock data representing vector values
  const vectorData = {
    query: [0.8, 0.2, 0.5], // "Wolf" concept
    keys: [
      { id: 1, label: "Book A (Cooking)", vec: [0.1, 0.9, 0.1] },
      { id: 2, label: "Book B (Biology)", vec: [0.9, 0.1, 0.6] }, // Match
      { id: 3, label: "Book C (Sports)", vec: [0.2, 0.2, 0.8] },
    ],
    values: [
      { id: 1, content: "Recipes..." },
      { id: 2, content: "Pack behaviors..." },
      { id: 3, content: "Scores..." },
    ]
  };

  // Simple dot product calc
  const getDotProduct = (v1: number[], v2: number[]) => {
    return v1.reduce((acc, cur, i) => acc + cur * v2[i], 0);
  };

  const scores = vectorData.keys.map(k => getDotProduct(vectorData.query, k.vec));
  
  // Pseudo softmax for visual simplicity
  const maxScore = Math.max(...scores);
  const softmax = scores.map(s => Math.exp(s * 2) / scores.reduce((a, b) => a + Math.exp(b * 2), 0));

  return (
    <div className="w-full max-w-5xl mx-auto bg-slate-900/80 p-8 rounded-2xl border border-slate-700">
      
      <div className="flex items-center gap-3 mb-8 text-slate-400 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
        <div className="p-2 bg-brand-500/20 rounded-full text-brand-400">
            <Search size={18} />
        </div>
        <p className="text-sm font-mono">{labels.analogy}</p>
      </div>

      <div className="grid md:grid-cols-5 gap-6 items-start relative">
        
        {/* STEP 1: QUERY */}
        <div className={`flex flex-col items-center ${activeStep >= 0 ? 'opacity-100' : 'opacity-30'}`}>
            <h4 className="font-bold text-brand-400 mb-4 text-center">{labels.query}</h4>
            <motion.div 
                className="bg-brand-900 border border-brand-600 p-4 rounded-xl w-full text-center relative"
                whileHover={{ scale: 1.05 }}
            >
                <span className="text-xs text-brand-200 block mb-2">Input: "Wolf"</span>
                <div className="flex gap-1 justify-center">
                    {vectorData.query.map((v, i) => (
                        <div key={i} className="w-4 h-8 bg-brand-500 rounded-sm" style={{ opacity: v }} />
                    ))}
                </div>
            </motion.div>
        </div>

        {/* STEP 2: KEYS */}
        <div className={`flex flex-col items-center ${activeStep >= 0 ? 'opacity-100' : 'opacity-30'}`}>
            <h4 className="font-bold text-orange-400 mb-4 text-center">{labels.key}</h4>
            <div className="space-y-2 w-full">
                {vectorData.keys.map((k, idx) => (
                    <motion.div 
                        key={k.id}
                        className="bg-slate-800 border border-orange-900/50 p-3 rounded-lg text-center"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <div className="flex gap-1 justify-center mb-1">
                             {k.vec.map((v, i) => (
                                <div key={i} className="w-3 h-4 bg-orange-500 rounded-sm" style={{ opacity: v }} />
                            ))}
                        </div>
                        <span className="text-[10px] text-slate-400 block">{k.label}</span>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* STEP 3: MATRIX MULT (DOT PRODUCT) */}
        <div className={`flex flex-col items-center ${activeStep >= 0 ? 'opacity-100' : 'opacity-30'}`}>
            <h4 className="font-bold text-blue-400 mb-4 text-center">{labels.dotProduct}</h4>
            <div className="space-y-4 w-full mt-2">
                 {scores.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                        <div className="h-1 bg-slate-700 flex-1 rounded-full overflow-hidden">
                            <motion.div 
                                className="h-full bg-blue-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${s * 100}%` }}
                                transition={{ duration: 1 }}
                            />
                        </div>
                        <span className="text-xs text-blue-300 font-mono">{s.toFixed(2)}</span>
                    </div>
                 ))}
            </div>
            <div className="mt-4 p-2 bg-slate-800 rounded border border-slate-600 text-[10px] font-mono text-slate-400 text-center">
                Score = Q • K^T <br/>
                <span className="text-xs text-yellow-500">Divided by √d_k to stabilize gradients</span>
            </div>
        </div>

        {/* STEP 4: SOFTMAX */}
        <div className={`flex flex-col items-center ${activeStep >= 0 ? 'opacity-100' : 'opacity-30'}`}>
            <h4 className="font-bold text-green-400 mb-4 text-center">{labels.softmax}</h4>
             <div className="space-y-4 w-full mt-2">
                 {softmax.map((s, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                        <div className="h-2 bg-slate-700 flex-1 rounded-full overflow-hidden">
                            <motion.div 
                                className="h-full bg-green-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${s * 100}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </div>
                        <span className="text-xs text-green-300 font-mono">{(s * 100).toFixed(0)}%</span>
                    </div>
                 ))}
            </div>
        </div>

        {/* STEP 5: VALUES (OUTPUT) */}
        <div className={`flex flex-col items-center ${activeStep >= 0 ? 'opacity-100' : 'opacity-30'}`}>
            <h4 className="font-bold text-purple-400 mb-4 text-center">{labels.output}</h4>
            <div className="space-y-2 w-full">
                {vectorData.values.map((v, idx) => (
                    <motion.div 
                        key={v.id}
                        className="bg-slate-800 border border-purple-900/50 p-3 rounded-lg text-center transition-all duration-500"
                        style={{ opacity: 0.2 + softmax[idx] }}
                    >
                        <div className="flex justify-center items-center gap-2">
                            <Database size={14} className="text-purple-400"/>
                            <span className="text-xs text-purple-200">{v.content}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
             <motion.div 
                className="mt-6 p-3 bg-purple-900/40 border border-purple-500/50 rounded-xl text-center w-full"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.5 }}
             >
                 <span className="text-xs text-purple-200 block">Final Representation</span>
                 <div className="font-bold text-white">Weighted Mix</div>
                 <div className="text-[10px] text-purple-300 mt-1">Mostly "Book B", little of "A/C"</div>
             </motion.div>
        </div>

      </div>
    </div>
  );
};

export default QKVViz;