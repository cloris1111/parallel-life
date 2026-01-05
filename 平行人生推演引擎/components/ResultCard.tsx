
import React from 'react';
import { ParallelResultData } from '../types';

interface ResultCardProps {
  data: ParallelResultData;
  onRestart: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ data, onRestart }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-top-12 duration-1000">
      <div className="glass-panel rounded-[2rem] overflow-hidden shadow-2xl border-indigo-500/30">
        <div className="bg-gradient-to-r from-indigo-900/40 to-purple-900/40 p-8 border-b border-white/10">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-[0.3em] mb-2 block">Parallel Dimension Status</span>
              <h2 className="serif-title text-4xl font-bold text-white tracking-tight">2026年·平行时空状态卡</h2>
            </div>
            <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] text-white/50 border border-white/10">Verified ID: 8871-X</div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <section>
                <label className="text-xs text-gray-500 uppercase font-bold mb-2 block">当前身份与职业</label>
                <p className="text-xl text-white font-medium">{data.identity}</p>
              </section>
              
              <section>
                <label className="text-xs text-gray-500 uppercase font-bold mb-2 block">资产估值</label>
                <p className="text-2xl text-emerald-400 font-bold">{data.assetValue}</p>
              </section>

              <section>
                <label className="text-xs text-gray-500 uppercase font-bold mb-2 block">情感状态</label>
                <p className="text-lg text-rose-300">{data.emotionStatus}</p>
              </section>
            </div>

            <div className="space-y-6">
              <section>
                <div className="flex justify-between items-end mb-2">
                  <label className="text-xs text-gray-500 uppercase font-bold">身心健康值</label>
                  <span className="text-2xl font-bold text-white">{data.healthValue}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      data.healthValue > 70 ? 'bg-emerald-500' : data.healthValue > 40 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${data.healthValue}%` }}
                  ></div>
                </div>
                <p className="mt-2 text-xs text-gray-500 italic">
                  *推演显示：该时空下的生存强度较高，健康基石受历史变迁影响。
                </p>
              </section>

              <div className="p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                <label className="text-xs text-indigo-400 font-bold mb-2 block">关键时间节点</label>
                <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">{data.detailedPath}</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5">
            <div className="relative p-6 bg-white/[0.02] rounded-2xl border border-white/5 overflow-hidden">
               <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
               <h3 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-widest">AI 评语 · 归一结论</h3>
               <p className="text-xl text-gray-200 leading-relaxed serif-title">“{data.aiComment}”</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <button 
          onClick={onRestart}
          className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all"
        >
          返回现实（重新开始）
        </button>
        <button 
          onClick={() => window.print()}
          className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all"
        >
          保存此结局档案
        </button>
      </div>

      <p className="text-center text-gray-600 text-xs px-12 leading-relaxed">
        提示：平行推演基于逻辑模拟，现实人生无法倒带。每一次抉择的“得”背后都有隐形的“失”，请珍惜当下。
      </p>
    </div>
  );
};

export default ResultCard;
