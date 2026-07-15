import React from "react";
import { 
  Settings, 
  User, 
  ShieldAlert, 
  Database, 
  SlidersHorizontal, 
  Sparkles, 
  ToggleLeft, 
  Moon, 
  KeyRound, 
  Network 
} from "lucide-react";

interface SettingsViewProps {
  currentRole: string;
  onRoleChange: (role: string) => void;
  adminMode: boolean;
  onToggleAdminMode: () => void;
}

export default function SettingsView({
  currentRole,
  onRoleChange,
  adminMode,
  onToggleAdminMode
}: SettingsViewProps) {
  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Settings layout box */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        
        {/* Header banner */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-750 bg-slate-50/50 dark:bg-slate-900/30 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-display text-slate-850 dark:text-slate-100">RelayHQ Administration & Control</h3>
            <p className="text-xs text-slate-450">Set identity states, toggles visual modes, or provision API services</p>
          </div>
        </div>

        {/* Configurations Body */}
        <div className="p-6 divide-y divide-slate-100 dark:divide-slate-750 space-y-6">
          
          {/* Section 1: Persona Impersonator and Simulation Mode */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 items-start">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-150 flex items-center gap-1.5 font-display">
                <User className="w-4 h-4 text-indigo-500" />
                Active Persona Simulation
              </h4>
              <p className="text-[11px] text-slate-400">Shift viewpoints instantaneously to witness specific collaborator experience</p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: "Operator", name: "Courtney Vance", desc: "Agency Operator Suite", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
                  { id: "Reporter", name: "Joanna Stern", desc: "Media Newsroom Pitching", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
                  { id: "Client", name: "Jennifer Vance", desc: "Premium Client VIP Portal", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150" }
                ].map((persona) => (
                  <button
                    key={persona.id}
                    id={`persona-selector-${persona.id.toLowerCase()}`}
                    type="button"
                    onClick={() => {
                      onRoleChange(persona.id);
                      alert(`Swapped active system state to: ${persona.name} (${persona.id})`);
                    }}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-28 hover:scale-101 hover:border-indigo-500/25 ${
                      currentRole === persona.id 
                        ? "border-indigo-600 bg-indigo-50/20 ring-2 ring-indigo-600" 
                        : "border-slate-200 dark:border-slate-750 bg-slate-50/30 dark:bg-slate-900/10"
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <img src={persona.avatar} alt="" className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200" />
                      {currentRole === persona.id && (
                        <span className="text-[9px] bg-indigo-600 text-white px-1.5 rounded font-mono font-bold uppercase">Active</span>
                      )}
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-850 dark:text-slate-100 block">{persona.name}</span>
                      <span className="text-[9px] text-slate-400 font-mono leading-none">{persona.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Administrative Overrides */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 items-center">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-150 flex items-center gap-1.5 font-display">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                Administrative Bypass Toggles
              </h4>
              <p className="text-[11px] text-slate-400">Force unlock all advanced campaign features regardless of role constraints</p>
            </div>

            <div className="md:col-span-2">
              <label 
                id="toggle-label-admin-mode"
                className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-900 border dark:border-slate-750 rounded-2xl cursor-pointer"
              >
                <div>
                  <span className="text-xs font-semibold text-slate-700 dark:text-zinc-250 block">Elevate to Owner State</span>
                  <span className="text-[10px] text-slate-400">Enables editing workflows, modifying budget allocations, and overriding approvals.</span>
                </div>
                <input
                  type="checkbox"
                  checked={adminMode}
                  onChange={onToggleAdminMode}
                  className="accent-indigo-600"
                />
              </label>
            </div>
          </div>

          {/* Section 3: API Credentials & Keys config */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 items-start">
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-150 flex items-center gap-1.5 font-display">
                <KeyRound className="w-4 h-4 text-purple-500" />
                API Connection Standby
              </h4>
              <p className="text-[11px] text-slate-400">Manage third-party integrations and secrets securely</p>
            </div>

            <div className="md:col-span-2 space-y-3.5">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Gemini Key Indicator</span>
                <input
                  type="text"
                  disabled
                  value="SYSTEM_INJECTED_API_KEY_ACTIVE"
                  className="w-full bg-slate-100 dark:bg-slate-900 border dark:border-slate-850 p-2 py-1.5 rounded-lg text-xs font-mono text-indigo-500 font-bold"
                />
                <span className="text-[9px] text-slate-450 block pt-0.5">The platform automatically loads pre-provisioned developer secrets securely from user env parameters.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
