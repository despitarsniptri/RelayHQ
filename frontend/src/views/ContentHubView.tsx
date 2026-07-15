import React, { useState } from "react";
import { ContentAsset, Campaign } from "../types";
import { 
  FileText, 
  Sparkles, 
  History, 
  Save, 
  Loader2, 
  Plus, 
  Trash2, 
  Languages, 
  BookOpen, 
  Maximize2 
} from "lucide-react";

interface ContentHubViewProps {
  contents: ContentAsset[];
  campaigns: Campaign[];
  onAddContent: (asset: ContentAsset) => void;
  onUpdateContent: (id: string, text: string, versionHistory?: any[]) => void;
}

export default function ContentHubView({
  contents,
  campaigns,
  onAddContent,
  onUpdateContent
}: ContentHubViewProps) {
  const [selectedAssetId, setSelectedAssetId] = useState<string>("ct-1");
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Active Draft state
  const activeAsset = contents.find((c) => c.id === selectedAssetId) || contents[0];
  const [editorText, setEditorText] = useState(activeAsset?.draftText || "");
  const [isRewriting, setIsRewriting] = useState(false);

  // Creation State
  const [newDraftName, setNewDraftName] = useState("");
  const [newDraftType, setNewDraftType] = useState<"Press Release" | "Newsletter" | "Social Pitch" | "Blog Post">("Press Release");
  const [newDraftCampaignId, setNewDraftCampaignId] = useState("c-1");

  // Sync state if asset changes
  React.useEffect(() => {
    if (activeAsset) {
      setEditorText(activeAsset.draftText);
    }
  }, [selectedAssetId]);

  const handleSaveText = () => {
    if (!activeAsset) return;
    const nextVer = `v${(parseFloat(activeAsset.currentVersion.replace("v", "")) + 0.1).toFixed(1)}`;
    const newHistoryNode = {
      version: nextVer,
      author: "Courtney Vance",
      timestamp: new Date().toISOString().split("T")[0],
      summary: "Manual editor checkpoint override."
    };
    onUpdateContent(activeAsset.id, editorText, [newHistoryNode, ...activeAsset.history]);
    alert("Draft successfully locked & version archived!");
  };

  const handleCreateDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDraftName.trim()) return;

    const newAsset: ContentAsset = {
      id: `ct-${Date.now()}`,
      name: newDraftName,
      campaignId: newDraftCampaignId,
      type: newDraftType,
      status: "Draft",
      currentVersion: "v1.0",
      draftText: `Draft space for ${newDraftName}.\n\nStart writing here or use the Ask Gemini Rewrite button on the side...`,
      history: [
        { version: "v1.0", author: "Courtney Vance", timestamp: new Date().toISOString().split("T")[0], summary: "Bootstrap document." }
      ]
    };

    onAddContent(newAsset);
    setSelectedAssetId(newAsset.id);
    setShowCreateModal(false);
    setNewDraftName("");
  };

  const handleAIRewrite = async (mode: "polish" | "shorter" | "ap-style") => {
    if (!activeAsset || isRewriting) return;
    setIsRewriting(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Analyze and rewrite the following draft text. Mode: ${mode}. Retain core facts but make it sound expert, professional, and elegant.\n\nDraft content:\n${editorText}`,
          context: { campaignName: "Aether Developer Studio Press Release Draft" },
          tool: "draft"
        })
      });

      const data = await response.json();
      if (data.text) {
        setEditorText(data.text);
      }
    } catch (err) {
      console.error(err);
      alert("Encountered assistance error. Verification server is in standby.");
    } finally {
      setIsRewriting(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Selector & Creator bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wide">Document Registry</div>
            <select
              value={selectedAssetId}
              onChange={(e) => setSelectedAssetId(e.target.value)}
              className="text-sm font-bold bg-transparent outline-none pr-6 text-slate-800 dark:text-white cursor-pointer"
            >
              {contents.map((c) => (
                <option key={c.id} value={c.id} className="dark:bg-slate-910">
                  {c.name} ({c.type})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          id="btn-trigger-content-modal"
          onClick={() => setShowCreateModal(true)}
          className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold cursor-pointer shadow flex items-center gap-1.5 transition-all hover:scale-103"
        >
          <Plus className="w-4 h-4" />
          <span>New Document Suite</span>
        </button>
      </div>

      {activeAsset && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          {/* Main Prose Editor Container (3 Columns) */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-3 border-slate-100 dark:border-slate-750">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase font-mono font-bold text-indigo-500">{activeAsset.type}</span>
                <h3 className="text-xs font-bold font-display">{activeAsset.name}</h3>
              </div>

              {/* Save & Publish checkpoint */}
              <div className="flex items-center gap-1.5">
                <button
                  id="btn-save-content"
                  onClick={handleSaveText}
                  className="px-3 py-1.5 rounded-lg border text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-750 flex items-center gap-1 transition-all cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Lock Revision
                </button>
              </div>
            </div>

            {/* Smart AI helper bar at head of editor */}
            <div className="p-3 rounded-2xl bg-gradient-to-r from-indigo-50 to-indigo-50/20 dark:from-slate-900 dark:to-slate-900 border border-indigo-100/50 dark:border-slate-750 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
                <div>
                  <span className="text-[11px] font-bold text-slate-850 dark:text-slate-100 font-display block">Gemini 3.5 Copilot Rewrite</span>
                  <span className="text-[10px] text-slate-400">Optimize prose tone, syntax, or form instantly</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 shrink-0">
                <button
                  id="btn-ai-polish"
                  disabled={isRewriting}
                  onClick={() => handleAIRewrite("polish")}
                  className="px-2.5 py-1.5 rounded-lg bg-indigo-650 hover:bg-indigo-700 text-white text-[10px] font-bold flex items-center gap-1 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isRewriting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                  Professional Polish
                </button>
                <button
                  id="btn-ai-shorter"
                  disabled={isRewriting}
                  onClick={() => handleAIRewrite("shorter")}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border text-[10px] font-bold flex items-center gap-1 transition-all disabled:opacity-50 cursor-pointer"
                >
                  Condense Text
                </button>
                <button
                  id="btn-ai-ap-style"
                  disabled={isRewriting}
                  onClick={() => handleAIRewrite("ap-style")}
                  className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border text-[10px] font-bold flex items-center gap-1 transition-all disabled:opacity-50 cursor-pointer"
                >
                  Convert AP Style
                </button>
              </div>
            </div>

            {/* Prose Editor Textarea */}
            <textarea
              rows={16}
              value={editorText}
              onChange={(e) => setEditorText(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-2xl p-4 text-xs font-mono leading-relaxed text-slate-700 dark:text-slate-300 outline-none focus:ring-1 focus:ring-indigo-500 transition-all shadow-inner"
              placeholder="Begin typing press kit details..."
            />
          </div>

          {/* Side history index log list (1 Column) */}
          <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h4 className="text-xs font-extrabold uppercase font-mono text-slate-400">Archived Versions</h4>
              <p className="text-[10px] text-slate-400">Chronological checklist of previously locked states</p>
            </div>

            <div className="space-y-2.5">
              {activeAsset.history.map((hist, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border text-[10px] space-y-1">
                  <div className="flex justify-between items-center text-slate-400">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono text-[11px]">{hist.version}</span>
                    <span>{hist.timestamp}</span>
                  </div>
                  <p className="text-slate-650 dark:text-slate-300 font-medium">{hist.summary}</p>
                  <p className="text-slate-400 italic">Author: {hist.author}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* CREATE DOCUMENT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-250 rounded-2xl w-full max-w-sm p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-display font-bold text-sm">Add Content Document</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-650">✕</button>
            </div>

            <form onSubmit={handleCreateDraftSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Document Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ecoPR Sustainable Pitch Guide"
                  value={newDraftName}
                  onChange={(e) => setNewDraftName(e.target.value)}
                  className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Asset Type</label>
                  <select
                    value={newDraftType}
                    onChange={(e: any) => setNewDraftType(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-855"
                  >
                    <option value="Press Release">Press Release</option>
                    <option value="Newsletter">Newsletter</option>
                    <option value="Social Pitch">Social Pitch</option>
                    <option value="Blog Post">Blog Post</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Campaign Room</label>
                  <select
                    value={newDraftCampaignId}
                    onChange={(e) => setNewDraftCampaignId(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-855"
                  >
                    {campaigns.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow mt-4"
              >
                Launch Document workspace
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
