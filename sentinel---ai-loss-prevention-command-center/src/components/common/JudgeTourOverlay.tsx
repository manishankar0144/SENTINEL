import React from 'react';
import {
  Award,
  ChevronRight,
  ChevronLeft,
  X,
  TrendingUp,
  Cpu,
  ArrowRight,
  RotateCcw
} from 'lucide-react';
import { useApp, JUDGE_TOUR_STEPS } from '../../context/AppContext';

export const JudgeTourOverlay: React.FC = () => {
  const {
    isJudgeMode,
    judgeStep,
    nextJudgeStep,
    prevJudgeStep,
    exitJudgeTour,
    setActivePage,
    setIsArchitectureModalOpen
  } = useApp();

  if (!isJudgeMode) return null;

  const currentStepData = JUDGE_TOUR_STEPS[judgeStep - 1] || JUDGE_TOUR_STEPS[0];
  const isLastStep = judgeStep === JUDGE_TOUR_STEPS.length;

  return (
    <div className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 z-40 max-w-lg sm:w-[480px] animate-in fade-in slide-in-from-bottom-3 duration-200">
      <div className="bg-[#0a0f1d] border border-[#202f4f] rounded-xl p-3.5 sm:p-4 shadow-2xl shadow-black/80 backdrop-blur-md">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-[#141d30]">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-semibold tracking-wider text-amber-400">
              JUDGE DEMONSTRATION
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-[10px] font-mono text-slate-400">3 MINUTES</span>
            <span className="text-slate-400">•</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono font-bold bg-[#141e35] text-indigo-300 border border-[#24365c]">
              STEP {judgeStep} OF {JUDGE_TOUR_STEPS.length}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsArchitectureModalOpen(true)}
              className="px-2 py-0.5 rounded bg-[#101729] hover:bg-[#18233e] text-slate-300 hover:text-white text-[11px] font-mono flex items-center gap-1 transition"
            >
              <Cpu className="w-3 h-3 text-indigo-400" />
              <span>Docs</span>
            </button>
            <button
              onClick={exitJudgeTour}
              className="p-1 rounded hover:bg-[#18233e] text-slate-400 hover:text-slate-200 transition"
              title="Exit Judge Tour"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#141d30] h-1 my-2.5 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-400 via-indigo-400 to-emerald-400 h-full transition-all duration-300"
            style={{ width: `${(judgeStep / JUDGE_TOUR_STEPS.length) * 100}%` }}
          />
        </div>

        {/* Step Body */}
        <div className="space-y-2 py-1">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {currentStepData.badge}
            </span>
            <h3 className="text-sm font-semibold text-white tracking-tight">
              {currentStepData.headline}
            </h3>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed font-sans">
            {currentStepData.description}
          </p>

          {/* Key Metric strip */}
          <div className="p-2 rounded bg-[#0d1424] border border-[#182338] flex items-center justify-between text-xs font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block">{currentStepData.keyMetricLabel}</span>
              <span className="text-sm font-bold text-white tabular-nums">{currentStepData.keyMetric}</span>
            </div>
            <div className="text-right max-w-[200px]">
              <span className="text-[10px] text-indigo-400 block">Takeaway</span>
              <span className="text-[11px] text-slate-300 truncate block font-sans">{currentStepData.takeaway}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2.5 mt-2 border-t border-[#141d30] flex items-center justify-between">
          <button
            onClick={exitJudgeTour}
            className="text-[11px] font-mono text-slate-400 hover:text-slate-200 transition"
          >
            Exit Tour
          </button>

          <div className="flex items-center gap-2">
            {judgeStep > 1 && (
              <button
                onClick={prevJudgeStep}
                className="px-2.5 py-1 rounded bg-[#101729] hover:bg-[#18233e] border border-[#1c2944] text-xs text-slate-300 font-mono flex items-center gap-1 transition"
              >
                <ChevronLeft className="w-3 h-3" />
                <span>Back</span>
              </button>
            )}

            {isLastStep ? (
              <button
                onClick={() => {
                  exitJudgeTour();
                  setActivePage('command-center');
                }}
                className="px-3 py-1 rounded bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-mono font-bold flex items-center gap-1.5 transition shadow-sm"
              >
                <span>RETURN TO COMMAND CENTER</span>
                <RotateCcw className="w-3 h-3" />
              </button>
            ) : (
              <button
                onClick={nextJudgeStep}
                className="px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold flex items-center gap-1.5 transition"
              >
                <span>Continue</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
