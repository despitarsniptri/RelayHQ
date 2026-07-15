import React, { useState } from "react";
import { AppView } from "../types";
import { logout } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { 
  Bell, 
  Search, 
  Clock, 
  Sparkles, 
  AlertCircle,
  HelpCircle,
  UserCheck2,
  Crown,
  LogOut
} from "lucide-react";

interface HeaderProps {
  currentView: AppView;
  pendingApprovalsCount: number;
  activeCampaignsCount: number;
  isAdminMode: boolean; // agency workspace vs. client viewport
  onToggleAdmin: () => void;
  onOpenAssistant: () => void;
}

export default function Header({
  currentView,
  pendingApprovalsCount,
  activeCampaignsCount,
  isAdminMode,
  onToggleAdmin,
  onOpenAssistant
}: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const formattedTime = "June 21, 2026, 11:29 AM EST";
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="h-16 border-b flex items-center justify-between px-6 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 transition-colors duration-150">
      {/* Search / Section Info */}
      <div className="flex items-center gap-6">
        <div>
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 font-display flex items-center gap-2">
            {currentView === AppView.Users ? "Account Manage" : currentView}
            {currentView === AppView.Dashboard && (
              <span className="text-[11px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono px-2 py-0.5 rounded-full font-semibold border border-emerald-500/20 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Operations Live
              </span>
            )}
          </h2>
        </div>

        {/* Global Search Interface */}
        <div className="relative w-80 hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Search campaigns, journalists, or content drafts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all font-sans"
          />
        </div>
      </div>

      {/* Meta Indicators & Integrations */}
      <div className="flex items-center gap-4">
        {/* Live Clock */}
        <div className="hidden lg:flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
          <Clock className="w-3.5 h-3.5 text-indigo-500" />
          <span>June 21, 2026 UTC</span>
        </div>

        {/* Portal Portal Trigger */}
        <div className="flex items-center">
          <button 
            id="role-simulator-indicator"
            onClick={onToggleAdmin}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold shadow-sm transition-all duration-150 ${
              !isAdminMode 
                ? "bg-gradient-to-r from-amber-500/10 to-indigo-500/10 border-amber-500/30 text-amber-700 dark:text-amber-400 shadow-amber-500/5 ring-1 ring-amber-500/20"
                : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
            }`}
          >
            {!isAdminMode ? (
              <>
                <Crown className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span className="hidden sm:inline">Viewing as Client (Jennifer Vance)</span>
                <span className="sm:hidden">Client View</span>
              </>
            ) : (
              <>
                <UserCheck2 className="w-3.5 h-3.5 text-indigo-500" />
                <span className="hidden sm:inline">Agency Operations Mode</span>
                <span className="sm:hidden">Agency Ops</span>
              </>
            )}
          </button>
        </div>

        {/* Sparkles AI Shortcut Button */}
        <button
          id="btn-open-ai-sidekick"
          onClick={onOpenAssistant}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 hover:scale-103 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-200 animate-soft-pulse" />
          <span>Ask AI Desk</span>
        </button>
        <button id="btn-logout" onClick={handleLogout}
          className="
            flex
            items-center
            gap-1.5
            bg-rose-600
            hover:bg-rose-700
            hover:scale-103
            text-white
            px-3
            py-1.5
            rounded-lg
            text-xs
            font-semibold
            shadow
            focus:ring-2
            focus:ring-rose-500/20
            transition-all
            cursor-pointer
          "
        >
          <LogOut className="w-3.5 h-3.5 text-rose-200" />
          <span>Logout</span>
        </button>

        {/* Mini alerts */}
        <div className="relative">
          <button 
            className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 dark:text-slate-400 transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
          </button>
          {pendingApprovalsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] text-white flex items-center justify-center font-bold">
              {pendingApprovalsCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
