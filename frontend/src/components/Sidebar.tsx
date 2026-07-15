import React, { useState, useEffect } from "react";
import { 
  AppView, 
} from "../types";
import { 
  LayoutDashboard, FolderGit2, CheckSquare, GitBranch, FileText, Users2, ShieldAlert, CalendarRange, BarChart3, Settings, 
  Sparkles, Layers, Moon, Sun, Crown, ChevronDown, ChevronRight, ShieldUser, User, Users, UserStar
} from "lucide-react";

// 1. Definition structure for multi-level menus
interface MenuItem {
  view?: AppView;
  id?: string;
  label: string;
  icon: React.ComponentType<any>;
  badge?: string;
  children?: MenuItem[];
}

interface SidebarProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  isAdmin: boolean;
  onToggleAdmin: () => void;
}

export default function Sidebar({
  currentView,
  onViewChange,
  darkMode,
  onToggleDarkMode,
  isAdmin,
  onToggleAdmin
}: SidebarProps) {
  // 2. Multilevel Nested Menu Groups
  const menuGroups: MenuItem[] = [
    {
      view: AppView.Dashboard,
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      id: "ops",
      label: "Campaign Ops",
      icon: FolderGit2,
      children: [
        {
          id: "campaign-sub",
          label: "Strategic Rooms",
          icon: FolderGit2,
          children: [
            { view: AppView.Campaigns, label: "Campaign Room", icon: FolderGit2 },
            { view: AppView.Workflows, label: "Workflow Studio", icon: GitBranch, badge: "visual" },
          ]
        },
      ]
    },
    {
      id: "editorial",
      label: "Media & Editorial",
      icon: FileText,
      children: [
        { view: AppView.Tasks, label: "Task Board", icon: CheckSquare },
        {
          id: "hub-sub",
          label: "Content Studio",
          icon: FileText,
          children: [
            { view: AppView.Content, label: "Content Hub", icon: FileText },
            { view: AppView.Media, label: "Media Relations", icon: Users2 },
          ]
        }
      ]
    },
    {
      id: "crm",
      label: "CRM & Analytics",
      icon: Users2,
      children: [
        { view: AppView.Clients, label: "Client CRM", icon: Crown },
        { view: AppView.Calendar, label: "Calendar", icon: CalendarRange },
        { view: AppView.Reports, label: "Reports & KPIs", icon: BarChart3 },
      ]
    },
    {
      id: "account",
      label: "Account Manage",
      icon: ShieldUser,
      children: [
        { view: AppView.Users, label: "User", icon: Users },
        { view: AppView.Roles, label: "Role", icon: UserStar },
      ]
    },
    {
      view: AppView.Settings,
      label: "Settings",
      icon: Settings,
    }
  ];

  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({
    // ops: true, // Auto open levels
    // "campaign-sub": true,
  });

  // Helper check if a menu item or any of its nested children are active
  const isItemActive = (item: MenuItem): boolean => {
    if (item.view === currentView) return true;
    if (item.children) {
      return item.children.some(child => isItemActive(child));
    }
    return false;
  };

  // 3. Auto expand parent groups recursively when active view shifts
  useEffect(() => {
    const expandActiveParents = (items: MenuItem[]) => {
      let found = false;
      for (const item of items) {
        if (item.view === currentView) {
          found = true;
        } else if (item.children) {
          const childActive = expandActiveParents(item.children);
          if (childActive && item.id) {
            setOpenSubMenus((prev) => ({ ...prev, [item.id!]: true }));
            found = true;
          }
        }
      }
      return found;
    };
    expandActiveParents(menuGroups);
  }, [currentView]);

  const toggleSubMenu = (groupId: string) => {
    setOpenSubMenus((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  return (
    <aside id="sidebar-navigation" className="w-64 border-r flex flex-col justify-between h-full select-none bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-800">
      <div>
        {/* Brand Header */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
          </div>
          <div>
            <h1 className="font-sans font-bold text-lg leading-none tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              RelayHQ
              <span className="text-[10px] bg-indigo-50 dark:bg-slate-800 font-mono text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded font-medium">OPS</span>
            </h1>
            <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium font-sans">PR Operating System</p>
          </div>
        </div>

        {/* View Switchers */}
        <div className="px-4 py-6">
          <p className="text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-slate-500 px-3 mb-3">Core Workspace</p>
          <nav className="space-y-2">
            {menuGroups.map((group, idx) => (
              <SidebarItemComponent 
                key={group.id || group.view || idx} 
                item={group} 
                depth={0} 
                currentView={currentView}
                onViewChange={onViewChange}
                openSubMenus={openSubMenus}
                toggleSubMenu={toggleSubMenu}
                isItemActive={isItemActive}
              />
            ))}
          </nav>
        </div>
      </div>

      {/* Footer controls & Profile */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
        {/* Quick Toggles */}
        <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-900/60 p-1.5 rounded-lg border border-slate-150 dark:border-slate-800">
          <button 
            id="btn-toggle-theme"
            onClick={onToggleDarkMode} 
            className="flex items-center justify-center gap-1.5 py-1 px-2 rounded text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/50 shadow-sm border border-transparent hover:border-slate-100 dark:hover:border-slate-800 transition-all"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-indigo-500" />}
            <span className="text-[11px]">{darkMode ? "Light" : "Dark"}</span>
          </button>

          <button 
            id="btn-toggle-portal"
            onClick={onToggleAdmin}
            className={`flex items-center justify-center gap-1.5 py-1 px-2 rounded text-xs font-medium transition-all ${
              !isAdmin ? "bg-amber-50 dark:bg-amber-950/30 text-amber-750 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/50"
            }`}
            title="Toggle client review simulator portal"
          >
            <Crown className={`w-3.5 h-3.5 ${!isAdmin ? "text-amber-600 dark:text-amber-400" : ""}`} />
            <span className="text-[11px]">{!isAdmin ? "Portal On" : "Portal Off"}</span>
          </button>
        </div>

        {/* User Card */}
        <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-150 dark:border-slate-800">
          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" 
            alt="User profile" 
            className="w-8 h-8 rounded-full object-cover" 
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-800 dark:text-white truncate">Courtney Vance</p>
            <p className="text-[10px] text-indigo-600 dark:text-indigo-400 leading-none truncate font-semibold">Operations Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

// 5. Separated Recursive Item Component for perfect multilevel rendering
interface SidebarItemComponentProps {
  item: MenuItem;
  depth: number;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  openSubMenus: Record<string, boolean>;
  toggleSubMenu: (groupId: string) => void;
  isItemActive: (item: MenuItem) => boolean;
}

const SidebarItemComponent: React.FC<SidebarItemComponentProps> = ({
  item,
  depth = 0,
  currentView,
  onViewChange,
  openSubMenus,
  toggleSubMenu,
  isItemActive,
}) => {
  const IconComponent = item.icon;
  const hasChildren = !!item.children && item.children.length > 0;
  const isActive = isItemActive(item);

  // Padding dynamic matches the depth level (nested indented look)
  const paddingLeftClass = depth === 0 
    ? "pl-3" 
    : depth === 1 
      ? "pl-6" 
      : depth === 2 
        ? "pl-9" 
        : "pl-12";

  if (!hasChildren) {
    const isSelected = currentView === item.view;
    return (
      <button
        id={item.view ? `nav-item-${item.view.toLowerCase()}` : undefined}
        onClick={() => item.view && onViewChange(item.view)}
        className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs transition-all duration-150 text-left font-medium group cursor-pointer ${paddingLeftClass} ${
          isSelected
            ? "bg-indigo-50/80 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-medium"
            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900/60"
        }`}
      >
        <IconComponent className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-105 ${isSelected ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`} />
        <span>{item.label}</span>
        {item.badge && (
          <span className="ml-auto text-[8px] bg-indigo-50 dark:bg-indigo-950/50 text-indigo-500 dark:text-indigo-400 font-mono px-1 rounded-sm leading-none py-0.5">{item.badge}</span>
        )}
      </button>
    );
  }

  const isOpen = !!openSubMenus[item.id || ""];

  return (
    <div className="space-y-1">
      <button
        onClick={() => item.id && toggleSubMenu(item.id)}
        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs transition-all duration-150 text-left font-medium cursor-pointer ${paddingLeftClass} ${
          isActive 
            ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/20 dark:bg-indigo-950/10" 
            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-900/40"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <IconComponent className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`} />
          <span className={depth === 0 ? `text-[10px] uppercase font-mono tracking-wider ${isActive ? "text-indigo-600 dark:text-indigo-400 font-semibold" : "text-slate-400 dark:text-slate-500"}` : "text-xs font-medium"}>{item.label}</span>
        </div>
        {isOpen ? (
          <ChevronDown className={`w-3.5 h-3.5 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`} />
        ) : (
          <ChevronRight className={`w-3.5 h-3.5 ${isActive ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`} />
        )}
      </button>

      {isOpen && (
        <div className="space-y-1 border-l border-slate-100 dark:border-slate-800/80 ml-5 py-0.5">
          {item.children!.map((child, idx) => (
            <SidebarItemComponent
              key={child.id || child.view || idx}
              item={child}
              depth={depth + 1}
              currentView={currentView}
              onViewChange={onViewChange}
              openSubMenus={openSubMenus}
              toggleSubMenu={toggleSubMenu}
              isItemActive={isItemActive}
            />
          ))}
        </div>
      )}
    </div>
  );
};
