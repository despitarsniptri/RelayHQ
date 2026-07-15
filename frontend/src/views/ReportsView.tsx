import React, { useState } from "react";
import { Campaign } from "../types";
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  Award, 
  HelpCircle, 
  CheckCircle, 
  Users, 
  Clock, 
  Sparkles,
  RefreshCw,
  FolderDot
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

interface ReportsViewProps {
  campaigns: Campaign[];
}

export default function ReportsView({ campaigns }: ReportsViewProps) {
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>("All");

  // Performance stats representation
  const performanceData = [
    { name: "Week 1", "Aether Labs Launch": 15, "ecoPR green campaign": 10, mentions: 4 },
    { name: "Week 2", "Aether Labs Launch": 35, "ecoPR green campaign": 18, mentions: 12 },
    { name: "Week 3", "Aether Labs Launch": 58, "ecoPR green campaign": 30, mentions: 24 },
    { name: "Week 4", "Aether Labs Launch": 80, "ecoPR green campaign": 45, mentions: 41 },
    { name: "Week 5", "Aether Labs Launch": 95, "ecoPR green campaign": 60, mentions: 58 }
  ];

  const coverageDistribution = [
    { name: "TechCrunch", value: 45, color: "#4f46e5" },
    { name: "VentureBeat", value: 25, color: "#06b6d4" },
    { name: "WIRED", value: 20, color: "#10b981" },
    { name: "Bloomberg", value: 10, color: "#f59e0b" }
  ];

  const operationalRadar = [
    { subject: "Media outreach Speed", A: 90, B: 75, fullMark: 100 },
    { subject: "Approval Turnaround", A: 85, B: 90, fullMark: 100 },
    { subject: "Content QA accuracy", A: 95, B: 85, fullMark: 100 },
    { subject: "Stakeholder comment sync", A: 80, B: 95, fullMark: 100 },
    { subject: "Announce Coverage CTR", A: 92, B: 70, fullMark: 100 }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top filter selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wide">Live Operational Intel</div>
            <select
              value={selectedCampaignId}
              onChange={(e) => setSelectedCampaignId(e.target.value)}
              className="text-sm font-bold bg-transparent outline-none pr-6 text-slate-850 dark:text-white cursor-pointer"
            >
              <option value="All">All Operations Combined</option>
              {campaigns.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={() => alert("Simulated reporting engine outputting CSV wire statistics.")}
          className="px-3.5 py-1.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
          <span>Update Data Feeds</span>
        </button>
      </div>

      {/* Grid status cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Active Pitch Efficiency", val: "94.2%", desc: "Direct response speed index", color: "text-emerald-500" },
          { label: "Press Mention Coverage", val: "186 Stories", desc: "Total certified story publications", color: "text-indigo-600 dark:text-indigo-400" },
          { label: "Client SLA satisfaction", val: "98.5%", desc: "Feedback survey approvals metric", color: "text-purple-500" },
          { label: "Task completion Ratio", val: "88.6%", desc: "Milestone timeline speed index", color: "text-amber-500" }
        ].map((card, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
            <span className="text-[9px] uppercase tracking-wider font-mono font-bold text-slate-400 block">{card.label}</span>
            <p className={`text-xl font-extrabold font-mono ${card.color}`}>{card.val}</p>
            <p className="text-[10px] text-zinc-400">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Graphs Charts grid layout (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Coverage performance chart (2 Columns wide) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100">Chronological Coverage & Mentions Ascent</h3>
            <p className="text-xs text-slate-450">Active campaign traction metrics across sequential 5-week tracking milestone increments</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Aether Labs Launch" stroke="#4f46e5" strokeWidth={3} activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="ecoPR green campaign" stroke="#10b981" strokeWidth={2.5} />
                <Line type="monotone" dataKey="mentions" stroke="#f59e0b" strokeWidth={2} strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Media distribution pie (1 Column wide) */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100">Outlet Share Distribution</h3>
            <p className="text-xs text-slate-450">Certified mention breakdown percentage by tier-1 publication channels</p>
          </div>

          <div className="h-44 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={coverageDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {coverageDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center label badge */}
            <div className="absolute text-center">
              <span className="text-lg font-extrabold font-mono text-indigo-650">100%</span>
              <p className="text-[9px] font-bold text-slate-400 uppercase font-mono leading-none pt-0.5">Coverage</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-slate-100 dark:border-slate-750">
            {coverageDistribution.map((outlet, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: outlet.color }}></span>
                <span className="text-slate-650 dark:text-slate-350 truncate">{outlet.name} ({outlet.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Operational Excellence Radar card (3 Columns wide or 1 column wide depending on grid) */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100">Efficiency Audit Standards</h3>
            <p className="text-xs text-slate-450">Comparing target capability SLA index (Blue) against team current reality (Green)</p>
          </div>

          <div className="h-60 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={operationalRadar}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" fontSize={10} tickLine={false} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={8} />
                <Radar name="Target SLA" dataKey="B" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.1} />
                <Radar name="Active Speed" dataKey="A" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Client KPI alignment feedback card */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-850 dark:text-slate-100">Agency Deliverable KPI Accomplishment</h3>
            <p className="text-xs text-slate-450">Active milestones completed vs backlog requirements allocated</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 border rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700 dark:text-zinc-250">Aether GenAI Global Launch</span>
                <span className="font-mono font-bold text-indigo-650">12/15 Steps Complete</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full rounded-full" style={{ width: "80%" }}></div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 border rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-700 dark:text-zinc-250">ecoPR green tech campaign</span>
                <span className="font-mono font-bold text-emerald-600">8/14 Steps Complete</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: "57%" }}></div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
