import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, Clock, Zap } from 'lucide-react';

interface Props {
  labels: {
    rnnLabel: string;
    transformerLabel: string;
    play: string;
    reset: string;
  };
}

const WORDS = ["The", "quick", "brown", "fox", "jumps"];

const RNNvsTransformer: React.FC<Props> = ({ labels }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setStep((prev) => {
          if (prev >= WORDS.length) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setStep(0);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900/50 rounded-xl p-6 border border-slate-700/50">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-4">
           <button 
            onClick={() => setIsPlaying(true)} 
            disabled={isPlaying || step >= WORDS.length}
            className="flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-medium transition-colors"
          >
            <Play size={16} /> {labels.play}
          </button>
          <button 
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-medium transition-colors"
          >
            <RotateCcw size={16} /> {labels.reset}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* RNN Side */}
        <div className="relative p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex items-center gap-2 mb-4 text-slate-300">
            <Clock size={20} className="text-orange-400" />
            <h3 className="font-bold">{labels.rnnLabel}</h3>
          </div>
          <div className="flex flex-col gap-4">
            {WORDS.map((word, idx) => (
              <div key={`rnn-${idx}`} className="flex items-center gap-4">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-300
                    ${step > idx ? 'bg-orange-500 border-orange-400 text-white shadow-[0_0_10px_rgba(249,115,22,0.5)]' : 
                      step === idx && isPlaying ? 'bg-orange-500/50 border-orange-400 animate-pulse' : 'bg-slate-700 border-slate-600 text-slate-400'}
                  `}
                >
                  t{idx+1}
                </div>
                <span className={`transition-opacity duration-300 ${step >= idx ? 'opacity-100 text-white' : 'opacity-30 text-slate-400'}`}>
                  {word}
                </span>
                {idx > 0 && (
                  <motion.div 
                    className="absolute left-[2.25rem]"
                    style={{ top: `${3.5 + (idx-1) * 3.5}rem`, height: '2rem', width: '2px' }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: step > idx ? 1 : 0, backgroundColor: step > idx ? '#f97316' : '#334155' }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs text-slate-400 h-4">
            {isPlaying && step < WORDS.length && `Processing step ${step + 1}... Waiting for previous context.`}
            {step === WORDS.length && "Sequence complete. Linear time O(n)."}
          </div>
        </div>

        {/* Transformer Side */}
        <div className="relative p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="flex items-center gap-2 mb-4 text-slate-300">
            <Zap size={20} className="text-brand-400" />
            <h3 className="font-bold">{labels.transformerLabel}</h3>
          </div>
          <div className="flex flex-col gap-4">
            {WORDS.map((word, idx) => (
              <div key={`trans-${idx}`} className="flex items-center gap-4">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition-all duration-500
                    ${isPlaying ? 'bg-brand-500 border-brand-400 text-white shadow-[0_0_15px_rgba(139,92,246,0.6)]' : 'bg-slate-700 border-slate-600 text-slate-400'}
                  `}
                >
                  T
                </div>
                <span className={`transition-opacity duration-300 ${isPlaying || step === WORDS.length ? 'opacity-100 text-white' : 'opacity-30 text-slate-400'}`}>
                  {word}
                </span>
              </div>
            ))}
          </div>
           {/* Parallel Connections Animation */}
           <div className="absolute inset-0 pointer-events-none">
             {isPlaying && WORDS.map((_, i) => (
                WORDS.map((_, j) => (
                  i !== j ? (
                    <motion.div
                      key={`${i}-${j}`}
                      className="absolute bg-brand-500/20"
                      style={{
                        left: '2.5rem',
                        top: `${4.5 + i * 3.5}rem`,
                        width: '2px',
                        height: `${(j-i) * 3.5}rem`,
                        transformOrigin: 'top',
                      }}
                      initial={{ scaleY: 0, opacity: 0 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    />
                  ) : null
                ))
             ))}
           </div>
           <div className="mt-4 text-xs text-slate-400 h-4">
            {isPlaying && "Processing all tokens simultaneously in parallel."}
            {step === WORDS.length && "Sequence complete. Constant time O(1)."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RNNvsTransformer;