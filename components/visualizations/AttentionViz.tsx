import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  hoverInstruction: string;
}

// A simplified self-attention matrix for "The animal didn't cross the street because it was too tired"
// Focusing on "it" (index 7)
const SENTENCE = ["The", "animal", "didn't", "cross", "the", "street", "because", "it", "was", "too", "tired"];

// Fake attention weights for demo purposes. 
// Key: index of the word being hovered. Value: Array of weights for all words.
const ATTENTION_WEIGHTS: Record<number, number[]> = {
  // "it" strongly attends to "animal" and "tired"
  7: [0.0, 0.8, 0.0, 0.1, 0.0, 0.1, 0.2, 1.0, 0.1, 0.0, 0.6], 
  // "tired" attends to "it" and "animal"
  10: [0.0, 0.4, 0.0, 0.0, 0.0, 0.0, 0.1, 0.7, 0.2, 0.5, 1.0],
  // "street" attends to "cross"
  5: [0.1, 0.0, 0.0, 0.6, 0.3, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0],
};

const AttentionViz: React.FC<Props> = ({ hoverInstruction }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getOpacity = (targetIndex: number) => {
    if (hoveredIndex === null) return 0.3;
    if (hoveredIndex === targetIndex) return 1;
    
    const weights = ATTENTION_WEIGHTS[hoveredIndex];
    if (weights) {
      return Math.max(0.1, weights[targetIndex]);
    }
    // Default randomish fallback if not manually defined
    return Math.max(0.1, 1 - Math.abs(hoveredIndex - targetIndex) * 0.2);
  };

  const getColor = (targetIndex: number) => {
    if (hoveredIndex === null) return 'text-slate-400';
    const opacity = getOpacity(targetIndex);
    if (opacity > 0.5) return 'text-brand-400 font-bold scale-110';
    return 'text-slate-500';
  };

  return (
    <div className="w-full max-w-5xl mx-auto">
        <p className="text-center text-slate-400 mb-8 italic">{hoverInstruction}</p>
        
        <div className="glass rounded-2xl p-8 md:p-12 flex flex-wrap justify-center gap-x-4 gap-y-8 relative min-h-[300px] items-center">
            {SENTENCE.map((word, idx) => (
                <div 
                    key={idx}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`relative z-10 cursor-pointer transition-all duration-300 text-2xl md:text-3xl font-serif ${getColor(idx)}`}
                >
                    {word}
                    {/* Weight Value Indicator on Hover */}
                    {hoveredIndex !== null && ATTENTION_WEIGHTS[hoveredIndex] && (
                        <motion.span 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-sans text-slate-500 pointer-events-none"
                        >
                            {ATTENTION_WEIGHTS[hoveredIndex][idx].toFixed(1)}
                        </motion.span>
                    )}
                </div>
            ))}

            {/* Visualization Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                {hoveredIndex !== null && SENTENCE.map((_, targetIdx) => {
                    if (targetIdx === hoveredIndex) return null;
                    const opacity = getOpacity(targetIdx);
                    if (opacity < 0.1) return null;

                    // This is a rough approximation of positions since we can't easily get exact DOM rects in this static SVG without refs.
                    // In a real production app, we'd use useRef and getBoundingClientRect.
                    // For this demo, we assume a flex layout flow.
                    
                    // We will just draw arcs from bottom center for simplicity in this constrained environment
                    // Or we create a simpler 1D visualization below the text.
                    return null; 
                })}
                
                {/* Simplified Connection Visualization in a separate layer below if needed. 
                    Since strict coordinate mapping is hard without refs/layout effects, 
                    we rely on the opacity/color changes above for the primary effect.
                */}
            </svg>

            {/* Relationship Explainer */}
            <div className="absolute bottom-4 left-0 w-full text-center">
                {hoveredIndex === 7 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block bg-brand-900/80 px-4 py-2 rounded-lg border border-brand-500/30 text-brand-200 text-sm"
                    >
                        "it" refers to "animal" (high attention), not "street" (low attention).
                    </motion.div>
                )}
                 {hoveredIndex === 10 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block bg-brand-900/80 px-4 py-2 rounded-lg border border-brand-500/30 text-brand-200 text-sm"
                    >
                        Who was "tired"? The "animal".
                    </motion.div>
                )}
            </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-8">
             <div className="h-2 rounded bg-gradient-to-r from-slate-800 to-brand-600 col-span-3"></div>
             <div className="text-xs text-slate-500">Low Attention</div>
             <div className="text-xs text-slate-500 text-center">Medium</div>
             <div className="text-xs text-brand-400 text-right">High Attention</div>
        </div>
    </div>
  );
};

export default AttentionViz;