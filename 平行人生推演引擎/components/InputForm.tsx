
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { getBazi } from '../services/baziUtils';

interface InputFormProps {
  onSubmit: (profile: UserProfile) => void;
  initialData?: UserProfile | null;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, initialData }) => {
  const [form, setForm] = useState<UserProfile>(initialData || {
    birthDate: '',
    birthTime: '12:00',
    isLunar: false,
    birthPlace: '',
    regretYear: '2015',
    regretPlace: '',
    regretDescription: '',
    gender: 'male'
  });

  const [currentBazi, setCurrentBazi] = useState<string>('');

  useEffect(() => {
    if (form.birthDate) {
      const bazi = getBazi(form.birthDate, form.birthTime, form.isLunar);
      setCurrentBazi(bazi);
    } else {
      setCurrentBazi('');
    }
  }, [form.birthDate, form.birthTime, form.isLunar]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.birthDate || !form.regretDescription || !form.regretPlace) return;
    onSubmit({ ...form, baziString: currentBazi });
  };

  return (
    <div className="glass-panel p-8 rounded-3xl animate-in slide-in-from-bottom-8 duration-700">
      <h2 className="serif-title text-3xl font-bold mb-8 flex items-center">
        <span className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-sm mr-3">1</span>
        因果档案·录入
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm text-gray-400">性别</label>
            <div className="flex gap-4">
              {['male', 'female'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setForm({...form, gender: g as any})}
                  className={`flex-1 py-3 rounded-xl border transition-all ${
                    form.gender === g 
                      ? 'border-indigo-500 bg-indigo-500/10 text-white' 
                      : 'border-white/10 bg-white/5 text-gray-500'
                  }`}
                >
                  {g === 'male' ? '男乾造' : '女坤造'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">出生地 (城市)</label>
            <input 
              type="text" 
              required
              placeholder="例如：北京、成都"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
              value={form.birthPlace}
              onChange={(e) => setForm({...form, birthPlace: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">出生日期 ({form.isLunar ? '农历' : '公历'})</label>
            <div className="flex gap-2">
              <input 
                type="date" 
                required
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                value={form.birthDate}
                onChange={(e) => setForm({...form, birthDate: e.target.value})}
              />
              <button 
                type="button"
                onClick={() => setForm({...form, isLunar: !form.isLunar})}
                className="px-4 bg-white/5 border border-white/10 rounded-xl text-xs hover:bg-white/10 transition-colors"
              >
                切换{form.isLunar ? '公历' : '农历'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-400">出生时辰</label>
            <input 
              type="time" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
              value={form.birthTime}
              onChange={(e) => setForm({...form, birthTime: e.target.value})}
            />
          </div>
        </div>

        {currentBazi && (
          <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold">🔮 精准八字排盘</span>
              <span className="text-[10px] text-gray-500">已通过历法校对</span>
            </div>
            <p className="text-xl text-white font-mono tracking-wider">{currentBazi}</p>
          </div>
        )}

        <div className="pt-6 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-1 space-y-2">
              <label className="text-sm text-gray-400">遗憾年份</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none"
                value={form.regretYear}
                onChange={(e) => setForm({...form, regretYear: e.target.value})}
              >
                {Array.from({length: 26}, (_, i) => 2000 + i).map(year => (
                  <option key={year} value={year} className="bg-slate-900">{year}年</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-1 space-y-2">
              <label className="text-sm text-gray-400">当时所在地</label>
              <input 
                type="text" 
                required
                placeholder="居住城市"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all"
                value={form.regretPlace}
                onChange={(e) => setForm({...form, regretPlace: e.target.value})}
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm text-gray-400">人生遗憾描述 (真实事件)</label>
              <textarea 
                required
                placeholder="例如：2019年我错过了在深圳上车的最后机会..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-indigo-500 outline-none transition-all min-h-[50px]"
                value={form.regretDescription}
                onChange={(e) => setForm({...form, regretDescription: e.target.value})}
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
        >
          观测原始时间线
        </button>
      </form>
    </div>
  );
};

export default InputForm;
