
import React, { useState } from 'react';

interface ReDecisionProps {
  onSubmit: (choice: string) => void;
}

const ReDecision: React.FC<ReDecisionProps> = ({ onSubmit }) => {
  const [choice, setChoice] = useState('');

  return (
    <div className="glass-panel p-8 rounded-3xl animate-in fade-in zoom-in duration-500 text-center">
      <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-400">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
      </div>
      
      <h2 className="serif-title text-3xl font-bold mb-4 text-white">如果回到那一年...</h2>
      <p className="text-gray-400 mb-8">请坚定地写下你想要做出的改变。</p>

      <textarea 
        autoFocus
        placeholder="例如：不再犹豫，抵押所有资产进入XX行业；或者是选择留在家乡照顾双亲..."
        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-xl text-center focus:border-indigo-500 outline-none transition-all min-h-[160px] mb-8"
        value={choice}
        onChange={(e) => setChoice(e.target.value)}
      />

      <div className="flex gap-4">
        <button 
          onClick={() => onSubmit(choice)}
          disabled={!choice.trim()}
          className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
        >
          启动平行推演引擎
        </button>
      </div>
    </div>
  );
};

export default ReDecision;
