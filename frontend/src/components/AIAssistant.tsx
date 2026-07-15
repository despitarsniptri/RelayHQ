import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, AlertCircle, Copy, Check, MessageSquare, Loader2 } from "lucide-react";

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCampaignName?: string;
  campaignContext?: any;
}

export default function AIAssistant({
  isOpen,
  onClose,
  selectedCampaignName = "Aether GenAI Global Launch",
  campaignContext = {
    campaignName: "Aether GenAI Global Launch",
    platform: "RelayHQ Ops Portal",
    client: "Aether Tech Labs",
    budget: "$120,000 USD",
    deadline: "2026-07-15",
    healthScore: 92
  }
}: AIAssistantProps) {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<{ sender: "user" | "ai"; text: string; id: string }[]>([
    {
      sender: "ai",
      text: `Hi! I am **RelayHQ AI**, your PR Operations strategist. I am connected directly to your workspace. 

How can I speed up your output today? Here are some specialized tasks we can work on:
- **Draft Press Releases** with full brand and product facts.
- **Formulate Outreach Pitches** tailored to TechCrunch or Forbes.
- **Predict Campaign Bottlenecks** and analyze ESG budget safety.
- **Draft Workflow Scripts** to speed up client approvals.`,
      id: "wel-1"
    }
  ]);
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (customPrompt?: string) => {
    const queryText = customPrompt || prompt;
    if (!queryText.trim() || loading) return;

    if (!customPrompt) setPrompt("");

    const newMsgId = `usr-${Date.now()}`;
    setMessages((prev) => [...prev, { sender: "user", text: queryText, id: newMsgId }]);
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: queryText,
          context: campaignContext,
          tool: queryText.toLowerCase().includes("draft") ? "draft" : "risk"
        })
      });

      const data = await response.json();
      const answerId = `ai-${Date.now()}`;
      setMessages((prev) => [...prev, { sender: "ai", text: data.text || "Sorry, I received an empty response. Let's try again.", id: answerId }]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { 
          sender: "ai", 
          text: `⚠️ **Could not link with API:**\n\nI encountered an error connecting to the RelayHQ backend. Please verify your internet connection or settings.\n*Technical code: ${err.message || "Failed to fetch"}*`, 
          id: `err-${Date.now()}` 
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const templates = [
    { label: "Draft Launch Pitch", text: `Draft a personalized embargoed pitch to a senior tech reporter for: ${selectedCampaignName}` },
    { label: "Predict Deliverable Risks", text: `Analyze the deliverables, timeline, and risk parameters for: ${selectedCampaignName}` },
    { label: "Write Press Release Outline", text: `Generate a structured, AP-style press release outline for: ${selectedCampaignName}` }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-[420px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col transition-transform duration-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-white dark:from-slate-950 dark:to-slate-900">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center animate-soft-pulse">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xs text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              Assistance Desk
              <span className="text-[10px] bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 font-mono px-2 py-0.5 rounded-full font-semibold">Gemini 3.5</span>
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Context: {selectedCampaignName}</p>
          </div>
        </div>
        <button 
          onClick={onClose} 
          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/40 dark:bg-slate-950/20">
        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}>
            <div className="text-[10px] text-slate-400 mb-1 font-semibold">
              {m.sender === "user" ? "You" : "Relay AI Assistant"}
            </div>
            <div className={`p-3.5 rounded-xl text-xs max-w-[90%] leading-relaxed ${
              m.sender === "user" 
                ? "bg-indigo-600 text-white shadow-sm" 
                : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 shadow-sm"
            }`}>
              <div className="whitespace-pre-line font-medium break-words">
                {m.text}
              </div>

              {m.sender === "ai" && (
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-750 flex items-center justify-between">
                  <button
                    onClick={() => handleCopy(m.text, m.id)}
                    className="flex items-center gap-1 text-[10px] text-indigo-600 dark:text-indigo-400 hover:underline font-bold"
                  >
                    {copiedId === m.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500 animate-bounce" />
                        <span>Copied Draft</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                  <span className="text-[9px] font-mono text-slate-400">Context applied</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-xs pl-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-500" />
            <span className="font-mono text-[10px]">Formulating strategy...</span>
          </div>
        )}
      </div>

      {/* Templates / Suggestions */}
      {messages.length < 3 && !loading && (
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-850 border-t border-slate-200 dark:border-indigo-950/20">
          <p className="text-[9px] font-mono uppercase text-slate-400 mb-2 font-semibold">Prompts for {selectedCampaignName}:</p>
          <div className="space-y-1">
            {templates.map((t, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(t.text)}
                className="w-full text-left text-[11px] text-indigo-600 dark:text-indigo-300 font-medium bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-slate-750 p-2 rounded-lg border border-slate-200/80 dark:border-slate-700/80 transition-all truncate"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type structured goals or 'generate press kit'..."
            className="flex-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3.5 py-2 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/30 transition-all font-sans"
          />
          <button
            type="submit"
            disabled={!prompt.trim() || loading}
            className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-all hover:scale-105 disabled:opacity-50 disabled:scale-100 flex items-center justify-center cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
        <div className="text-[9px] text-slate-400 mt-2 text-center font-medium font-mono">
          Leverages developer-grade context. Responses are tailored to your PR layout.
        </div>
      </div>
    </div>
  );
}
