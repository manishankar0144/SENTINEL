import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Bot,
  Send,
  Sparkles,
  RefreshCw,
  HelpCircle,
  ShieldAlert,
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AIAssistantDrawer: React.FC = () => {
  const { isAiDrawerOpen, setIsAiDrawerOpen, selectedTransaction, stats, modelThreshold } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: `Hello! I am **SENTINEL AI Risk Analyst**. I continuously monitor your transaction stream, detect collusive fraud rings, and optimize your policies to minimize total merchant loss.

How can I assist your investigation today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isAiDrawerOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, isAiDrawerOpen]);

  // Escape key to close drawer
  useEffect(() => {
    if (!isAiDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsAiDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAiDrawerOpen, setIsAiDrawerOpen]);

  const quickPrompts = [
    `Why was transaction ${selectedTransaction?.id || 'TXN-9283'} flagged?`,
    'Show me the highest-risk cluster and attack vector',
    `What happens to false-positive costs if we lower the threshold to 0.65?`,
    "Summarize today's major merchant risk highlights"
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText || inputValue).trim();
    if (!textToSend || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputValue('');
    setIsLoading(true);

    const contextSummary = `Currently inspecting ${selectedTransaction?.id || 'TXN-9283'} (Amount ₹${selectedTransaction?.amount || 48500}, Risk ${selectedTransaction?.riskScore || 87}/100, Customer: ${selectedTransaction?.customerName || 'Aarav Malhotra'}). Current Model Threshold: ${modelThreshold}. Prevented Loss: ₹${(stats.potentialLossPrevented / 100000).toFixed(1)}L.`;

    try {
      const res = await fetch('/api/gemini/assistant-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          contextSummary
        })
      });

      const data = await res.json();
      const aiReply: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'Analysis completed with available risk telemetry.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      const fallbackReply: Message = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: `Sentinel Risk Engine Response:
Transaction ${selectedTransaction?.id || 'TXN-9283'} has elevated risk (${selectedTransaction?.riskScore || 87}/100) due to 4.3x amount surge and device collision across 3 accounts. Recommendation: Enforce Step-Up Verification to avoid false positive insult while securing ₹${selectedTransaction?.amount || 48500} in exposure.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAiDrawerOpen) return null;

  return (
    <>
      {/* Backdrop for Mobile / Tablet */}
      <div
        id="ai-drawer-backdrop"
        onClick={() => setIsAiDrawerOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden transition-opacity duration-200"
      />

      {/* Drawer Container */}
      <aside
        id="ai-assistant-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="AI Risk Analyst Drawer"
        className="fixed inset-y-0 right-0 w-full sm:w-[420px] max-w-full bg-[#090e1a] border-l border-[#141f36] shadow-2xl z-50 flex flex-col justify-between animate-in slide-in-from-right duration-250"
      >
        {/* Drawer Header */}
        <div className="p-3.5 border-b border-[#141f36] bg-[#0c1221] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-xs font-semibold text-white font-sans">AI Risk Analyst</h2>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  Gemini 3.7
                </span>
              </div>
              <p className="text-[10px] text-slate-400">Contextual Loss Prevention Intelligence</p>
            </div>
          </div>
          <button
            onClick={() => setIsAiDrawerOpen(false)}
            aria-label="Close AI Assistant Drawer"
            className="w-8 h-8 flex items-center justify-center rounded-md text-slate-400 hover:text-white hover:bg-[#141f36] transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 p-3.5 overflow-y-auto space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className="flex items-center gap-1.5 mb-1 px-1 text-[9px] font-mono text-slate-400">
                <span>{msg.sender === 'user' ? 'Risk Lead' : 'SENTINEL AI'}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>
              <div
                className={`p-3 rounded-lg text-xs leading-relaxed max-w-[90%] whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-indigo-600 text-white rounded-br-none shadow-sm'
                    : 'bg-[#0c1221] border border-[#162138] text-slate-200 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-indigo-400 font-mono py-1.5">
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span className="text-[11px]">SENTINEL analyzing loss model & telemetry...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="p-2.5 bg-[#0c1221] border-t border-[#141f36] space-y-1.5">
          <div className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">
            Suggested Inquiries
          </div>
          <div className="flex flex-wrap gap-1">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="text-[10px] px-2 py-1 rounded bg-[#090e1a] hover:bg-[#101729] border border-[#18253f] text-slate-300 hover:text-white transition text-left truncate max-w-full font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-2.5 bg-[#090e1a] border-t border-[#141f36]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about risk scores, clusters, or policies..."
              className="flex-1 bg-[#0d1424] border border-[#18253f] focus:border-indigo-500 rounded-md px-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none font-sans"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              aria-label="Send message"
              className="w-8 h-8 flex items-center justify-center rounded-md bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </aside>
    </>
  );
};
