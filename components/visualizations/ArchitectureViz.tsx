import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, Database, Eye, EyeOff, Zap, Layers, Network } from 'lucide-react';
import { CONTENT } from '../../constants';
import { Language } from '../../types';

interface Props {
    language: Language;
}

const ArchitectureViz: React.FC<Props> = ({ language }) => {
    const text = CONTENT[language].architectureViz;
    const [activeId, setActiveId] = useState<string | null>(null);

    // Components for the diagram
    const Block = ({ id, label, icon: Icon, color, height = 'h-12' }: any) => (
        <motion.div
            onClick={() => setActiveId(id)}
            className={`
                ${height} w-full rounded-lg border flex items-center justify-center gap-2 cursor-pointer relative z-10
                transition-all shadow-lg
                ${activeId === id ? 'ring-2 ring-white border-transparent scale-105' : 'border-white/10 opacity-90 hover:opacity-100'}
                ${color}
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            {Icon && <Icon size={16} className="text-white/70" />}
            <span className="font-bold text-xs md:text-sm text-white text-center leading-tight px-2">{label}</span>
        </motion.div>
    );

    const Arrow = () => <div className="h-4 w-[2px] bg-slate-600 mx-auto my-1"></div>;
    
    const ConnectionLine = () => (
        <div className="absolute top-1/2 left-full w-8 md:w-16 h-[2px] bg-gradient-to-r from-brand-500 to-blue-500">
             <div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-blue-500 rotate-45"></div>
             <motion.div 
                className="absolute top-[-4px] left-0 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]"
                animate={{ x: [0, 60], opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
             />
             <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-slate-400 font-mono bg-slate-900 px-1">K,V</span>
        </div>
    );

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* DIAGRAM AREA */}
            <div className="w-full lg:w-7/12 bg-slate-900/50 p-4 md:p-8 rounded-xl border border-slate-700/50 relative select-none">
                
                <div className="flex justify-between gap-4 md:gap-12 relative">
                    
                    {/* ENCODER STACK */}
                    <div className="flex-1 flex flex-col">
                        <div className="text-center mb-4 text-slate-400 font-mono text-xs uppercase tracking-widest">{text.encoder.title}</div>
                        
                        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 relative group">
                            {/* Stack Count Indicator */}
                            <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 -rotate-90 font-mono">Nx6 Layers</div>
                            
                            <Block id="addNorm" label={text.addNorm.title} color="bg-yellow-600" height="h-8" />
                            <Arrow />
                            <Block id="ffn" label={text.ffn.title} icon={Network} color="bg-blue-600" />
                            <Arrow />
                            <Block id="addNorm" label={text.addNorm.title} color="bg-yellow-600" height="h-8" />
                            <Arrow />
                            <Block id="mha" label={text.mha.title} icon={Eye} color="bg-brand-600" />
                            
                            {/* K, V Output connection point */}
                            <div className="absolute top-[85%] right-0 translate-x-1/2 translate-y-[-50%] z-0 w-4 h-4 bg-brand-500 rounded-full blur-sm opacity-50"></div>
                        </div>

                        <Arrow />
                        <Block id="embeddings" label={text.embeddings.title + " + PE"} color="bg-slate-600" />
                        <Arrow />
                        <div className="text-center p-2 bg-slate-800 rounded-lg border border-slate-700 text-xs text-slate-400 font-mono mt-1">
                           {text.inputs.title}
                        </div>
                    </div>

                    {/* CROSS CONNECTION */}
                    <div className="absolute top-[35%] left-[45%] md:left-[48%] w-[10%] h-[2px] z-0 hidden md:block">
                         {/* Conceptual connection visualized below */}
                    </div>

                    {/* DECODER STACK */}
                    <div className="flex-1 flex flex-col mt-8 md:mt-0">
                         <div className="text-center mb-4 text-slate-400 font-mono text-xs uppercase tracking-widest">{text.decoder.title}</div>
                         
                         <Block id="linear" label={text.linear.title} color="bg-purple-600" height="h-10" />
                         <Arrow />
                         
                         <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 relative">
                            <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 rotate-90 font-mono">Nx6 Layers</div>

                            <Block id="addNorm" label={text.addNorm.title} color="bg-yellow-600" height="h-8" />
                            <Arrow />
                            <Block id="ffn" label={text.ffn.title} icon={Network} color="bg-blue-600" />
                            <Arrow />
                            <Block id="addNorm" label={text.addNorm.title} color="bg-yellow-600" height="h-8" />
                            <Arrow />
                            <div className="relative">
                                <Block id="crossAttn" label={text.crossAttn.title} icon={Database} color="bg-brand-500" />
                                {/* Connection from Encoder */}
                                <div className="hidden md:block absolute top-1/2 right-full w-8 md:w-12 h-[2px] bg-slate-500">
                                     <motion.div 
                                        className="absolute top-[-3px] left-0 w-2 h-2 bg-brand-300 rounded-full"
                                        animate={{ x: [0, 40], opacity: [0, 1, 0] }}
                                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                     />
                                </div>
                            </div>
                            <Arrow />
                            <Block id="addNorm" label={text.addNorm.title} color="bg-yellow-600" height="h-8" />
                            <Arrow />
                            <Block id="maskedMha" label={text.maskedMha.title} icon={EyeOff} color="bg-brand-700" />
                         </div>

                         <Arrow />
                         <Block id="embeddings" label={text.embeddings.title + " + PE"} color="bg-slate-600" />
                         <Arrow />
                         <div className="text-center p-2 bg-slate-800 rounded-lg border border-slate-700 text-xs text-slate-400 font-mono mt-1">
                            Outputs (Shifted)
                        </div>
                    </div>
                </div>
            </div>

            {/* EXPLANATION PANEL */}
            <div className="w-full lg:w-5/12 min-h-[400px]">
                <AnimatePresence mode="wait">
                    {activeId ? (
                        <motion.div
                            key={activeId}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="bg-slate-800/80 border border-slate-600 p-6 rounded-xl h-full shadow-2xl"
                        >
                            {/* @ts-ignore - dynamic indexing */}
                            <h3 className="text-2xl font-bold text-white mb-1">{text[activeId].title}</h3>
                            {/* @ts-ignore */}
                            <h4 className="text-brand-400 font-serif italic mb-6">{text[activeId].subtitle}</h4>
                            
                            <div className="space-y-6">
                                <div>
                                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Function</h5>
                                    {/* @ts-ignore */}
                                    <p className="text-slate-300 leading-relaxed">{text[activeId].description}</p>
                                </div>
                                
                                <div className="bg-brand-900/20 border-l-4 border-brand-500 p-4 rounded-r-lg">
                                    <h5 className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Analogy</h5>
                                    {/* @ts-ignore */}
                                    <p className="text-brand-100 text-sm italic">"{text[activeId].analogy}"</p>
                                </div>

                                <div>
                                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Technical Detail</h5>
                                    {/* @ts-ignore */}
                                    <p className="text-slate-400 text-sm font-mono bg-slate-900 p-3 rounded border border-slate-700/50">{text[activeId].technical}</p>
                                </div>
                            </div>

                        </motion.div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-500 text-center p-8 border-2 border-dashed border-slate-700 rounded-xl bg-slate-900/20">
                            <Layers size={48} className="mb-4 opacity-50" />
                            <p className="text-lg font-medium text-slate-400">Select a component to investigate</p>
                            <p className="text-sm opacity-60 mt-2">Click on any block in the diagram to reveal its function, analogy, and technical details.</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ArchitectureViz;