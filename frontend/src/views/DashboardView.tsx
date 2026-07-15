import React from "react";
import { Campaign, Task, ApprovalItem, AppView } from "../types";
import { 
  FolderGit2, 
  Clock, 
  TrendingUp, 
  Flame, 
  Users2, 
  Sparkles, 
  CheckSquare, 
  AlertTriangle, 
  ArrowRight,
  ShieldAlert,
  ThumbsUp,
  ThumbsDown,
  MessageSquare
} from "lucide-react";

interface DashboardViewProps {
  campaigns: Campaign[];
  tasks: Task[];
  approvals: ApprovalItem[];
  onNavigate: (view: AppView, targetId?: string) => void;
  onApproveReject: (id: string, newStatus: "Approved" | "Rejected") => void;
  onOpenAssistant: () => void;
}

export default function DashboardView({
  campaigns,
  tasks,
  approvals,
  onNavigate,
  onApproveReject,
  onOpenAssistant
}: DashboardViewProps) {
  // Metric Calculators
  const activeCampaigns = campaigns.filter(c => c.status === "Active");
  const overallHealth = Math.round(campaigns.reduce((acc, c) => acc + c.healthScore, 0) / campaigns.length);
  const pendingApprovalsCount = approvals.filter(a => a.status === "Pending").length;
  const overdueTasksCount = tasks.filter(t => {
    const isOverdue = new Date(t.dueDate) < new Date("2026-06-21") && t.status !== "Completed";
    return isOverdue;
  }).length;

  return (
    <div className="space-y-6">
      {/* Prime Strategic Highlight Metric Banners */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-semibold">Campaign Health Rating</span>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-display flex items-baseline gap-1">
                {overallHealth}%
                <span className="text-xs text-emerald-500 font-medium font-sans">▲ 2.5%</span>
              </h3>
            </div>
            <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-500 border border-orange-500/20">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full rounded-full" style={{ width: `${overallHealth}%` }}></div>
            </div>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-semibold">Active Campaigns</span>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-display flex items-baseline gap-1">
                {activeCampaigns.length}
                <span className="text-[10px] text-slate-400 dark:text-slate-550 font-normal ml-1">in flight</span>
              </h3>
            </div>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
              <FolderGit2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">1</span> completed this quarter
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-semibold">Client Approvals Desk</span>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-display flex items-baseline gap-1">
                {pendingApprovalsCount}
                <span className="text-[10px] font-mono font-medium text-amber-600 px-1.5 bg-amber-500/10 rounded-sm ml-1">urgent</span>
              </h3>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
            Avg review cycle: <span className="bg-slate-100 dark:bg-slate-700 px-1.5 rounded text-[10px] font-mono">4.2 Hrs</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-wider text-slate-400 dark:text-slate-500 uppercase font-semibold">Overdue Tasks</span>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 font-display flex items-baseline gap-1">
                {overdueTasksCount}
                {overdueTasksCount > 0 ? (
                  <span className="text-xs text-rose-500 font-medium font-sans">Action needed</span>
                ) : (
                  <span className="text-xs text-emerald-500 font-medium font-sans">Préstine</span>
                )}
              </h3>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500 border border-rose-500/20">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-medium">
            In review: <span className="text-indigo-600 dark:text-indigo-400 font-bold">2 items</span> scheduled today
          </div>
        </div>
      </div>

      {/* Dynamic AI Advisor Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white border border-indigo-500/20 shadow-md relative overflow-hidden">
        {/* Background Visual Shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 w-fit px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wide font-semibold border border-indigo-500/30">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-indigo-400" />
              RelayHQ Smart Insights
            </div>
            <h4 className="text-sm font-bold font-display">Aether Tech PR embargo scheduled on July 15 has an active reviewer roadblock risk.</h4>
            <p className="text-xs text-slate-300 max-w-2xl font-medium">
              Wired and TechCrunch editors report high volumes next month. Let's utilize the Ask AI Desk tool to formulate a personalized, embargo-backed exclusive pitch to bypass the queue.
            </p>
          </div>
          <button 
            id="btn-ai-recos-dashboard"
            onClick={onOpenAssistant}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white hover:scale-103 rounded-xl text-xs font-semibold shadow transition-all shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            Draft Exclusive Pitch with AI
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Grid: Campaigns room / Approvals and Workloads */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 columns containing Campaigns and Approvals */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Campaigns workspace widgets */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-750 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">Active Campaigns Control Center</h3>
                <p className="text-[11px] text-slate-400">Manage deliverables, budgets, and direct team alignment</p>
              </div>
              <button 
                id="btn-dashboard-all-campaigns"
                onClick={() => onNavigate(AppView.Campaigns)}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                Go to Campaign Room
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-750">
              {campaigns.map((c) => (
                <div key={c.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-slate-800 dark:text-slate-100">{c.name}</span>
                      <span className="text-[9px] bg-slate-100 dark:bg-slate-700 text-slate-500 px-1.5 py-0.5 rounded font-mono uppercase">{c.client}</span>
                    </div>
                    <div className="flex items-center gap-4 text-[11px] text-slate-400">
                      <span>Deadline: <strong className="text-slate-600 dark:text-slate-300 font-medium">{c.deadline}</strong></span>
                      <span>Budget: <strong className="text-slate-600 dark:text-slate-300 font-medium">${c.budget.total.toLocaleString()}</strong></span>
                      <span className="flex items-center gap-1">
                        Health: 
                        <strong className={`font-semibold ${c.healthScore >= 90 ? "text-emerald-500" : "text-amber-500"}`}>
                          {c.healthScore}%
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto shrink-0">
                    <div className="text-right hidden sm:block">
                      <div className="text-xs font-bold text-slate-700 dark:text-slate-300">{c.progress}% done</div>
                      <div className="text-[10px] text-slate-400">Progress rate</div>
                    </div>
                    <div className="w-24 bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden shrink-0">
                      <div 
                        className={`h-full rounded-full ${
                          c.progress >= 80 ? "bg-emerald-500" : c.progress >= 50 ? "bg-indigo-600" : "bg-orange-500"
                        }`} 
                        style={{ width: `${c.progress}%` }}
                      ></div>
                    </div>
                    <button 
                      id={`btn-campaign-enter-${c.id}`}
                      onClick={() => onNavigate(AppView.Campaigns, c.id)}
                      className="p-1 px-3 text-[11px] bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 dark:border-slate-700 border rounded-lg transition-all"
                    >
                      Enter Room
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Approvals Hub widget */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-750 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">Immediate Action Required: Approvals</h3>
                <p className="text-[11px] text-slate-400">Check editorial changes and client sign-offs before the distributions</p>
              </div>
              <button 
                id="btn-dashboard-all-approvals"
                onClick={() => onNavigate(AppView.Content)}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
              >
                Approvals Dashboard
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {approvals.filter(a => a.status === "Pending").map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-amber-500/10 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded font-mono font-bold border border-amber-500/10">
                        {item.type}
                      </span>
                      <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-100 pt-1">{item.name}</h4>
                      <p className="text-[10px] text-slate-400">Campaign: {item.campaignName} • Requested by {item.requester}</p>
                    </div>

                    {/* Quick Resolve Buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => onApproveReject(item.id, "Approved")}
                        className="p-1 px-2.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                        title="Approve immediately"
                      >
                        <ThumbsUp className="w-2.5 h-2.5" />
                        Approve
                      </button>
                      <button
                        onClick={() => onApproveReject(item.id, "Rejected")}
                        className="p-1 px-2.5 rounded bg-slate-200 dark:bg-slate-850 hover:bg-slate-300 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-300 text-[10px] font-bold flex items-center gap-1 transition-all cursor-pointer"
                        title="Request Revision"
                      >
                        <ThumbsDown className="w-2.5 h-2.5" />
                        Reject
                      </button>
                    </div>
                  </div>
                  {/* Small content snippet preview */}
                  <div className="p-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-750 rounded text-[10px] font-mono text-slate-500 max-h-12 overflow-hidden truncate">
                    {item.contentPreview}
                  </div>
                </div>
              ))}
              {approvals.filter(a => a.status === "Pending").length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400">
                  🎉 Pristine state! No active approvals are currently pending.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 column containing Team Workload, and Media Coverage timeline */}
        <div className="space-y-6">
          {/* Team Workload metrics widget */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">Team Operational Capacity</h3>
              <p className="text-[11px] text-slate-400">Active tasks count per account staff member</p>
            </div>

            {/* Simulated interactive stats bars */}
            <div className="space-y-3">
              {[
                { name: "Sarah Jenkins", role: "V.P. Media Strategy", count: 4, limit: 5, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
                { name: "Marcus Chen", role: "PR Outreach Specialist", count: 3, limit: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
                { name: "Elena Rostova", role: "Content Director", count: 2, limit: 5, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" },
                { name: "Dave Miller", role: "Sustainability Editor", count: 1, limit: 3, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" }
              ].map((member, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex items-center gap-2">
                      <img src={member.avatar} alt="" className="w-5.5 h-5.5 rounded-full object-cover" />
                      <div>
                        <span className="font-semibold text-xs text-slate-700 dark:text-slate-300">{member.name}</span>
                        <p className="text-[9px] text-slate-400 font-mono leading-none">{member.role}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500">
                      {member.count} / {member.limit} Tasks
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        (member.count / member.limit) >= 0.8 ? "bg-amber-500" : "bg-indigo-600"
                      }`} 
                      style={{ width: `${(member.count / member.limit) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Operations Timeline */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display">Client & Agency Timeline</h3>
              <p className="text-[11px] text-slate-400">Chronological history of interactions</p>
            </div>

            <div className="relative border-l border-slate-200 dark:border-slate-700 pl-4 space-y-4">
              {[
                { actor: "Sarah Jenkins", action: "secured draft interview with TechCrunch", time: "20 mins ago", indicator: "bg-emerald-500" },
                { actor: "Aether CEO", action: "rejected draft v1, request pricing adjustments", time: "3 hours ago", indicator: "bg-rose-500" },
                { actor: "Marcus Chen", action: "imported 45 targeted tech journalists", time: "1 day ago", indicator: "bg-indigo-600" },
                { actor: "Dave Miller", action: "added ClimateTech Editorial content asset", time: "3 days ago", indicator: "bg-slate-400" }
              ].map((activity, idx) => (
                <div key={idx} className="relative space-y-0.5">
                  <span className={`absolute -left-[20.5px] top-1 w-2 h-2 rounded-full ring-4 ring-white dark:ring-slate-800 ${activity.indicator}`}></span>
                  <div className="text-[11px] text-slate-400 font-mono font-semibold">{activity.time}</div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    <strong className="text-slate-900 dark:text-white font-semibold">{activity.actor}</strong> {activity.action}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
