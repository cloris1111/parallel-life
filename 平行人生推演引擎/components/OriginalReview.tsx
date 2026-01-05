
import React from 'react';
import { OriginalReviewData } from '../types';

interface OriginalReviewProps {
  data: OriginalReviewData;
  onNext: () => void;
}

const OriginalReview: React.FC<OriginalReviewProps> = ({ data, onNext }) => {
  return (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-700">
      <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5 font-bold text-6xl">DESTINY</div>
        
        <h2 className="serif-title text-3xl font-bold mb-6 flex items-center">
          <span className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-sm mr-3 text-white">2</span>
          原世界线·命理解析
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
            <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">四柱排盘</span>
            <p className="text-lg text-indigo-300 font-mono leading-tight">{data.baziAnalysis.pillars || '推算中...'}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">核心性格</span>
            <p className="text-sm text-gray-200">{data.baziAnalysis.personality}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/5">
            <span className="text-xs text-gray-500 uppercase tracking-widest block mb-1">当岁流年</span>
            <p className="text-sm text-gray-200">{data.baziAnalysis.luckStatus}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-5 bg-indigo-500/5 border-l-4 border-indigo-500 rounded-r-xl">
            <h3 className="font-bold text-indigo-400 mb-2">宏观时空背景</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{data.macroHistory}</p>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
            <h3 className="font-bold text-white mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
              复盘：因果之镜
            </h3>
            <p className="text-gray-300 leading-relaxed italic">
              “{data.reviewText}”
            </p>
          </div>
        </div>
      </div>

      <button 
        onClick={onNext}
        className="group relative w-full py-6 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all shadow-2xl overflow-hidden"
      >
        <div className="absolute inset-0 bg-indigo-500/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
        <span className="relative flex items-center justify-center text-xl">
          <svg className="w-6 h-6 mr-2 animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
          拨动因果，推演平行结局
        </span>
      </button>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default OriginalReview;
