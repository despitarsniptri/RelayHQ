import React, { useState } from "react";
import { ApprovalItem } from "../types";
import { 
  ShieldCheck, 
  Clock, 
  ThumbsUp, 
  ThumbsDown, 
  RefreshCcw, 
  AlertCircle, 
  User, 
  Check, 
  History,
  FileCheck,
  MoreVertical
} from "lucide-react";

interface ApprovalViewProps {
  approvals: ApprovalItem[];
  onApproveReject: (id: string, newStatus: "Approved" | "Rejected" | "Revision Requested") => void;
}

export default function ApprovalView({
  approvals,
  onApproveReject
}: ApprovalViewProps) {
  const [activeTab, setActiveTab] = useState<"All" | "Pending" | "Approved" | "Revision Requested" | "Rejected">("Pending");
  const [selectedItemId, setSelectedItemId] = useState<string | null>("ap-1");

  const filteredApprovals = approvals.filter((item) => {
    if (activeTab === "All") return true;
    return item.status === activeTab;
  });

  const selectedItem = approvals.find((a) => a.id === selectedItemId) || filteredApprovals[0] || approvals[0];

  return (
    <div className="space-y-6">
      
      {/* Header section with summary KPI counts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Submissions", count: approvals.length, color: "text-slate-700 bg-slate-100" },
          { label: "Waiting Action", count: approvals.filter(a=>a.status === "Pending").length, color: "text-amber-600 bg-amber-500/10" },
          { label: "Released & Approved", count: approvals.filter(a=>a.status === "Approved").length, color: "text-emerald-600 bg-emerald-500/10" },
          { label: "Revision Backlog", count: approvals.filter(a=>a.status === "Revision Requested").length, color: "text-rose-600 bg-rose-500/10" }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-4 border rounded-2xl flex items-center justify-between gap-3 shadow-xs">
            <span className="text-[11px] font-mono uppercase tracking-wide text-slate-400 font-bold">{stat.label}</span>
            <span className={`text-base font-bold font-mono px-3 py-1 rounded-full ${stat.color}`}>
              {stat.count}
            </span>
          </div>
        ))}
      </div>

      {/* Tabs Filter Selector list */}
      <div className="flex gap-1.5 bg-white dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-850 max-w-xl">
        {["All", "Pending", "Approved", "Revision Requested", "Rejected"].map((tab) => (
          <button
            key={tab}
            id={`approval-tab-${tab.toLowerCase().replace(" ", "-")}`}
            onClick={() => {
              setActiveTab(tab as any);
              setSelectedItemId(null);
            }}
            className={`flex-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === tab 
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" 
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Approvals Left Card list (2 Columns) */}
        <div className="lg:col-span-2 space-y-3">
          {filteredApprovals.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItemId(item.id)}
              className={`p-4 rounded-2xl bg-white dark:bg-slate-800 border transition-all cursor-pointer relative group ${
                selectedItemId === item.id 
                  ? "ring-2 ring-indigo-600 border-indigo-600" 
                  : "border-slate-200 dark:border-slate-800/80 hover:border-slate-300"
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-750 font-mono text-slate-500 px-1.5 rounded uppercase font-bold">
                      {item.type}
                    </span>
                    <span className="text-[10px] text-indigo-500 font-bold">{item.campaignName}</span>
                  </div>
                  <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-100 pt-1 font-display">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-slate-400">Submitted by: {item.requester} • Date: {item.submittedAt}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    item.status === "Approved" ? "bg-emerald-500/10 text-emerald-600" :
                    item.status === "Pending" ? "bg-amber-500/10 text-amber-600 animate-pulse" : "bg-red-500/10 text-red-650"
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredApprovals.length === 0 && (
            <div className="p-8 text-center text-xs text-slate-400 bg-white dark:bg-slate-800 border rounded-2xl">
              No approval items found under category: <strong>{activeTab}</strong>
            </div>
          )}
        </div>

        {/* Dynamic Detail Panel (1 Column) */}
        {selectedItem && (
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
            <div>
              <span className="text-[9px] uppercase font-mono bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded font-bold">
                Verification Panel
              </span>
              <h4 className="text-xs font-bold text-slate-850 dark:text-slate-100 pt-1 font-display">{selectedItem.name}</h4>
              <p className="text-[10px] text-slate-400">Check facts, citations, and guidelines before endorsing.</p>
            </div>

            {/* Document preview container */}
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">Content Draft</span>
              <div className="p-4 bg-slate-50 dark:bg-slate-900 border dark:border-slate-750 text-[11px] font-mono text-slate-500 rounded-xl leading-relaxed max-h-56 overflow-y-auto whitespace-pre-wrap">
                {selectedItem.contentPreview}
              </div>
            </div>

            {/* Verification log list */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block flex items-center gap-1">
                <History className="w-3.5 h-3.5" />
                Audit Trail Log
              </span>
              <div className="space-y-2">
                {selectedItem.history.map((log, idx) => (
                  <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-lg text-[10px] border">
                    <div className="flex justify-between items-center text-slate-400">
                      <span className="font-bold text-slate-650 dark:text-slate-300">{log.user}</span>
                      <span>{log.time}</span>
                    </div>
                    <p className="text-slate-550 mt-1">{log.action}</p>
                    {log.note && (
                      <p className="text-slate-450 italic mt-0.5">Note: "{log.note}"</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Decision Controls */}
            {selectedItem.status === "Pending" && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-750 grid grid-cols-3 gap-2">
                <button
                  id={`action-approve-${selectedItem.id}`}
                  onClick={() => onApproveReject(selectedItem.id, "Approved")}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer shadow"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  Approve
                </button>
                <button
                  id={`action-revision-${selectedItem.id}`}
                  onClick={() => onApproveReject(selectedItem.id, "Revision Requested")}
                  className="p-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer shadow"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  Revision
                </button>
                <button
                  id={`action-reject-${selectedItem.id}`}
                  onClick={() => onApproveReject(selectedItem.id, "Rejected")}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-300 text-[11px] font-bold flex items-center justify-center gap-1 transition-all border cursor-pointer"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                  Reject
                </button>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
