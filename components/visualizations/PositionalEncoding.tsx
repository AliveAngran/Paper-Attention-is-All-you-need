import React from 'react';

const PositionalEncoding: React.FC = () => {
  // Generate mock PE data
  const dimensions = 32;
  const positions = 20;
  
  const getData = (pos: number, i: number) => {
    const angle = pos / Math.pow(10000, (2 * Math.floor(i / 2)) / dimensions);
    return i % 2 === 0 ? Math.sin(angle) : Math.cos(angle);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900/80 p-4">
        <div className="flex mb-2 text-xs text-slate-400 justify-between px-2">
            <span>Position (Word Index) ↓</span>
            <span>Dimension Depth →</span>
        </div>
        <div className="flex flex-col gap-[1px]">
            {Array.from({ length: positions }).map((_, pos) => (
                <div key={pos} className="flex gap-[1px] h-3">
                     {Array.from({ length: dimensions }).map((_, i) => {
                         const val = getData(pos, i); // -1 to 1
                         const opacity = (val + 1) / 2; // 0 to 1
                         // Blue for positive (Sine), Purple for negative/Cosine shift visual
                         const isPos = val > 0;
                         return (
                             <div 
                                key={i}
                                className="flex-1 transition-all hover:scale-150 hover:z-10 rounded-sm"
                                style={{
                                    backgroundColor: isPos ? `rgba(124, 58, 237, ${opacity})` : `rgba(59, 130, 246, ${opacity})` 
                                }}
                                title={`Pos: ${pos}, Dim: ${i}, Val: ${val.toFixed(2)}`}
                             />
                         )
                     })}
                </div>
            ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500"></div> -1 (Cosine)
            </div>
             <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-brand-600"></div> +1 (Sine)
            </div>
        </div>
    </div>
  );
};

export default PositionalEncoding;