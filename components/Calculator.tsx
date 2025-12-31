import React, { useState } from 'react';
import { AppState, Gender, Relative, Asset, Sect } from '../types';
import { ASSET_TYPES } from '../constants';

interface CalculatorProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  onCalculate: () => void;
}

export const Calculator: React.FC<CalculatorProps> = ({ state, setState, onCalculate }) => {
  const [activeTab, setActiveTab] = useState<'basics' | 'heirs' | 'assets'>('basics');

  const updateRelative = (type: Relative['type'], count: number) => {
    const exists = state.relatives.find(r => r.type === type);
    let newRelatives = [...state.relatives];
    
    if (count === 0) {
      newRelatives = newRelatives.filter(r => r.type !== type);
    } else {
      if (exists) {
        newRelatives = newRelatives.map(r => r.type === type ? { ...r, count } : r);
      } else {
        newRelatives.push({ id: Date.now().toString(), type, count });
      }
    }
    setState(prev => ({ ...prev, relatives: newRelatives }));
  };

  const addAsset = () => {
    const newAsset: Asset = {
      id: Date.now().toString(),
      name: 'New Asset',
      value: 0,
      type: 'Cash'
    };
    setState(prev => ({ ...prev, assets: [...prev.assets, newAsset] }));
  };

  const updateAsset = (id: string, field: keyof Asset, value: any) => {
    setState(prev => ({
      ...prev,
      assets: prev.assets.map(a => a.id === id ? { ...a, [field]: value } : a)
    }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      
      {/* Tabs */}
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 backdrop-blur-md">
        {['basics', 'heirs', 'assets'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
              activeTab === tab 
              ? 'bg-emerald-700/90 text-white shadow-lg shadow-emerald-900/20 ring-1 ring-emerald-500/50' 
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="glass-panel p-4 md:p-8 rounded-2xl min-h-[400px] border border-slate-700/50 shadow-2xl">
        {activeTab === 'basics' && (
          <div className="space-y-8 animate-fadeIn">
            <div>
               <h3 className="text-xl md:text-2xl font-serif text-emerald-400 border-b border-slate-700 pb-2 mb-2">Deceased Information</h3>
               <p className="text-slate-500 text-sm">Configure the fundamental details of the deceased for accurate legal ruling.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Gender of Deceased</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setState(prev => ({ ...prev, deceasedGender: Gender.MALE }))}
                    className={`flex-1 py-4 rounded-xl border transition-all ${
                      state.deceasedGender === Gender.MALE 
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]' 
                      : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                    }`}
                  >
                    Male
                  </button>
                  <button
                    onClick={() => setState(prev => ({ ...prev, deceasedGender: Gender.FEMALE }))}
                    className={`flex-1 py-4 rounded-xl border transition-all ${
                      state.deceasedGender === Gender.FEMALE 
                      ? 'border-pink-500 bg-pink-500/20 text-pink-400 shadow-[0_0_15px_rgba(236,72,153,0.2)]' 
                      : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                    }`}
                  >
                    Female
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Fiqh School</label>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setState(prev => ({ ...prev, sect: Sect.SUNNI }))}
                    className={`flex-1 py-4 rounded-xl border transition-all ${
                      state.sect === Sect.SUNNI
                      ? 'border-amber-500 bg-amber-500/20 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                      : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                    }`}
                  >
                    Sunni (4 Schools)
                  </button>
                  <button
                    onClick={() => setState(prev => ({ ...prev, sect: Sect.SHIA }))}
                    className={`flex-1 py-4 rounded-xl border transition-all ${
                      state.sect === Sect.SHIA
                      ? 'border-indigo-500 bg-indigo-500/20 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
                      : 'border-slate-700 bg-slate-800/30 hover:border-slate-600'
                    }`}
                  >
                    Shia (Jafari)
                  </button>
                </div>
              </div>
            </div>
            
            <div className="pt-8 flex justify-end">
              <button 
                onClick={() => setActiveTab('heirs')}
                className="w-full md:w-auto bg-gradient-to-r from-emerald-700 to-teal-700 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-lg"
              >
                Next: Add Heirs
              </button>
            </div>
          </div>
        )}

        {activeTab === 'heirs' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-xl md:text-2xl font-serif text-emerald-400 border-b border-slate-700 pb-2 mb-2">Select Surviving Relatives</h3>
              <p className="text-slate-500 text-sm">Specify the number and status of primary heirs.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Primary Heirs */}
              <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <label className="block text-sm text-slate-400 mb-2">Spouse ({state.deceasedGender === Gender.MALE ? 'Wife' : 'Husband'})</label>
                <select 
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-3 text-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  onChange={(e) => updateRelative('Spouse', parseInt(e.target.value))}
                  value={state.relatives.find(r => r.type === 'Spouse')?.count || 0}
                >
                  <option value="0">None</option>
                  <option value="1">1</option>
                  {state.deceasedGender === Gender.MALE && <option value="2">2</option>}
                  {state.deceasedGender === Gender.MALE && <option value="3">3</option>}
                  {state.deceasedGender === Gender.MALE && <option value="4">4</option>}
                </select>
              </div>

              <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <label className="block text-sm text-slate-400 mb-2">Father</label>
                <select 
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-3 text-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  onChange={(e) => updateRelative('Father', parseInt(e.target.value))}
                  value={state.relatives.find(r => r.type === 'Father')?.count || 0}
                >
                  <option value="0">Deceased</option>
                  <option value="1">Alive</option>
                </select>
              </div>

              <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <label className="block text-sm text-slate-400 mb-2">Mother</label>
                <select 
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-3 text-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  onChange={(e) => updateRelative('Mother', parseInt(e.target.value))}
                  value={state.relatives.find(r => r.type === 'Mother')?.count || 0}
                >
                  <option value="0">Deceased</option>
                  <option value="1">Alive</option>
                </select>
              </div>

              <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <label className="block text-sm text-slate-400 mb-2">Sons</label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-3 text-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  onChange={(e) => updateRelative('Son', parseInt(e.target.value) || 0)}
                  value={state.relatives.find(r => r.type === 'Son')?.count || 0}
                />
              </div>

              <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700 hover:border-emerald-500/50 transition-colors">
                <label className="block text-sm text-slate-400 mb-2">Daughters</label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-3 text-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  onChange={(e) => updateRelative('Daughter', parseInt(e.target.value) || 0)}
                  value={state.relatives.find(r => r.type === 'Daughter')?.count || 0}
                />
              </div>
            </div>

            <div className="pt-8 flex justify-between">
              <button onClick={() => setActiveTab('basics')} className="text-slate-400 hover:text-white px-4">Back</button>
              <button 
                onClick={() => setActiveTab('assets')}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Next: Assets
              </button>
            </div>
          </div>
        )}

        {activeTab === 'assets' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h3 className="text-xl md:text-2xl font-serif text-emerald-400 border-b border-slate-700 pb-2 mb-2">Estate & Assets</h3>
              <p className="text-slate-500 text-sm">List all distributable wealth (Taraka).</p>
            </div>
            
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {state.assets.map((asset, idx) => (
                <div key={asset.id} className="flex flex-col md:flex-row gap-4 bg-slate-800/30 p-4 rounded-xl border border-slate-700 items-stretch md:items-end hover:bg-slate-800/50 transition-colors">
                   <div className="flex-1 w-full">
                     <label className="text-xs text-slate-400 mb-1 block">Description</label>
                     <input 
                       type="text"
                       value={asset.name}
                       onChange={(e) => updateAsset(asset.id, 'name', e.target.value)}
                       className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 outline-none"
                     />
                   </div>
                   <div className="w-full md:w-36">
                     <label className="text-xs text-slate-400 mb-1 block">Type</label>
                     <select 
                       value={asset.type}
                       onChange={(e) => updateAsset(asset.id, 'type', e.target.value)}
                       className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 outline-none"
                     >
                       {ASSET_TYPES.map(t => <option key={t.id} value={t.id}>{t.label.split(' / ')[0]}</option>)}
                     </select>
                   </div>
                   <div className="w-full md:w-40">
                     <label className="text-xs text-slate-400 mb-1 block">Value</label>
                     <input 
                       type="number"
                       value={asset.value}
                       onChange={(e) => updateAsset(asset.id, 'value', parseFloat(e.target.value) || 0)}
                       className="w-full bg-slate-900/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-emerald-500 outline-none"
                     />
                   </div>
                   <button 
                     onClick={() => setState(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== asset.id) }))}
                     className="text-red-400 hover:text-red-300 p-2 md:mb-1 self-end md:self-auto"
                   >
                     ×
                   </button>
                </div>
              ))}
              
              <button 
                onClick={addAsset}
                className="w-full py-4 border-2 border-dashed border-slate-700/50 text-slate-400 rounded-xl hover:border-emerald-500/50 hover:text-emerald-500 hover:bg-emerald-500/5 transition-all"
              >
                + Add Asset
              </button>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row justify-between items-center border-t border-slate-700/50 gap-4">
              <div className="text-xl font-bold font-serif">
                Total: <span className="text-emerald-400">${state.assets.reduce((sum, a) => sum + a.value, 0).toLocaleString()}</span>
              </div>
              <button 
                onClick={onCalculate}
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white px-8 py-3.5 rounded-lg font-bold shadow-lg shadow-emerald-900/50 transform hover:scale-[1.02] transition-all"
              >
                Calculate Shares
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};