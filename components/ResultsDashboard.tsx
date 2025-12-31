import React from 'react';
import { CalculationResult } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface ResultsDashboardProps {
  result: CalculationResult | null;
  onReset: () => void;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1'];

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onReset }) => {
  if (!result) return null;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fadeIn">
      
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Chart Section */}
        <div className="w-full lg:w-1/3 glass-panel p-6 rounded-2xl flex flex-col items-center justify-center min-h-[400px] shadow-2xl border border-slate-700/50">
          <h3 className="text-lg font-serif text-slate-300 mb-4 border-b border-slate-700 pb-2 w-full text-center">Distribution Overview</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={result.heirs}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="sharePercentage"
                >
                  {result.heirs.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.5)" strokeWidth={1} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => `${value.toFixed(2)}%`}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {result.correction !== 'None' && (
             <div className="mt-4 px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 rounded-lg text-sm text-center">
               <span className="font-bold">Notice:</span> {result.correction} applied.
             </div>
          )}
        </div>

        {/* Breakdown Section */}
        <div className="w-full lg:w-2/3 glass-panel p-6 rounded-2xl shadow-2xl border border-slate-700/50">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h3 className="text-2xl font-serif gold-text drop-shadow-sm">Distribution Breakdown</h3>
            <button 
               onClick={() => window.print()} 
               className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm px-4 py-2 rounded-lg transition-colors no-print"
            >
               Print Official Report
            </button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-900/80 border-b border-slate-700 text-slate-400 text-sm uppercase tracking-wider">
                  <th className="py-4 px-4">Heir</th>
                  <th className="py-4 px-4">Fraction</th>
                  <th className="py-4 px-4">Percentage</th>
                  <th className="py-4 px-4 text-right">Value</th>
                  <th className="py-4 px-4">Notes</th>
                </tr>
              </thead>
              <tbody className="text-slate-200">
                {result.heirs.map((heir, idx) => (
                  <tr key={idx} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-4 font-medium">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full mr-3 shadow-sm" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                        {heir.name}
                      </div>
                    </td>
                    <td className="py-4 px-4 font-mono text-emerald-400 bg-emerald-900/10 rounded">{heir.shareFragment}</td>
                    <td className="py-4 px-4">{heir.sharePercentage.toFixed(2)}%</td>
                    <td className="py-4 px-4 text-right font-mono font-bold">${heir.cashValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                    <td className="py-4 px-4 text-xs text-slate-400 max-w-[150px] leading-tight">{heir.explanation}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-900/80 border-t border-slate-600 font-bold text-lg">
                  <td className="py-4 px-4" colSpan={3}>Total Estate</td>
                  <td className="py-4 px-4 text-right text-emerald-400">
                    ${result.heirs.reduce((a,b) => a + b.cashValue, 0).toLocaleString()}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          
          <div className="mt-8 flex justify-end no-print">
            <button 
              onClick={onReset}
              className="text-slate-400 hover:text-white underline text-sm"
            >
              Start New Calculation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};