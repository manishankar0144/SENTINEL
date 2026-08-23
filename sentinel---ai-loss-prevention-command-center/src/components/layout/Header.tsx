import React from 'react';
import {
  Award,
  Cpu,
  SlidersHorizontal,
  Play,
  Bot,
  Sparkles,
  Database,
  Menu
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SentinelMark } from '../common/SentinelLogo';

export const Header: React.FC = () => {
  const {
    activePage,
    setActivePage,
    isAiDrawerOpen,
    setIsAiDrawerOpen,
    liveFeedPaused,
    setLiveFeedPaused,
    startJudgeTour,
    isJudgeMode,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  } = useApp();

  const getPageBreadcrumb = () => {
    switch (activePage) {
      case 'command-center':
        return { category: 'OVERVIEW', title: 'Command Center' };
      case 'transactions':
        return { category: 'INVESTIGATE', title: 'Transactions' };
      case 'ring-detection':
        return { category: 'INVESTIGATE', title: 'Shared-Entity Graph' };
      case 'case-management':
        return { category: 'INVESTIGATE', title: 'Cases & Audit Trail' };
      case 'verification-engine':
        return { category: 'ANALYZE', title: 'Risk Intelligence' };
      case 'decision-simulator':
        return { category: 'ANALYZE', title: 'Decision Optimizer' };
      case 'model-performance':
        return { category: 'ANALYZE', title: 'Model Performance' };
      case 'chargeback-studio':
        return { category: 'RESPOND', title: 'Chargeback Studio' };
      case 'settings':
        return { category: 'SYSTEM', title: 'Settings & Policy' };
      default:
        return { category: 'OVERVIEW', title: 'Command Center' };
    }
  };

  const breadcrumb = getPageBreadcrumb();

  return (
    <header
      id="sentinel-header"
      className="h-14 bg-[#070b12]/95 backdrop-blur border-b border-[#141f36] px-3 sm:px-5 flex items-center justify-between sticky top-0 z-20 select-none shrink-0"
    >
      {/* Left: Mobile Menu Trigger + Breadcrumb */}
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        {/* Mobile Hamburger Button */}
        <button
          id="btn-open-mobile-menu"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="sentinel-mobile-drawer"
          className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md bg-[#0c1221] border border-[#162138] text-slate-300 hover:text-white hover:bg-[#10182b] focus:outline-none focus:ring-2 focus:ring-indigo-500 shrink-0"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Compact Logo Mark on Mobile */}
        <div className="lg:hidden flex items-center shrink-0">
          <SentinelMark size={22} />
        </div>

        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-mono min-w-0">
          <span className="hidden sm:inline text-slate-400 font-medium uppercase tracking-wider text-[11px] shrink-0">
            {breadcrumb.category}
          </span>
          <span className="hidden sm:inline text-slate-500 shrink-0">/</span>
          <span className="text-slate-100 font-semibold truncate text-[12px] sm:text-xs">
            {breadcrumb.title}
          </span>
        </div>
      </div>

      {/* Right: Operational Intelligence Strip */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* Dataset Status Badge (Hidden on mobile & tablet) */}
        <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0c1221] border border-[#162138] text-[11px] font-mono text-slate-300">
          <Database className="w-3 h-3 text-indigo-400 shrink-0" />
          <span className="font-semibold text-slate-200">DATASET:</span>
          <span className="truncate">Synthetic (Seed 1337)</span>
        </div>

        {/* Held-Out Evaluation Status (Hidden on mobile & tablet) */}
        <button
          onClick={() => setActivePage('model-performance')}
          className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0c1221] border border-[#162138] hover:border-indigo-500/40 text-[11px] font-mono transition"
          title="Click to view held-out test evaluation"
        >
          <span className="text-slate-400">EVALUATION:</span>
          <span className="text-indigo-300 font-semibold">Held-Out N=360</span>
        </button>

        {/* AI System Ready Indicator (Desktop only) */}
        <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0c1221] border border-[#162138] text-[11px] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-200 font-medium">READY</span>
        </div>

        {/* Live Feed Toggle */}
        <button
          id="btn-toggle-live-feed"
          onClick={() => setLiveFeedPaused(!liveFeedPaused)}
          aria-label={liveFeedPaused ? 'Resume live feed' : 'Pause live feed'}
          className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded text-[11px] font-mono border transition min-h-[34px] ${
            liveFeedPaused
              ? 'bg-amber-950/30 border-amber-600/40 text-amber-300'
              : 'bg-[#0c1221] border-[#162138] text-emerald-400 hover:border-emerald-500/30'
          }`}
          title={liveFeedPaused ? 'Click to resume live stream' : 'Click to pause live stream'}
        >
          {liveFeedPaused ? (
            <>
              <Play className="w-3 h-3 text-amber-400 fill-current shrink-0" />
              <span className="hidden xs:inline sm:inline">PAUSED</span>
            </>
          ) : (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="hidden xs:inline sm:inline">LIVE</span>
            </>
          )}
        </button>

        {/* Judge Tour Trigger Button */}
        <button
          id="btn-judge-tour"
          onClick={startJudgeTour}
          aria-label="Start Judge Demo Tour"
          className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded text-xs font-mono font-medium transition min-h-[34px] ${
            isJudgeMode
              ? 'bg-amber-400 text-slate-950 font-bold'
              : 'bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 border border-amber-500/40'
          }`}
        >
          <Award className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">{isJudgeMode ? 'TOUR ACTIVE' : 'JUDGE DEMO'}</span>
          <span className="sm:hidden text-[11px] font-bold">DEMO</span>
        </button>

        {/* AI Assistant Quick Trigger */}
        <button
          id="btn-header-ai-analyst"
          onClick={() => setIsAiDrawerOpen(true)}
          aria-label="Open AI Risk Analyst"
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium font-sans transition min-h-[34px]"
        >
          <Bot className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden sm:inline">AI Analyst</span>
          <span className="sm:hidden text-[11px]">AI</span>
        </button>
      </div>
    </header>
  );
};
