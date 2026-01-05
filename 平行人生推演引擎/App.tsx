
import React, { useState, useEffect } from 'react';
import { SimulationStep, UserProfile, OriginalReviewData, ParallelResultData } from './types';
import { analyzeOriginalTimeline, simulateParallelPath } from './services/geminiService';

// Component Imports
import Intro from './components/Intro';
import InputForm from './components/InputForm';
import OriginalReview from './components/OriginalReview';
import ResultCard from './components/ResultCard';

const STORAGE_KEY = 'parallel_life_engine_profile';

const App: React.FC = () => {
  const [step, setStep] = useState<SimulationStep>(SimulationStep.INTRO);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [originalReview, setOriginalReview] = useState<OriginalReviewData | null>(null);
  const [parallelResult, setParallelResult] = useState<ParallelResultData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load saved profile on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUserProfile(parsed);
      } catch (e) {
        console.error("Failed to load saved profile", e);
      }
    }
  }, []);

  const handleStart = () => setStep(SimulationStep.INPUT_ARCHIVE);

  const handleProfileSubmit = async (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeOriginalTimeline(profile);
      setOriginalReview(data);
      setStep(SimulationStep.TIMELINE_REVIEW);
    } catch (err) {
      setError("因后果错乱，引擎启动失败。请刷新重试。");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSimulateParallel = async () => {
    if (!userProfile || !originalReview) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await simulateParallelPath(userProfile, originalReview);
      setParallelResult(result);
      setStep(SimulationStep.PARALLEL_RESULT);
    } catch (err) {
      setError("平行时空发生塌陷，推演中断。");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep(SimulationStep.INTRO);
    setOriginalReview(null);
    setParallelResult(null);
  };

  return (
    <div className="min-h-screen mystic-gradient flex flex-col items-center justify-center p-4 md:p-8">
      <div className="max-w-4xl w-full">
        {isLoading && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-indigo-300 font-medium tracking-widest animate-pulse text-center px-4">
              {step === SimulationStep.INPUT_ARCHIVE 
                ? '正在观测星盘与历史波纹...' 
                : '正在逆转因果，演算蝴蝶效应与人生代价...'}
            </p>
          </div>
        )}

        {error && (
          <div className="mb-6 p-4 glass-panel border-red-500/50 text-red-200 rounded-xl text-center">
            {error}
            <button onClick={() => setError(null)} className="ml-4 underline">忽略</button>
          </div>
        )}

        <main className="transition-all duration-500">
          {step === SimulationStep.INTRO && <Intro onStart={handleStart} />}
          {step === SimulationStep.INPUT_ARCHIVE && (
            <InputForm onSubmit={handleProfileSubmit} initialData={userProfile} />
          )}
          {step === SimulationStep.TIMELINE_REVIEW && originalReview && (
            <OriginalReview 
              data={originalReview} 
              onNext={handleSimulateParallel} 
            />
          )}
          {step === SimulationStep.PARALLEL_RESULT && parallelResult && (
            <ResultCard data={parallelResult} onRestart={handleReset} />
          )}
        </main>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>© 2024 Parallel Life Simulation Engine</p>
          <p className="mt-1">基于逻辑与历史推演，现实生活请脚踏实地</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
