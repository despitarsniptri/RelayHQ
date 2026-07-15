import React, { useState } from "react";
import { Campaign, Task, Workflow, ApprovalItem, ContentAsset, Journalist } from "../types";
import { 
  FolderGit2, 
  Users2, 
  DollarSign, 
  CheckSquare, 
  FileText, 
  Clock, 
  TrendingUp, 
  Plus, 
  HelpCircle, 
  Sparkles, 
  ShieldAlert, 
  FileDown, 
  Check,
  MoreVertical,
  Activity
} from "lucide-react";

interface CampaignRoomViewProps {
  campaigns: Campaign[];
  tasks: Task[];
  workflows: Workflow[];
  approvals: ApprovalItem[];
  contents: ContentAsset[];
  media: Journalist[];
  onAddCampaign: (campaign: any) => void;
  onUpdateCampaignProgress: (id: string, progress: number) => void;
}

export default function CampaignRoomView({
  campaigns,
  tasks,
  workflows,
  approvals,
  contents,
  media,
  onAddCampaign,
  onUpdateCampaignProgress
}: CampaignRoomViewProps) {
  const [selectedId, setSelectedId] = useState<string>("c-1");
  const [activeTab, setActiveTab] = useState<"Overview" | "Tasks" | "Workflow" | "Content" | "Approvals" | "Files">("Overview");

  // Create Campaign Modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState("");
  const [newCampaignClient, setNewCampaignClient] = useState("");
  const [newCampaignBrief, setNewCampaignBrief] = useState("");
  const [newCampaignBudget, setNewCampaignBudget] = useState(75000);
  const [newCampaignDeadline, setNewCampaignDeadline] = useState("2026-09-01");

  const campaign = campaigns.find((c) => c.id === selectedId) || campaigns[0];

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaignName.trim() || !newCampaignClient.trim()) return;

    const newCampaignId = `c-${Date.now()}`;
    const newCampaign: Campaign = {
      id: newCampaignId,
      name: newCampaignName,
      client: newCampaignClient,
      progress: 0,
      budget: {
        total: Number(newCampaignBudget),
        spent: 0,
      },
      deadline: newCampaignDeadline,
      deliverables: ["Initial Setup", "Media target database profiling", "Custom Press Statement drafting"],
      risks: [{ level: "Low", description: "Standard campaign setup risk" }],
      team: [
        { name: "Sarah Jenkins", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", role: "V.P. Media Strategy" },
        { name: "Marcus Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", role: "PR Outreach Specialist" }
      ],
      activityFeed: [{ id: `act-${Date.now()}`, user: "System", action: "Campaign bootstrapped inside RelayHQ room", time: "Just now" }],
      healthScore: 100,
      status: "Planning",
      brief: newCampaignBrief
    };

    onAddCampaign(newCampaign);
    setSelectedId(newCampaignId);
    setNewCampaignName("");
    setNewCampaignClient("");
    setNewCampaignBrief("");
    setShowCreateModal(false);
  };

  // Filter lists based on selected Campaign
  const campaignTasks = tasks.filter((t) => t.campaignId === campaign.id);
  const campaignWorkflows = workflows.filter((w) => w.campaignId === campaign.id);
  const campaignApprovals = approvals.filter((a) => a.campaignName.includes(campaign.name) || (campaign.id === "c-1" && a.id === "ap-1"));
  const campaignContents = contents.filter((ct) => ct.campaignId === campaign.id);

  // File system simulated
  const mockFiles = [
    { name: "Press_Kit_V2_Draft.pdf", size: "2.4 MB", uploadedBy: "Elena R.", date: "June 20, 2026" },
    { name: "Brand_Asset_Logos_HighRes.zip", size: "18.5 MB", uploadedBy: "Marcus C.", date: "June 19, 2026" },
    { name: "Product_Launch_FAQ_Reference.docx", size: "450 KB", uploadedBy: "Sarah J.", date: "June 18, 2026" },
    { name: "Aether_GlobalLaunch_Brief.pdf", size: "1.1 MB", uploadedBy: "Jennifer V.", date: "June 15, 2026" }
  ];

  return (
    <div className="space-y-6">
      {/* Selector & Setup Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wide">Workspace Swinger</div>
            <select
              value={selectedId}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setActiveTab("Overview");
              }}
              className="text-sm font-bold bg-transparent outline-none pr-6 text-slate-800 dark:text-slate-100 cursor-pointer font-display"
            >
              {campaigns.map((c) => (
                <option key={c.id} value={c.id} className="dark:bg-slate-900">
                  {c.name} ({c.client})
                </option>
              ))}
            </select>
          </div>
        </div>

        <button 
          id="btn-create-campaign-room"
          onClick={() => setShowCreateModal(true)}
          className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer hover:scale-103 transition-all"
        >
          <Plus className="w-4 h-4" />
          New Campaign Workspace
        </button>
      </div>

      {/* Workspace Dashboard Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress & Info */}
        <div className="md:col-span-2 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-bold font-display text-slate-800 dark:text-slate-100">{campaign.name}</h3>
                <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold">Client Sponsor: {campaign.client}</p>
              </div>
              <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded border ${
                campaign.status === "Active" 
                  ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900"
                  : "bg-slate-100 dark:bg-slate-700 text-slate-500 border-slate-200 dark:border-slate-650"
              }`}>
                {campaign.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed font-sans">{campaign.brief}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 dark:border-slate-750 mt-4">
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-mono font-semibold">Spent vs Total Budget</div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-1 font-mono">
                ${campaign.budget.spent.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">/ ${campaign.budget.total.toLocaleString()}</span>
              </p>
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-mono font-semibold">Completion Margin</div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-1 font-mono">{campaign.progress}% Completed</p>
            </div>
            <div>
              <div className="text-[10px] uppercase text-slate-400 font-mono font-semibold">End Target Date</div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200 mt-1 font-mono">{campaign.deadline}</p>
            </div>
          </div>
        </div>

        {/* Campaign Team roster */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold font-mono uppercase text-slate-400">Campaign Operators Roster ({campaign.team.length})</h4>
            <div className="space-y-3 mt-3">
              {campaign.team.map((member, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{member.name}</p>
                    <p className="text-[10px] text-slate-400 leading-none">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[10px] text-slate-400 pt-3 border-t border-slate-100 dark:border-slate-750">
            Dedicated channel alignment initialized on RelayHQ Slack sync.
          </p>
        </div>
      </div>

      {/* Tabs list Bar */}
      <div className="border-b border-slate-250 dark:border-slate-800 flex gap-1 bg-white dark:bg-slate-800 p-1.5 rounded-xl border">
        {["Overview", "Tasks", "Workflow", "Content", "Approvals", "Files"].map((tab) => (
          <button
            key={tab}
            id={`campaign-tab-${tab.toLowerCase()}`}
            onClick={() => setActiveTab(tab as any)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === tab 
                ? "bg-indigo-600 text-white" 
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-750"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT IMPLEMENTATIONS */}
      {activeTab === "Overview" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          {/* Deliverables Checklist */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
            <h4 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-indigo-600" />
              Key Platform Deliverables ({campaign.deliverables.length})
            </h4>
            <div className="space-y-2 mt-2">
              {campaign.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-lg">
                  <span className="w-4.5 h-4.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center justify-center text-[11px] shrink-0 font-bold mt-0.5">
                    ✓
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{item}</p>
                    <p className="text-[10px] text-slate-400">Distribution pipeline alignment secured</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Risk Prediction Advisory */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-750 pb-2">
              <h4 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
                Strategic PR Risk Warnings
              </h4>
              <span className="text-[9px] font-mono text-slate-400">Updated: Real-time</span>
            </div>

            <div className="space-y-3">
              {campaign.risks.map((risk, i) => (
                <div key={i} className="p-3.5 rounded-xl border border-red-200/50 dark:border-red-950/40 bg-red-50/50 dark:bg-red-950/10 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-bold uppercase ${
                      risk.level === "High" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"
                    }`}>
                      {risk.level} Priority Concern
                    </span>
                  </div>
                  <p className="text-xs text-slate-650 dark:text-slate-300 font-medium">
                    {risk.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-150 rounded-xl space-y-1">
              <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 block font-display">Need mitigation?</span>
              <p className="text-[11px] text-slate-500">
                You can prompt the **Ask AI Desk** tool to formulate an immediate emergency backup list of backup media slots.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "Tasks" && (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-750">
            <h4 className="text-xs font-bold font-mono uppercase text-slate-400">Campaign Task Roster ({campaignTasks.length})</h4>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-750">
            {campaignTasks.map((t) => (
              <div key={t.id} className="py-3 flex justify-between items-center first:pt-0 last:pb-0 font-sans">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-800 dark:text-white">{t.title}</span>
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                      t.priority === "Critical" ? "bg-red-500/10 text-red-500" : "bg-slate-100 dark:bg-slate-700 text-slate-500"
                    }`}>
                      {t.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">Due Date: {t.dueDate} • Assignee: {t.assignee.name}</p>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                  t.status === "Completed" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                }`}>
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Workflow" && (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-750">
            <div>
              <h4 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100">Attached Visual Workflows</h4>
              <p className="text-[11px] text-slate-400">Active automated pipeline structures mapped for the campaign release</p>
            </div>
          </div>
          <div className="space-y-3">
            {campaignWorkflows.map((w) => (
              <div key={w.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-750 bg-slate-50 dark:bg-slate-900/60 flex justify-between items-center">
                <div>
                  <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100">{w.name}</h5>
                  <p className="text-[10px] text-slate-400">Nodes count: {w.nodes.length} nodes • Edge associations: {w.edges.length}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[11px] font-mono text-slate-500 font-bold">Active</span>
                </div>
              </div>
            ))}
            {campaignWorkflows.length === 0 && (
              <div className="p-6 text-center text-xs text-slate-400">
                No custom visual workflows mapped specifically for this campaign yet. Enter the **Workflow Studio** tab to attach one.
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "Content" && (
        <div className="space-y-4">
          {campaignContents.map((asset) => (
            <div key={asset.id} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-750">
                <div>
                  <span className="text-[10px] uppercase font-mono font-extrabold text-indigo-500">{asset.type}</span>
                  <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100">{asset.name}</h5>
                </div>
                <span className="text-[11px] bg-slate-100 dark:bg-slate-700 px-1.5 text-slate-500 rounded font-mono font-semibold">
                  {asset.currentVersion} ({asset.status})
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-mono p-3 bg-slate-50 dark:bg-slate-900 border border-slate-150 rounded-xl leading-relaxed whitespace-pre-wrap">
                {asset.draftText}
              </p>
            </div>
          ))}
          {campaignContents.length === 0 && (
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl text-center text-xs text-slate-400 border">
              No articles or social drafts mapped specifically for this campaign room. Create one in Content Hub.
            </div>
          )}
        </div>
      )}

      {activeTab === "Approvals" && (
        <div className="space-y-3">
          {campaignApprovals.map((item) => (
            <div key={item.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-850 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-750 dark:text-slate-200">{item.name}</span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                  item.status === "Approved" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                }`}>
                  {item.status}
                </span>
              </div>
              <p className="text-[10px] text-slate-400">Requested by: {item.requester} • Submitted: {item.submittedAt}</p>
            </div>
          ))}
          {campaignApprovals.length === 0 && (
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl text-center text-xs text-slate-400 border">
              No active historical approvals recorded under this campaign.
            </div>
          )}
        </div>
      )}

      {activeTab === "Files" && (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold font-mono uppercase text-slate-400">Campaign Brand Assets ({mockFiles.length})</h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mockFiles.map((file, i) => (
              <div key={i} className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-xl flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate">{file.name}</p>
                  <p className="text-[10px] text-slate-400">Size: {file.size} • Uploaded by {file.uploadedBy}</p>
                </div>
                <button 
                  className="p-1 px-2 text-[10px] font-bold text-indigo-600 hover:bg-indigo-100 rounded-lg border border-indigo-100 shrink-0 font-sans flex items-center gap-1"
                  title="Simulate secure download"
                  onClick={() => alert(`Simulated secure file fetch: ${file.name}`)}
                >
                  <FileDown className="w-3 h-3" />
                  Fetch
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CREATE CAMPAIGN ROOM MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-display font-bold text-sm text-slate-850 dark:text-slate-100">Create Campaign Room Workspace</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleCreateCampaign} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[11px] uppercase font-mono font-semibold text-slate-400">Campaign Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ecoPR Phase 2 Sustainable Drive"
                  value={newCampaignName}
                  onChange={(e) => setNewCampaignName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase font-mono font-semibold text-slate-400">Client Company</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. EcoSustain Solutions"
                  value={newCampaignClient}
                  onChange={(e) => setNewCampaignClient(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] uppercase font-mono font-semibold text-slate-400">Allocated Budget ($)</label>
                  <input
                    type="number"
                    value={newCampaignBudget}
                    onChange={(e) => setNewCampaignBudget(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] uppercase font-mono font-semibold text-slate-400">Target Date</label>
                  <input
                    type="date"
                    value={newCampaignDeadline}
                    onChange={(e) => setNewCampaignDeadline(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] uppercase font-mono font-semibold text-slate-400">Strategic Brief</label>
                <textarea
                  rows={2}
                  placeholder="Describe target publications and public engagement rules..."
                  value={newCampaignBrief}
                  onChange={(e) => setNewCampaignBrief(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 dark:text-slate-100 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow mt-4 transition-all"
              >
                Assemble Campaign Workspace
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
