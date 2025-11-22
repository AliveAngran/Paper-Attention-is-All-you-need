import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Plus } from 'lucide-react';

interface Props {
    language: 'EN' | 'CN';
}

const ArchitectureViz: React.FC<Props> = ({ language }) => {
    const [activeBlock, setActiveBlock] = useState<string | null>(null);

    const blocks = [
        { id: 'input', label: language === 'EN' ? 'Input Embedding' : '输入嵌入', desc: language === 'EN' ? 'Converts words to vectors.' : '将单词转换为向量。', color: 'bg-slate-700' },
        { id: 'pe', label: language === 'EN' ? 'Positional Encoding' : '位置编码', desc: language === 'EN' ? 'Adds order information.' : '添加顺序信息。', color: 'bg-slate-600' },
        { id: 'mha', label: language === 'EN' ? 'Multi-Head Attention' : '多头注意力', desc: language === 'EN' ? 'Looks at different parts of the sentence simultaneously.' : '同时关注句子的不同部分。', color: 'bg-brand-600' },
        { id: 'norm1', label: 'Add & Norm', desc: 'Residual connection + Normalization.', color: 'bg-yellow-600' },
        { id: 'ffn', label: language === 'EN' ? 'Feed Forward' : '前馈网络', desc: language === 'EN' ? 'Processes information individually per position.' : '逐位置处理信息。', color: 'bg-blue-600' },
        { id: 'norm2', label: 'Add & Norm', desc: 'Residual connection + Normalization.', color: 'bg-yellow-600' },
        { id: 'output', label: language === 'EN' ? 'Output Probabilities' : '输出概率', desc: language === 'EN' ? 'Next word prediction.' : '预测下一个词。', color: 'bg-slate-700' },
    ];

    return (
        <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Diagram Column */}
            <div className="w-full md:w-1/2 flex flex-col items-center bg-slate-900/50 p-6 rounded-xl border border-slate-700/50">
                <h3 className="text-slate-400 mb-4 text-sm uppercase tracking-widest">{language === 'EN' ? 'Encoder Block (Simplified)' : '编码器块（简化）'}</h3>
                
                {blocks.map((block, idx) => (
                    <React.Fragment key={block.id}>
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setActiveBlock(block.id)}
                            className={`
                                w-64 p-3 rounded-lg text-center cursor-pointer shadow-lg transition-all border
                                ${block.color} text-white font-semibold text-sm relative z-10
                                ${activeBlock === block.id ? 'ring-2 ring-white border-transparent' : 'border-white/10 opacity-90 hover:opacity-100'}
                            `}
                        >
                            {block.label}
                        </motion.div>
                        {idx < blocks.length - 1 && (
                            <div className="h-6 flex items-center justify-center text-slate-500">
                                {block.label.includes('Add') ? <Plus size={14} /> : <ArrowDown size={16} />}
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>

            {/* Info Column */}
            <div className="w-full md:w-1/2 h-[400px] sticky top-20">
                <AnimatePresence mode="wait">
                    {activeBlock ? (
                        <motion.div
                            key={activeBlock}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="glass p-8 rounded-xl border-l-4 border-brand-500 h-full flex flex-col justify-center"
                        >
                            <h4 className="text-2xl font-bold text-white mb-4">
                                {blocks.find(b => b.id === activeBlock)?.label}
                            </h4>
                            <p className="text-lg text-slate-300 leading-relaxed">
                                {blocks.find(b => b.id === activeBlock)?.desc}
                            </p>
                            {activeBlock === 'mha' && (
                                <div className="mt-6 p-4 bg-brand-900/30 rounded-lg text-sm text-brand-200">
                                    💡 This is where the "magic" happens. The model creates {language === 'EN' ? '8 different representations' : '8种不同的表示'} of the input.
                                </div>
                            )}
                        </motion.div>
                    ) : (
                        <div className="h-full flex items-center justify-center text-slate-500 text-center p-8 border-2 border-dashed border-slate-700 rounded-xl">
                            {language === 'EN' ? 'Click a block to understand its function.' : '点击一个模块以了解其功能。'}
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ArchitectureViz;