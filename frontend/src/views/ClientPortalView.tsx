import React, { useState } from "react";
import { Campaign, ApprovalItem, ClientProfile } from "../types";
import { 
  Crown, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  FileDown, 
  AlertCircle,
  ThumbsUp,
  RefreshCw,
  ThumbsDown,
  ChevronRight,
  Send
} from "lucide-react";

interface ClientPortalViewProps {
  campaigns: Campaign[];
  approvals: ApprovalItem[];
  clients: ClientProfile[];
  onApproveReject: (id: string, newStatus: "Approved" | "Rejected" | "Revision Requested") => void;
  onPostClientComment: (text: string) => void;
}

export default function ClientPortalView({
  campaigns,
  approvals,
  clients,
  onApproveReject,
  onPostClientComment
}: ClientPortalViewProps) {
  const [commentInput, setCommentInput] = useState("");
  const activeClient = clients[0]; // Jennifer Vance (Aether Labs Client VIP)
  const clientCampaigns = campaigns.filter(c => activeClient.campaignIds.includes(c.id));
  const activeCampaign = clientCampaigns[0] || campaigns[0];

  // Specific pending item
  const pendingApprovals = approvals.filter(
    a => a.status === "Pending" && (a.campaignName.includes(activeCampaign.name) || a.id === "ap-1")
  );

  const handlePostCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onPostClientComment(commentInput);
    setCommentInput("");
    alert("Feedback sent! The RelayHQ team has been paged on Slack.");
  };

  return (
    <div className="space-y-6">
      
      {/* Premium Hero greeting Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-amber-500/10 shadow-lg text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-1.5">
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-mono bg-amber-500/15 border border-amber-500/30 text-amber-400 w-fit px-2.5 py-0.5 rounded-full font-bold">
              <Crown className="w-3.5 h-3.5" />
              RelayHQ Client VIP Portal
            </span>
            <h2 className="text-lg font-bold font-display text-white">Welcome back, {activeClient.name}</h2>
            <p className="text-xs text-slate-300 max-w-xl font-medium leading-relaxed">
              Verify press-release outputs, authorize targeted lists, track timeline milestones, and leave structural feedback directly here.
            </p>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => alert(`Client Snapshot generated successfully for: ${activeCampaign.name}. Downloading...`)}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-650 hover:from-amber-600 hover:scale-103 text-slate-950 text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Download Progress Report
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: progress view and approvals view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Campaign Progress and Feedback notes (2 Columns) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Campaign Progress card */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <span className="text-[9px] uppercase font-mono font-bold text-slate-400">Campaign Live Stats</span>
              <h3 className="text-sm font-bold font-display pt-0.5">{activeCampaign.name}</h3>
            </div>

            {/* Simulated progress tracker with dots */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-650 dark:text-slate-350">Overall Campaign Deliverables</span>
                <span className="font-mono font-bold text-indigo-650">{activeCampaign.progress}% Completed</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full rounded-full" style={{ width: `${activeCampaign.progress}%` }}></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-100 dark:border-slate-750">
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                  <span className="text-[9px] font-mono uppercase text-slate-450 font-bold block">Allocated Spent</span>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200 font-mono mt-0.5">${activeCampaign.budget.spent.toLocaleString()}</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                  <span className="text-[9px] font-mono uppercase text-slate-450 font-bold block">PR Health score</span>
                  <p className="text-xs font-extrabold text-emerald-500 font-mono mt-0.5">{activeCampaign.healthScore}% Outstanding</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border">
                  <span className="text-[9px] font-mono uppercase text-slate-450 font-bold block">Target Due Date</span>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200 font-mono mt-0.5">{activeCampaign.deadline}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback log / Comment thread specifically for client */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold font-display text-slate-850 dark:text-slate-100">Direct Portal Feedback & Requests</h3>
              <p className="text-xs text-slate-450">Review comments or transmit immediate strategic guidance to the PR Team</p>
            </div>

            <div className="space-y-3">
              {activeClient.feedbackList.map((feedback) => (
                <div key={feedback.id} className="p-3.5 bg-slate-50 dark:bg-slate-900 border border-slate-150 rounded-xl flex items-start gap-3">
                  <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${feedback.status === "new" ? "bg-amber-500 animate-pulse" : "bg-slate-350"}`}></span>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-700 dark:text-slate-200 font-semibold leading-normal">{feedback.text}</p>
                    <div className="flex gap-3 text-[10px] text-slate-400 font-mono">
                      <span>Ref: {feedback.campaignName}</span>
                      <span>• {feedback.date}</span>
                      <span className="font-bold uppercase text-indigo-500">{feedback.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Feedback compose submission form */}
            <form onSubmit={handlePostCommentSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Instruct the agency e.g. Add TechCrunch's Alex Wilhelm to the target embargo list..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className="flex-1 bg-slate-50 border rounded-xl p-2.5 text-xs text-slate-800 outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="px-4 py-2 bg-slate-900 border text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Send Instruction
              </button>
            </form>
          </div>

        </div>

        {/* Right Side: Pending VIP Approvals (1 Column) */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-850 dark:text-slate-100">Verification Box</h3>
            <p className="text-xs text-slate-450">Review pending deliverables waiting for client CEO authorization</p>
          </div>

          <div className="space-y-4">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 space-y-3">
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-mono font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border">
                    {item.type}
                  </span>
                  <h4 className="font-bold text-xs pt-1.5">{item.name}</h4>
                  <p className="text-[10px] text-slate-400">Created by {item.requester} • Submitted {item.submittedAt}</p>
                </div>

                <div className="p-2.5 bg-white dark:bg-slate-900 rounded-lg text-[10px] font-mono text-slate-550 leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap">
                  {item.contentPreview}
                </div>

                {/* Approve/Request Revision Actions inline */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => {
                      onApproveReject(item.id, "Approved");
                      alert("Deliverable Approved! Launch preparation initialized.");
                    }}
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center gap-1 transition-all shadow cursor-pointer animate-soft-pulse"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    Approve Asset
                  </button>
                  <button
                    onClick={() => {
                      onApproveReject(item.id, "Revision Requested");
                      alert("Revision requested. Courtney Vance has been paged to adjust the boilerplate paragraphs.");
                    }}
                    className="p-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Request Revision
                  </button>
                </div>
              </div>
            ))}
            {pendingApprovals.length === 0 && (
              <div className="p-6 text-center text-xs text-slate-450 border border-dashed rounded-xl">
                No active deliverables are waiting for your signature right now. All clear!
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
