import React, { useState } from "react";
import { ChatMessage } from "../types";
import { 
  Hash, 
  Send, 
  Smile, 
  Sparkles, 
  Users2, 
  CheckCheck, 
  BellRing,
  MoreVertical,
  VolumeX,
  Pin,
  Lock
} from "lucide-react";

interface CollaborationViewProps {
  chatMessages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
}

export default function CollaborationView({
  chatMessages,
  onSendMessage,
  onAddReaction
}: CollaborationViewProps) {
  const [activeChannel, setActiveChannel] = useState("#campaign-aether");
  const [inputText, setInputText] = useState("");

  const channels = ["#campaign-aether", "#general-ops", "#client-approvals-sync", "#wire-alerts"];
  const directMessages = ["Jennifer Vance (Aether CEO)", "Sarah Jenkins (Media Strategy)", "Marcus Chen (Outreach)"];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  return (
    <div className="h-[620px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row shadow-sm">
      
      {/* Collaboration/Slack Left channel side column (1 Column) */}
      <div className="w-64 bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-850 p-4 shrink-0 flex flex-col justify-between hidden md:flex">
        <div className="space-y-6">
          {/* Header info */}
          <div className="flex justify-between items-center pb-2 border-b">
            <h4 className="text-xs font-bold font-display text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Users2 className="w-4 h-4 text-indigo-500" />
              RelayHQ Team Hub
            </h4>
            <span className="text-[9px] bg-indigo-50 font-mono text-indigo-600 px-1.5 rounded font-bold uppercase">Slack Sync</span>
          </div>

          {/* List of Channels */}
          <div className="space-y-1.5">
            <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-slate-400">workspace channels</span>
            <div className="space-y-0.5">
              {channels.map((chan) => (
                <button
                  key={chan}
                  onClick={() => setActiveChannel(chan)}
                  className={`w-full text-left py-1.5 px-3 rounded-lg text-xs font-bold flex items-center justify-between group transition-colors ${
                    activeChannel === chan 
                      ? "bg-indigo-600 text-white" 
                      : "text-slate-650 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/50"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Hash className={`w-3.5 h-3.5 ${activeChannel === chan ? "text-white" : "text-slate-450"}`} />
                    {chan}
                  </span>
                  <span className={`text-[9px] px-1 bg-slate-200/60 text-slate-500 rounded group-hover:block font-bold font-mono uppercase ${activeChannel === chan ? "hidden" : "hidden md:inline"}`}>
                    sync
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Direct message partners */}
          <div className="space-y-1.5">
            <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-slate-400">Direct Messages</span>
            <div className="space-y-0.5">
              {directMessages.map((dm) => (
                <button
                  key={dm}
                  onClick={() => alert(`Direct private alignment initialized with ${dm}`)}
                  className="w-full text-left py-1.5 px-3 rounded-lg text-xs text-slate-600 hover:text-slate-800 hover:bg-slate-200/40 font-medium truncate flex items-center gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                  {dm}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sync notifications banner inside Slack */}
        <div className="p-3 bg-white dark:bg-slate-905 border border-slate-150 rounded-xl space-y-1">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-800 dark:text-slate-200">
            <BellRing className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
            Active Channel Alerts
          </div>
          <p className="text-[10px] text-slate-400 leading-normal">Clients inside direct channels are marked with Crown badges.</p>
        </div>
      </div>

      {/* Main Channel timeline chat workspace (3 Columns) */}
      <div className="flex-1 flex flex-col justify-between h-full bg-slate-50/20 dark:bg-slate-900">
        
        {/* Channel Active title banner */}
        <div className="h-12 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-905 px-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5">
            <Hash className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{activeChannel}</span>
          </div>

          {/* Action dots */}
          <div className="flex items-center gap-2">
            <button className="p-1 rounded hover:bg-slate-150 text-slate-450" title="Silence notifications">
              <VolumeX className="w-4 h-4" />
            </button>
            <button className="p-1 rounded hover:bg-slate-150 text-slate-450" title="Pinned items">
              <Pin className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scroll comments timeline */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="flex items-start gap-3.5 group">
              <img src={msg.sender.avatar} alt="" className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-150 shrink-0" />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-baseline gap-2 text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                    {msg.sender.name}
                    {msg.sender.isClient && (
                      <span className="text-[9px] bg-amber-100/50 text-amber-700 px-1 rounded-sm border border-amber-300 font-bold uppercase font-mono">
                        Client
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] text-slate-405 font-mono">{msg.timestamp}</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed break-words">{msg.text}</p>

                {/* Simulated dynamic Reactions pill row */}
                <div className="flex gap-1 pt-1.5">
                  {msg.reactions.map((react, rIdx) => (
                    <button
                      key={rIdx}
                      onClick={() => onAddReaction(msg.id, react.emoji)}
                      className="px-2 py-0.5 rounded-full border border-indigo-100 dark:border-indigo-950 bg-indigo-50/50 dark:bg-indigo-950/20 text-xs flex items-center gap-1 font-mono transition-transform hover:scale-110"
                      title={`Reacted: ${react.users.join(", ")}`}
                    >
                      <span>{react.emoji}</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400 text-[10px]">{react.count}</span>
                    </button>
                  ))}
                  
                  {/* Reaction insertion help buttons */}
                  <button
                    onClick={() => onAddReaction(msg.id, "👍")}
                    className="p-1 px-1.5 border hover:bg-indigo-50 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity rounded-full font-sans"
                    title="Quick 👍 reaction"
                  >
                    👍
                  </button>
                  <button
                    onClick={() => onAddReaction(msg.id, "🚀")}
                    className="p-1 px-1.5 border hover:bg-indigo-50 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity rounded-full font-sans"
                    title="Quick 🚀 reaction"
                  >
                    🚀
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input submission text box */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-910 shrink-0">
          <form onSubmit={handleSend} className="bg-slate-50 dark:bg-slate-900 border dark:border-slate-750 p-2 rounded-xl flex items-center gap-2">
            <input
              type="text"
              placeholder={`Send message to ${activeChannel}...`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none p-1.5 text-xs text-slate-800 placeholder-slate-450 font-sans"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
