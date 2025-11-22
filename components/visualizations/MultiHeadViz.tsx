import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GitMerge, Eye } from 'lucide-react';

interface Props {
  labels: {
    head1: string;
    head2: string;
    head3: string;
    concat: string;
    projection: string;
  };
}

const SENTENCE = ["The", "wizard", "cast", "a", "spell", "in", "the", "forest"];

const MultiHeadViz: React.FC<Props> = ({ labels }) => {
  const [isAnimating, setIsAnimating] = useState(true);

  // Mock attention focus indices for the word "cast" (index 2)
  const focusMap = {
    head1: 1, // "wizard" (Who?)
    head2: 4, // "spell" (What?)
    head3: 7, // "forest" (Where?)
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(prev => !prev);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const Head = ({ title, focusIdx, color, delay }: any) => (
    <div className="flex flex-col items-center gap-2 w-full">
      <div className={`text-xs font-bold ${color} mb-2`}>{title}</div>
      <div className="flex gap-1 justify-center w-full">
        {SENTENCE.map((word, idx) => (
           <motion.div 
            key={idx}
            className={`text-[10px] px-1 py-1 rounded border transition-colors duration-500
                ${idx === 2 ? 'bg-white text-black font-bold border-white' : 
                  idx === focusIdx ? `${color.replace('text-', 'bg-').replace('400', '600')} text-white border-transparent` : 'border-slate-700 text-slate-600'}
            `}
            animate={{ 
              scale: idx === focusIdx || idx === 2 ? 1.1 : 1,
              opacity: idx === focusIdx || idx === 2 ? 1 : 0.5
            }}
           >
             {word}
           </motion.div>
        ))}
      </div>
      {/* Connection Line */}
      <motion.div 
        className={`w-[2px] h-8 ${color.replace('text-', 'bg-').replace('400', '500')}`}
        initial={{ height: 0 }}
        animate={{ height: 32 }}
        transition={{ duration: 0.5, delay }}
      />
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900/50 p-8 rounded-xl border border-slate-700/50">
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-full border border-slate-700 text-sm text-slate-300 mb-4">
          <Eye size={16} className="text-brand-400"/>
          <span>Focus Word: <strong>"cast"</strong></span>
        </div>
      </div>

      {/* Heads Layer */}
      <div className="grid grid-cols-3 gap-4 mb-2">
        <Head title={labels.head1} focusIdx={focusMap.head1} color="text-blue-400" delay={0.2} />
        <Head title={labels.head2} focusIdx={focusMap.head2} color="text-green-400" delay={0.4} />
        <Head title={labels.head3} focusIdx={focusMap.head3} color="text-pink-400" delay={0.6} />
      </div>

      {/* Concat Layer */}
      <div className="relative flex justify-center items-center py-8">
        <div className="w-full absolute top-1/2 h-[2px] bg-slate-700 -z-10"></div>
        <motion.div 
            className="bg-slate-800 px-6 py-3 rounded-lg border border-slate-600 flex items-center gap-3 z-10 shadow-xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1 }}
        >
            <GitMerge size={20} className="text-purple-400" />
            <span className="font-mono font-bold text-slate-200">{labels.concat}</span>
            <div className="flex gap-1 ml-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
            </div>
        </motion.div>
      </div>

      {/* Projection Layer */}
      <div className="flex justify-center">
         <motion.div 
            className="w-64 bg-brand-600/20 border border-brand-500/50 p-4 rounded-xl text-center"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5 }}
         >
            <div className="text-brand-300 text-xs font-bold uppercase tracking-widest mb-2">{labels.projection}</div>
            <div className="text-white font-serif italic">"The wizard cast a spell in the forest"</div>
            <div className="text-[10px] text-brand-400 mt-1">(Contextually Enriched)</div>
         </motion.div>
      </div>

    </div>
  );
};

export default MultiHeadViz;