import React, { useState } from 'react';
import { BookOpen, Github, ChevronDown, ExternalLink, Lightbulb, Key } from 'lucide-react';
import { Language } from './types';
import { CONTENT } from './constants';
import RNNvsTransformer from './components/visualizations/RNNvsTransformer';
import AttentionViz from './components/visualizations/AttentionViz';
import ArchitectureViz from './components/visualizations/ArchitectureViz';
import PositionalEncoding from './components/visualizations/PositionalEncoding';
import QKVViz from './components/visualizations/QKVViz';
import MultiHeadViz from './components/visualizations/MultiHeadViz';
import ComplexityViz from './components/visualizations/ComplexityViz';
import TrainingViz from './components/visualizations/TrainingViz';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [lang, setLang] = useState<Language>(Language.EN);
  const t = CONTENT[lang];

  const toggleLang = () => setLang(l => l === Language.EN ? Language.CN : Language.EN);

  // Data for results chart
  const data = [
    { name: 'ByteNet', bleu: 23.75 },
    { name: 'GNMT', bleu: 24.6 },
    { name: 'ConvS2S', bleu: 25.16 },
    { name: 'Transformer', bleu: 28.4 },
  ];

  // Helper for Key Takeaway Box
  const KeyTakeaway = ({ text }: { text?: string }) => {
      if (!text) return null;
      return (
        <div className="mt-8 p-4 bg-emerald-900/20 border border-emerald-500/30 rounded-xl flex gap-3 items-start">
            <Key className="text-emerald-400 shrink-0 mt-1" size={20} />
            <div>
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">Key Takeaway</h4>
                <p className="text-emerald-100 text-sm">{text}</p>
            </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen font-sans selection:bg-brand-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6 justify-between">
        <div className="flex items-center gap-2 font-serif font-bold text-lg md:text-xl text-brand-200">
            <BookOpen className="text-brand-500" size={24} />
            <span>arXiv:1706.03762</span>
        </div>
        <div className="flex items-center gap-6">
            <div className="hidden xl:flex gap-4 text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                <a href="#problem" className="hover:text-white transition-colors">{t.nav.problem}</a>
                <a href="#architecture" className="hover:text-white transition-colors">{t.nav.architecture}</a>
                <a href="#attention" className="hover:text-white transition-colors">{t.nav.attention}</a>
                <a href="#multihead" className="hover:text-white transition-colors">{t.nav.multiHead}</a>
                <a href="#qkv" className="hover:text-white transition-colors text-brand-400">{t.nav.qkv}</a>
                <a href="#complexity" className="hover:text-white transition-colors">{t.nav.complexity}</a>
            </div>
            <button 
                onClick={toggleLang}
                className="px-3 py-1 rounded-full bg-slate-800 border border-slate-600 text-xs font-bold text-slate-200 hover:bg-slate-700 transition-all"
            >
                {lang === Language.EN ? 'CN' : 'EN'}
            </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center pt-16 overflow-hidden bg-gradient-to-b from-slate-900 to-[#0f172a]">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 relative z-10 tracking-tight leading-tight">
            Attention<br/> Is All You Need
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed relative z-10 font-light">
            {t.hero.subtitle}
        </p>
        
        <div className="flex gap-4 relative z-10">
            <a href="#problem" className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-bold transition-all shadow-[0_0_30px_rgba(124,58,237,0.3)] hover:scale-105 hover:shadow-[0_0_50px_rgba(124,58,237,0.5)]">
                {t.hero.cta}
            </a>
            <a 
                href="https://arxiv.org/abs/1706.03762" 
                target="_blank" 
                rel="noreferrer"
                className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-bold transition-all flex items-center gap-2 hover:scale-105"
            >
                <ExternalLink size={18} /> Paper
            </a>
        </div>

        <div className="absolute bottom-10 animate-bounce text-slate-600">
            <ChevronDown size={32} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-32 space-y-48 pt-24">
        
        {/* Section 1: The Problem */}
        <section id="problem" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12">
            <div className="mb-12 max-w-3xl">
                <span className="text-orange-500 font-mono text-sm mb-2 block">01. MOTIVATION</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.problem.title}</h2>
                <h3 className="text-xl text-slate-400 font-medium mb-8">{t.sections.problem.subtitle}</h3>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.problem.description}</p>
                <ul className="list-disc list-inside space-y-2 text-slate-400 mb-8 marker:text-orange-500">
                    {t.sections.problem.details?.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
                <KeyTakeaway text={t.sections.problem.keyTakeaway} />
            </div>
            <RNNvsTransformer labels={t.interactive} />
        </section>

        {/* Section 2: Architecture */}
        <section id="architecture" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12">
            <div className="mb-12 max-w-3xl">
                <span className="text-blue-500 font-mono text-sm mb-2 block">02. THE MODEL</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.architecture.title}</h2>
                <h3 className="text-xl text-slate-400 font-medium mb-6">{t.sections.architecture.subtitle}</h3>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.architecture.description}</p>
                {t.sections.architecture.teacherNote && (
                    <div className="flex gap-3 bg-blue-900/20 border border-blue-500/20 p-4 rounded-lg mb-4">
                        <Lightbulb className="text-blue-400 shrink-0" size={24} />
                        <p className="text-sm text-blue-200">{t.sections.architecture.teacherNote}</p>
                    </div>
                )}
                <KeyTakeaway text={t.sections.architecture.keyTakeaway} />
            </div>
            <ArchitectureViz language={lang} />
        </section>

        {/* Section 3: Attention */}
        <section id="attention" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12">
            <div className="mb-12 max-w-3xl">
                <span className="text-brand-500 font-mono text-sm mb-2 block">03. CORE MECHANISM</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.attention.title}</h2>
                <h3 className="text-xl text-slate-400 font-medium mb-6">{t.sections.attention.subtitle}</h3>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.attention.description}</p>
                 <ul className="list-disc list-inside space-y-2 text-slate-400 mb-8 marker:text-brand-500">
                    {t.sections.attention.details?.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
                <KeyTakeaway text={t.sections.attention.keyTakeaway} />
            </div>
            <AttentionViz hoverInstruction={t.interactive.hoverInstruction} />
        </section>

        {/* Section 4: Multi-Head (New) */}
        <section id="multihead" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12">
             <div className="mb-12 max-w-3xl">
                <span className="text-pink-500 font-mono text-sm mb-2 block">04. MULTIPLE PERSPECTIVES</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.multiHead.title}</h2>
                <h3 className="text-xl text-slate-400 font-medium mb-6">{t.sections.multiHead.subtitle}</h3>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.multiHead.description}</p>
                 {t.sections.multiHead.teacherNote && (
                    <div className="flex gap-3 bg-pink-900/20 border border-pink-500/20 p-4 rounded-lg mb-4">
                        <Lightbulb className="text-pink-400 shrink-0" size={24} />
                        <p className="text-sm text-pink-200">{t.sections.multiHead.teacherNote}</p>
                    </div>
                )}
                <KeyTakeaway text={t.sections.multiHead.keyTakeaway} />
            </div>
            <MultiHeadViz labels={t.interactive.multiHead} />
        </section>

        {/* Section 5: QKV (Deep Dive) */}
        <section id="qkv" className="scroll-mt-32 border-l-2 border-brand-500 pl-6 md:pl-12 bg-brand-900/10 py-12 rounded-r-3xl">
            <div className="mb-12 max-w-3xl">
                <span className="text-brand-400 font-mono text-sm mb-2 block">05. DEEP DIVE</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.qkv.title}</h2>
                <h3 className="text-xl text-slate-400 font-medium mb-6">{t.sections.qkv.subtitle}</h3>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.qkv.description}</p>
                 {t.sections.qkv.teacherNote && (
                    <div className="flex gap-3 bg-brand-500/10 border border-brand-500/30 p-4 rounded-lg mb-4">
                        <Lightbulb className="text-brand-400 shrink-0" size={24} />
                        <p className="text-sm text-brand-200 font-medium">{t.sections.qkv.teacherNote}</p>
                    </div>
                )}
                <KeyTakeaway text={t.sections.qkv.keyTakeaway} />
            </div>
            <QKVViz labels={t.interactive.qkv} />
        </section>

        {/* Section 6: Positional Encoding */}
        <section id="position" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12 flex flex-col lg:flex-row gap-16 items-center">
             <div className="flex-1">
                <span className="text-teal-500 font-mono text-sm mb-2 block">06. ORDERING</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">{t.sections.position.title}</h2>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.position.description}</p>
                <ul className="list-disc list-inside space-y-2 text-slate-400 mb-8 marker:text-teal-500">
                    {t.sections.position.details?.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
                <KeyTakeaway text={t.sections.position.keyTakeaway} />
                <div className="p-4 bg-slate-900 rounded-lg font-mono text-xs md:text-sm text-slate-400 overflow-x-auto border border-slate-700 mt-4">
                    <p className="mb-2 text-teal-500">// The formula (Equation 1)</p>
                    PE(pos, 2i) = sin(pos / 10000^(2i/d_model))<br/>
                    PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))
                </div>
            </div>
            <div className="flex-1 w-full">
                <PositionalEncoding />
            </div>
        </section>

        {/* Section 7: Complexity (New) */}
        <section id="complexity" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12">
             <div className="mb-12 max-w-3xl">
                <span className="text-orange-400 font-mono text-sm mb-2 block">07. ANALYSIS</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.complexity.title}</h2>
                <h3 className="text-xl text-slate-400 font-medium mb-6">{t.sections.complexity.subtitle}</h3>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.complexity.description}</p>
                 {t.sections.complexity.teacherNote && (
                    <div className="flex gap-3 bg-orange-900/20 border border-orange-500/20 p-4 rounded-lg mb-4">
                        <Lightbulb className="text-orange-400 shrink-0" size={24} />
                        <p className="text-sm text-orange-200">{t.sections.complexity.teacherNote}</p>
                    </div>
                )}
                <KeyTakeaway text={t.sections.complexity.keyTakeaway} />
            </div>
            <ComplexityViz />
        </section>

         {/* Section 8: Training */}
        <section id="training" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12 flex flex-col-reverse lg:flex-row gap-16 items-center">
             <div className="flex-1 w-full">
                <TrainingViz title="Equation 3: Learning Rate Schedule" />
            </div>
             <div className="flex-1">
                <span className="text-purple-500 font-mono text-sm mb-2 block">08. OPTIMIZATION</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">{t.sections.training.title}</h2>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.training.description}</p>
                {t.sections.training.teacherNote && (
                    <div className="flex gap-3 bg-purple-900/20 border border-purple-500/20 p-4 rounded-lg mb-4">
                        <Lightbulb className="text-purple-400 shrink-0" size={24} />
                        <p className="text-sm text-purple-200">{t.sections.training.teacherNote}</p>
                    </div>
                )}
                <KeyTakeaway text={t.sections.training.keyTakeaway} />
            </div>
        </section>

        {/* Section 9: Results */}
        <section id="results" className="scroll-mt-32 border-l-2 border-slate-800 pl-6 md:pl-12">
             <div className="mb-12 max-w-3xl">
                <span className="text-green-500 font-mono text-sm mb-2 block">09. IMPACT</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">{t.sections.results.title}</h2>
                <p className="text-lg text-slate-300 leading-loose mb-6">{t.sections.results.description}</p>
                <ul className="list-disc list-inside space-y-2 text-slate-400 mb-8 marker:text-green-500">
                    {t.sections.results.details?.map((d, i) => <li key={i}>{d}</li>)}
                </ul>
                <KeyTakeaway text={t.sections.results.keyTakeaway} />
            </div>
            <div className="h-[400px] w-full max-w-4xl mx-auto bg-slate-900/50 p-6 rounded-xl border border-slate-700/50">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" label={{ value: 'BLEU Score', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                            cursor={{ fill: '#334155', opacity: 0.4 }}
                        />
                        <Bar dataKey="bleu" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="BLEU Score" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>

      </main>

      <footer className="border-t border-slate-800 py-12 text-center text-slate-500 bg-slate-900">
        <div className="flex justify-center items-center gap-2 mb-4">
            <span className="font-serif italic text-slate-300">Vaswani et al., 2017</span>
        </div>
        <p>Designed for clarity and intuition.</p>
        <div className="mt-8 flex justify-center">
             <a href="https://github.com/tensorflow/tensor2tensor" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-brand-400 transition-colors text-sm">
                <Github size={16} /> Original Codebase
             </a>
        </div>
      </footer>
    </div>
  );
}

export default App;