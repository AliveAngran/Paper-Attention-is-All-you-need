import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

interface Props {
  title: string;
}

const TrainingViz: React.FC<Props> = ({ title }) => {
  const d_model = 512;
  const warmup_steps = 4000;
  
  const data = [];
  // Generate data points for the chart based on Equation 3
  for (let step = 100; step <= 20000; step += 500) {
    const arg1 = Math.pow(step, -0.5);
    const arg2 = step * Math.pow(warmup_steps, -1.5);
    const lr = Math.pow(d_model, -0.5) * Math.min(arg1, arg2);
    data.push({ step, lr });
  }

  return (
    <div className="w-full h-[300px] bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
      <h4 className="text-center text-slate-400 text-sm mb-4 font-mono">{title}</h4>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="step" 
            stroke="#64748b" 
            tick={{fontSize: 12}}
            label={{ value: 'Training Steps', position: 'insideBottom', offset: -5, fill: '#64748b', fontSize: 12 }}
          />
          <YAxis 
            stroke="#64748b" 
            tick={{fontSize: 12}}
            width={40}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
            formatter={(value: number) => [value.toExponential(2), 'Learning Rate']}
          />
          <ReferenceLine x={4000} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'Warmup End', fill: '#f59e0b', fontSize: 10, position: 'top' }} />
          <Line type="monotone" dataKey="lr" stroke="#8b5cf6" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrainingViz;