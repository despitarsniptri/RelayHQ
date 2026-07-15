import React, { useState } from "react";
import { Journalist } from "../types";
import { 
  Users2, 
  Search, 
  Heart, 
  Mail, 
  Clock, 
  Activity, 
  Filter, 
  TrendingUp, 
  ArrowUpRight, 
  FileCheck,
  ThumbsUp,
  MessageSquare,
  Plus
} from "lucide-react";

interface MediaViewProps {
  media: Journalist[];
  onAddJournalist: (j: Journalist) => void;
}

export default function MediaView({
  media,
  onAddJournalist
}: MediaViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("All");
  const [selectedJournalistId, setSelectedJournalistId] = useState<string | null>("j-1");

  // Create state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newJName, setNewJName] = useState("");
  const [newJOutlet, setNewJOutlet] = useState("");
  const [newJEmail, setNewJEmail] = useState("");
  const [newJCategory, setNewJCategory] = useState<"Tech" | "Business" | "Lifestyle" | "Finance">("Tech");

  const filteredMedia = media.filter((j) => {
    const matchesSearch = j.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          j.outlet.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategoryId === "All" || j.category === selectedCategoryId;
    return matchesSearch && matchesCategory;
  });

  const selectedJournalist = media.find(j => j.id === selectedJournalistId) || filteredMedia[0] || media[0];

  const handleCreateJournalistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJName.trim() || !newJOutlet.trim() || !newJEmail.trim()) return;

    const newJ: Journalist = {
      id: `j-${Date.now()}`,
      name: newJName,
      outlet: newJOutlet,
      category: newJCategory as any,
      email: newJEmail,
      relationshipScore: 75,
      lastContacted: new Date().toISOString().split("T")[0],
      coverageHistory: [],
      outreachNotes: "Freshly added to target list. Monitor recent mentions before pitch."
    };

    onAddJournalist(newJ);
    setSelectedJournalistId(newJ.id);
    setShowCreateModal(false);
    setNewJName("");
    setNewJOutlet("");
    setNewJEmail("");
  };

  return (
    <div className="space-y-6">
      
      {/* Top Search bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3 w-fit">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search journalist name or outlet..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-800 outline-none w-64"
            />
          </div>

          <select
            value={selectedCategoryId}
            onChange={(e) => setSelectedCategoryId(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border dark:border-slate-700 p-2 py-1.5 rounded-lg text-slate-650 outline-none"
          >
            <option value="All">All Categories</option>
            <option value="Tech">Tech</option>
            <option value="Business">Business</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Add Media Contact</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left list table (2 Columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800/85 overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-450 font-mono uppercase tracking-wider text-[10px] font-bold">
                <th className="p-4">Media Persona</th>
                <th className="p-4">Outpost Outlet</th>
                <th className="p-4">Sector Focus</th>
                <th className="p-4 text-center">Relationship Index</th>
                <th className="p-4 text-right">Last Contacted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-750">
              {filteredMedia.map((j) => (
                <tr 
                  key={j.id} 
                  onClick={() => setSelectedJournalistId(j.id)}
                  className={`hover:bg-slate-50 dark:hover:bg-slate-750/30 cursor-pointer transition-colors ${
                    selectedJournalist?.id === j.id ? "bg-indigo-50/45 dark:bg-slate-700/20" : ""
                  }`}
                >
                  <td className="p-4">
                    <span className="font-semibold text-slate-850 dark:text-slate-100">{j.name}</span>
                    <p className="text-[10px] text-slate-400 font-mono">{j.email}</p>
                  </td>
                  <td className="p-4 font-bold text-slate-700 dark:text-slate-200">{j.outlet}</td>
                  <td className="p-4">
                    <span className="bg-slate-100 dark:bg-slate-700 text-slate-500 text-[10px] px-1.5 py-0.5 rounded uppercase font-semibold">
                      {j.category}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-500">
                      <Heart className="w-3.5 h-3.5 fill-red-500 stroke-red-500 text-red-500" />
                      {j.relationshipScore}%
                    </div>
                  </td>
                  <td className="p-4 text-right font-mono font-medium text-slate-500">{j.lastContacted}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredMedia.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-450">No media contacts match query search.</div>
          )}
        </div>

        {/* Right profile detail metrics (1 Column) */}
        {selectedJournalist && (
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="text-[9px] uppercase font-mono bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded font-bold">
                Media Relationship Profile
              </span>
              <h4 className="text-sm font-bold font-display pt-1">{selectedJournalist.name}</h4>
              <p className="text-[10px] text-slate-400">Senior editor at <strong>{selectedJournalist.outlet}</strong> • {selectedJournalist.email}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-b py-4 border-slate-100 dark:border-slate-750">
              <div>
                <span className="text-[9px] font-mono uppercase text-slate-400">Relationship Index</span>
                <p className="text-sm font-bold font-mono text-emerald-500">{selectedJournalist.relationshipScore}% Strong</p>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase text-slate-400">Last Contact Checkpoint</span>
                <p className="text-sm font-bold font-mono text-slate-700 dark:text-slate-300">{selectedJournalist.lastContacted}</p>
              </div>
            </div>

            {/* Coverage track list */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">Sentiment & Mentions ({selectedJournalist.coverageHistory.length})</span>
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {selectedJournalist.coverageHistory.map((item, id) => (
                  <div key={id} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border flex justify-between items-start gap-4">
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{item.title}</p>
                      <p className="text-[9px] text-slate-450 font-mono">{item.date}</p>
                    </div>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-1.5 rounded font-bold font-mono uppercase">
                      {item.sentiment}
                    </span>
                  </div>
                ))}
                {selectedJournalist.coverageHistory.length === 0 && (
                  <p className="text-[11px] text-zinc-400 italic">No historical mention coverage indexed.</p>
                )}
              </div>
            </div>

            {/* Campaign Notes */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">Outreach Guidelines</span>
              <div className="p-3.5 bg-indigo-50/40 dark:bg-slate-900 border dark:border-slate-750 text-xs text-slate-650 dark:text-slate-300 rounded-xl leading-relaxed">
                {selectedJournalist.outreachNotes}
              </div>
            </div>

            <button
              onClick={() => alert(`Screencast outreach sequence mapped! Formulating template letter to ${selectedJournalist.email}`)}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow flex items-center justify-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              Compose Outreach Email
            </button>
          </div>
        )}
      </div>

      {/* CREATE JOURNALIST MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-250 rounded-2xl w-full max-w-sm p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-display font-bold text-sm">Add Media Contact</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-650">✕</button>
            </div>

            <form onSubmit={handleCreateJournalistSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Reporter Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Wilhelm"
                  value={newJName}
                  onChange={(e) => setNewJName(e.target.value)}
                  className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Media Outlet</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. TechCrunch"
                    value={newJOutlet}
                    onChange={(e) => setNewJOutlet(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Sector Category</label>
                  <select
                    value={newJCategory}
                    onChange={(e: any) => setNewJCategory(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-855"
                  >
                    <option value="Tech">Tech</option>
                    <option value="Business">Business</option>
                    <option value="Lifestyle">Lifestyle</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400 font-sans">Contact Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@outlet.com"
                  value={newJEmail}
                  onChange={(e) => setNewJEmail(e.target.value)}
                  className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-800"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow mt-4"
              >
                Index Media Contact
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
