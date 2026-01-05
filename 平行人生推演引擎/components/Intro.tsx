
import React from 'react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="text-center space-y-8 animate-in fade-in duration-1000">
      <div className="space-y-4">
        <h1 className="serif-title text-5xl md:text-7xl font-bold tracking-tighter text-white">
          平行人生<span className="text-indigo-500">推演引擎</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          命运是由“定数”的八字与“变数”的时代交织而成的迷宫。<br/>
          如果回到那个转折点，你的人生会走向何方？
        </p>
      </div>
      
      <div className="relative inline-block group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        <button 
          onClick={onStart}
          className="relative px-12 py-4 bg-black rounded-full text-white font-semibold text-lg border border-white/10 hover:border-white/30 transition-all"
        >
          重启·人生档案录入
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
        {[
          { title: "八字命理", desc: "解析内在逻辑与抗压根基" },
          { title: "宏观历史", desc: "回溯真实经济与政策风口" },
          { title: "蝴蝶效应", desc: "推演每一个抉择的因果代价" }
        ].map((item, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl">
            <h3 className="text-indigo-400 font-bold mb-2">{item.title}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Intro;
