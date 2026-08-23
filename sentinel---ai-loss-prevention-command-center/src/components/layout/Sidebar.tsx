import React, { useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Fingerprint,
  Network,
  Calculator,
  Scale,
  Activity,
  FolderGit2,
  Settings,
  Bot,
  Award,
  Cpu,
  ChevronRight,
  ChevronLeft,
  PanelLeftClose,
  PanelLeftOpen,
  X
} from 'lucide-react';
import { useApp, ActivePage } from '../../context/AppContext';
import { SentinelLogo, SentinelMark } from '../common/SentinelLogo';

interface NavGroup {
  label: string;
  items: {
    id?: ActivePage;
    action?: string;
    label: string;
    icon: React.FC<{ className?: string }>;
    badge?: number | string;
  }[];
}

export const Sidebar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    stats,
    setIsAiDrawerOpen,
    startJudgeTour,
    setIsArchitectureModalOpen,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    isMobileMenuOpen,
    setIsMobileMenuOpen
  } = useApp();

  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const navGroups: NavGroup[] = [
    {
      label: 'OVERVIEW',
      items: [
        { id: 'command-center', label: 'Command Center', icon: LayoutDashboard }
      ]
    },
    {
      label: 'INVESTIGATE',
      items: [
        { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight, badge: stats.highRiskCount },
        { id: 'ring-detection', label: 'Shared-Entity Graph', icon: Network, badge: stats.clustersCount },
        { id: 'case-management', label: 'Cases', icon: FolderGit2, badge: stats.underReviewCount }
      ]
    },
    {
      label: 'ANALYZE',
      items: [
        { id: 'verification-engine', label: 'Risk Intelligence', icon: Fingerprint },
        { id: 'decision-simulator', label: 'Decision Optimizer', icon: Calculator },
        { id: 'model-performance', label: 'Model Performance', icon: Activity }
      ]
    },
    {
      label: 'RESPOND',
      items: [
        { id: 'chargeback-studio', label: 'Chargeback Studio', icon: Scale, badge: '3' }
      ]
    }
  ];

  // Mobile Drawer keyboard listener (Escape to close) and body scroll lock
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Focus close button on mobile drawer open
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  const handleNavClick = (id?: ActivePage) => {
    if (id) {
      setActivePage(id);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP PERSISTENT SIDEBAR (EXPANDED OR COLLAPSED)                     */}
      {/* ========================================================================= */}
      <aside
        id="sentinel-desktop-sidebar"
        aria-label="Main Navigation"
        className={`hidden lg:flex flex-col justify-between select-none shrink-0 h-screen sticky top-0 bg-[#070b12] border-r border-[#141f36] z-30 transition-[width] duration-250 ease-in-out ${
          isSidebarCollapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header with Brand + Collapse Toggle */}
          <div
            className={`border-b border-[#141f36] bg-[#070b12] flex items-center transition-all duration-250 ${
              isSidebarCollapsed
                ? 'p-3 flex-col gap-2 justify-center items-center'
                : 'p-4 justify-between'
            }`}
          >
            {isSidebarCollapsed ? (
              <button
                id="btn-sidebar-logo-mark"
                onClick={() => setActivePage('command-center')}
                title="Sentinel Command Center"
                className="focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded p-1 hover:opacity-90 transition"
              >
                <SentinelMark size={28} />
              </button>
            ) : (
              <SentinelLogo
                size={28}
                onClick={() => setActivePage('command-center')}
                className="hover:opacity-90 transition-opacity"
              />
            )}

            {/* Collapse/Expand Toggle Button */}
            <button
              id="btn-toggle-sidebar-collapse"
              onClick={() => setIsSidebarCollapsed((prev) => !prev)}
              aria-label={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="p-1.5 rounded-md bg-[#0d1424] hover:bg-[#131d33] text-slate-400 hover:text-slate-200 border border-[#18253f] transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {isSidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4 text-indigo-400" />
              ) : (
                <PanelLeftClose className="w-4 h-4 text-slate-400" />
              )}
            </button>
          </div>

          {/* Navigation Sections */}
          <nav
            aria-label="Application Sections"
            className={`flex-1 overflow-y-auto overflow-x-hidden space-y-4 ${
              isSidebarCollapsed ? 'px-2 py-3' : 'px-2.5 py-3'
            }`}
          >
            {navGroups.map((group) => (
              <div key={group.label} className="space-y-0.5">
                {/* Group label - smoothly hidden in collapsed state */}
                <div
                  className={`text-[10px] font-mono tracking-widest text-slate-400 font-semibold uppercase transition-all duration-200 ${
                    isSidebarCollapsed
                      ? 'opacity-0 h-0 overflow-hidden m-0 p-0'
                      : 'px-2.5 py-1 opacity-100'
                  }`}
                >
                  {group.label}
                </div>

                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id && activePage === item.id;
                  return (
                    <div key={item.label} className="relative group">
                      <button
                        id={`nav-desktop-${item.id || item.action}`}
                        onClick={() => handleNavClick(item.id)}
                        aria-label={item.label}
                        aria-current={isActive ? 'page' : undefined}
                        className={`w-full flex items-center rounded-md font-sans transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                          isSidebarCollapsed
                            ? 'justify-center h-10 px-0 my-1'
                            : 'justify-between px-2.5 py-1.5 text-[13px]'
                        } ${
                          isActive
                            ? 'bg-[#0e1628] text-indigo-200 font-medium border-l-2 border-indigo-500 rounded-l-none pl-2'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-[#0c1221]'
                        }`}
                      >
                        <div
                          className={`flex items-center ${
                            isSidebarCollapsed ? 'justify-center' : 'gap-2.5'
                          }`}
                        >
                          <Icon
                            className={`shrink-0 transition-colors ${
                              isSidebarCollapsed ? 'w-4 h-4' : 'w-3.5 h-3.5'
                            } ${
                              isActive
                                ? 'text-indigo-400'
                                : 'text-slate-400 group-hover:text-slate-300'
                            }`}
                          />
                          {!isSidebarCollapsed && (
                            <span className="truncate">{item.label}</span>
                          )}
                        </div>

                        {!isSidebarCollapsed && item.badge !== undefined && (
                          <span
                            className={`px-1.5 py-0.2 rounded text-[10px] font-mono tabular-nums shrink-0 ${
                              isActive
                                ? 'bg-indigo-500/20 text-indigo-300 font-semibold'
                                : 'bg-[#101729] text-slate-400 group-hover:text-slate-300'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>

                      {/* Tooltip on Hover / Focus for Collapsed State */}
                      {isSidebarCollapsed && (
                        <div
                          role="tooltip"
                          className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-md bg-[#0f172a] border border-[#1e293b] text-slate-100 text-xs font-sans whitespace-nowrap shadow-2xl z-50 flex items-center gap-2"
                        >
                          <span className="font-medium">{item.label}</span>
                          {item.badge !== undefined && (
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Bottom Utility Nav */}
          <div
            className={`border-t border-[#141f36] bg-[#070b12] space-y-1 transition-all duration-250 ${
              isSidebarCollapsed ? 'p-2' : 'p-2.5'
            }`}
          >
            {/* Judge Demo */}
            <div className="relative group">
              <button
                id="nav-desktop-judge-demo"
                onClick={startJudgeTour}
                aria-label="Run Judge Demo"
                className={`w-full flex items-center rounded-md text-[12px] text-amber-300/90 hover:text-amber-200 hover:bg-amber-500/10 transition focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isSidebarCollapsed
                    ? 'justify-center h-9 px-0 my-0.5'
                    : 'justify-between px-2.5 py-1.5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  {!isSidebarCollapsed && (
                    <span className="font-mono font-medium truncate">Judge Demo</span>
                  )}
                </div>
                {!isSidebarCollapsed && (
                  <ChevronRight className="w-3 h-3 text-amber-500/60 group-hover:translate-x-0.5 transition-transform" />
                )}
              </button>
              {isSidebarCollapsed && (
                <div
                  role="tooltip"
                  className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-md bg-[#0f172a] border border-amber-500/30 text-amber-300 text-xs font-mono whitespace-nowrap shadow-2xl z-50"
                >
                  Judge Demo (3 Mins)
                </div>
              )}
            </div>

            {/* How It Works */}
            <div className="relative group">
              <button
                id="nav-desktop-how-it-works"
                onClick={() => setIsArchitectureModalOpen(true)}
                aria-label="View Technical Architecture & How It Works"
                className={`w-full flex items-center rounded-md text-[12px] text-slate-400 hover:text-slate-200 hover:bg-[#0c1221] transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isSidebarCollapsed
                    ? 'justify-center h-9 px-0 my-0.5'
                    : 'justify-between px-2.5 py-1.5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-400 shrink-0" />
                  {!isSidebarCollapsed && <span className="truncate">How It Works</span>}
                </div>
              </button>
              {isSidebarCollapsed && (
                <div
                  role="tooltip"
                  className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-md bg-[#0f172a] border border-[#1e293b] text-slate-200 text-xs font-sans whitespace-nowrap shadow-2xl z-50"
                >
                  Technical Specification
                </div>
              )}
            </div>

            {/* Settings */}
            <div className="relative group">
              <button
                id="nav-desktop-settings"
                onClick={() => handleNavClick('settings')}
                aria-label="Application Settings"
                className={`w-full flex items-center rounded-md text-[12px] transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isSidebarCollapsed
                    ? 'justify-center h-9 px-0 my-0.5'
                    : 'justify-between px-2.5 py-1.5'
                } ${
                  activePage === 'settings'
                    ? 'bg-[#0e1628] text-indigo-200 font-medium border-l-2 border-indigo-500 rounded-l-none pl-2'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0c1221]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Settings className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {!isSidebarCollapsed && <span className="truncate">Settings</span>}
                </div>
              </button>
              {isSidebarCollapsed && (
                <div
                  role="tooltip"
                  className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-md bg-[#0f172a] border border-[#1e293b] text-slate-200 text-xs font-sans whitespace-nowrap shadow-2xl z-50"
                >
                  Settings & Policy
                </div>
              )}
            </div>

            {/* AI Assistant Dock Button */}
            <div className="pt-2">
              <div className="relative group">
                <button
                  id="btn-open-ai-analyst"
                  onClick={() => setIsAiDrawerOpen(true)}
                  aria-label="Open AI Risk Analyst"
                  className={`w-full flex items-center rounded-md bg-[#0c1221] border border-[#162138] hover:border-indigo-500/40 text-left transition focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isSidebarCollapsed
                      ? 'justify-center h-9 px-0'
                      : 'justify-between px-2.5 py-2'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Bot className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    {!isSidebarCollapsed && (
                      <span className="text-xs text-slate-200 font-medium font-sans truncate">
                        AI Risk Analyst
                      </span>
                    )}
                  </div>
                  {!isSidebarCollapsed && (
                    <span className="text-[9.5px] font-mono text-indigo-300 bg-indigo-950/80 px-1.5 py-0.2 rounded border border-indigo-800/40 shrink-0">
                      Gemini 3.7
                    </span>
                  )}
                </button>
                {isSidebarCollapsed && (
                  <div
                    role="tooltip"
                    className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 rounded-md bg-[#0f172a] border border-indigo-500/40 text-indigo-200 text-xs font-sans whitespace-nowrap shadow-2xl z-50"
                  >
                    AI Risk Analyst (Gemini 3.7)
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ========================================================================= */}
      {/* 2. MOBILE OVERLAY DRAWER (< 1024px)                                       */}
      {/* ========================================================================= */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <div
            id="mobile-drawer-backdrop"
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
          />

          {/* Sliding Drawer Container */}
          <div
            ref={mobileDrawerRef}
            id="sentinel-mobile-drawer"
            className="relative w-72 max-w-[85vw] bg-[#070b12] border-r border-[#141f36] h-full flex flex-col justify-between z-10 shadow-2xl animate-in slide-in-from-left duration-250"
          >
            <div className="flex flex-col h-full overflow-hidden">
              {/* Header with Brand + Close Button */}
              <div className="p-4 border-b border-[#141f36] bg-[#070b12] flex items-center justify-between">
                <SentinelLogo
                  size={26}
                  onClick={() => handleNavClick('command-center')}
                  className="hover:opacity-90 transition-opacity"
                />
                <button
                  ref={closeButtonRef}
                  id="btn-close-mobile-drawer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-1.5 rounded-md bg-[#0d1424] hover:bg-[#141e35] text-slate-400 hover:text-slate-100 border border-[#18253f] transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Sections */}
              <nav
                aria-label="Mobile Application Sections"
                className="flex-1 overflow-y-auto px-3 py-4 space-y-4"
              >
                {navGroups.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <div className="px-2.5 py-1 text-[10px] font-mono tracking-widest text-slate-400 font-semibold uppercase">
                      {group.label}
                    </div>

                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const isActive = item.id && activePage === item.id;
                      return (
                        <button
                          key={item.label}
                          id={`nav-mobile-${item.id || item.action}`}
                          onClick={() => handleNavClick(item.id)}
                          aria-label={item.label}
                          aria-current={isActive ? 'page' : undefined}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-[13px] font-sans transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                            isActive
                              ? 'bg-[#0e1628] text-indigo-200 font-medium border-l-2 border-indigo-500 rounded-l-none pl-2.5'
                              : 'text-slate-300 hover:text-white hover:bg-[#0c1221]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon
                              className={`w-4 h-4 transition-colors ${
                                isActive ? 'text-indigo-400' : 'text-slate-400'
                              }`}
                            />
                            <span>{item.label}</span>
                          </div>

                          {item.badge !== undefined && (
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-mono tabular-nums ${
                                isActive
                                  ? 'bg-indigo-500/20 text-indigo-300 font-semibold'
                                  : 'bg-[#101729] text-slate-400'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </nav>

              {/* Mobile Drawer Bottom Utilities */}
              <div className="p-3 border-t border-[#141f36] bg-[#070b12] space-y-2">
                <button
                  id="nav-mobile-judge-demo"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    startJudgeTour();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] text-amber-300 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 transition"
                >
                  <div className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span className="font-mono font-medium">Judge Demo (3 Mins)</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
                </button>

                <button
                  id="nav-mobile-how-it-works"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsArchitectureModalOpen(true);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] text-slate-300 hover:text-white hover:bg-[#0c1221] transition"
                >
                  <div className="flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-slate-400" />
                    <span>How It Works (Specs)</span>
                  </div>
                </button>

                <button
                  id="nav-mobile-settings"
                  onClick={() => handleNavClick('settings')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-[13px] transition ${
                    activePage === 'settings'
                      ? 'bg-[#0e1628] text-indigo-200 font-medium border-l-2 border-indigo-500 rounded-l-none pl-2.5'
                      : 'text-slate-300 hover:text-white hover:bg-[#0c1221]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>Settings & Policy</span>
                  </div>
                </button>

                <div className="pt-1">
                  <button
                    id="btn-mobile-open-ai-analyst"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsAiDrawerOpen(true);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-md bg-[#0c1221] border border-[#162138] text-left transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <Bot className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs text-slate-200 font-medium font-sans">
                        AI Risk Analyst
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-indigo-300 bg-indigo-950/80 px-1.5 py-0.5 rounded border border-indigo-800/40">
                      Gemini 3.7
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
