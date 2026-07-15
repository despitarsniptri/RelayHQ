import React, { useState } from "react";
import { 
  Campaign, 
  Task, 
  Workflow, 
  ApprovalItem, 
  ContentAsset, 
  Journalist, 
  ClientProfile, 
  ChatMessage, 
  TaskStatus, 
  TaskPriority,
  AppView,
  SystemUser
} from "../types";
import { 
  INITIAL_CAMPAIGNS, 
  INITIAL_TASKS, 
  INITIAL_WORKFLOWS, 
  INITIAL_APPROVALS, 
  INITIAL_CONTENT, 
  INITIAL_MEDIA, 
  INITIAL_CLIENTS, 
  INITIAL_CHAT,
  INITIAL_USERS
} from "../data";

import { useEffect } from "react";
import api from "../api/client";

// Sub-component views imports
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import AIAssistant from "../components/AIAssistant";
import DashboardView from "../views/DashboardView";
import CampaignRoomView from "../views/CampaignRoomView";
import TaskView from "../views/TaskView";
import WorkflowView from "../views/WorkflowView";
import ApprovalView from "../views/ApprovalView";
import ContentHubView from "../views/ContentHubView";
import MediaView from "../views/MediaView";
import ClientPortalView from "../views/ClientPortalView";
import CalendarView from "../views/CalendarView";
import ReportsView from "../views/ReportsView";
import SettingsView from "../views/SettingsView";
import UsersView from "../views/UsersView";
import RolesView from "../views/RolesView";

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<AppView>(AppView.Dashboard);

  const [activeCampaignId, setActiveCampaignId] = useState<string>("c-1");

  // Core Data State Managers
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [workflows, setWorkflows] = useState<Workflow[]>(INITIAL_WORKFLOWS);
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS);
  const [contents, setContents] = useState<ContentAsset[]>(INITIAL_CONTENT);
  const [media, setMedia] = useState<Journalist[]>(INITIAL_MEDIA);
  const [clients, setClients] = useState<ClientProfile[]>(INITIAL_CLIENTS);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [users, setUsers] = useState<SystemUser[]>(INITIAL_USERS);

  // Administrative State / Client simulation flags
  const [currentRole, setCurrentRole] = useState<string>("Operator"); // "Operator" | "Reporter" | "Client"
  const [adminMode, setAdminMode] = useState<boolean>(true);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Quick state transitions triggers
  const handleSelectCampaign = (campaignId: string) => {
    setActiveCampaignId(campaignId);
    setCurrentView("Campaigns");
  };

  const handleRoleChange = (role: string) => {
    setCurrentRole(role);
    if (role === "Client") {
      setCurrentView("Clients");
    } else {
      setCurrentView("Dashboard");
    }
  };

  // ----------------------------------------------------
  // DATA OPERATIONS ACTIONS
  // ----------------------------------------------------

  // Tasks actions
  const handleAddTask = (newTask: Task) => {
    setTasks([newTask, ...tasks]);
  };

  const handleUpdateTaskStatus = (id: string, nextStatus: TaskStatus) => {
    const nextTasks = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, status: nextStatus };
      }
      return t;
    });
    setTasks(nextTasks);
  };

  const handleUpdateTaskSubtasks = (id: string, nextSubtasks: any[]) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, subtasks: nextSubtasks } : t));
  };

  const handleAddTaskComment = (taskId: string, text: string) => {
    const target = tasks.find(t => t.id === taskId);
    if (!target) return;
    const nextComment = {
      id: `comm-dyn-${Date.now()}`,
      author: currentRole === "Client" ? "Jennifer Vance (Client)" : "Courtney Vance (Operator)",
      text,
      timestamp: new Date().toISOString()
    };
    setTasks(tasks.map(t => t.id === taskId ? { ...t, comments: [...t.comments, nextComment] } : t));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  // Campaign additions
  const handleAddCampaign = (newCampaign: Campaign) => {
    setCampaigns([...campaigns, newCampaign]);
    setActiveCampaignId(newCampaign.id);
  };

  // Workflow designers
  const handleAddWorkflow = (newW: Workflow) => {
    setWorkflows([...workflows, newW]);
  };

  const handleUpdateWorkflow = (updatedW: Workflow) => {
    setWorkflows(workflows.map((w) => (w.id === updatedW.id ? updatedW : w)));
  };

  // Verification approvals actions
  const handleApproveReject = (id: string, outcome: "Approved" | "Rejected" | "Revision Requested") => {
    const list = approvals.map((app) => {
      if (app.id === id) {
        const auditLog = {
          user: currentRole === "Client" ? "Jennifer Vance" : "Courtney Vance",
          action: `${outcome} deliverable blueprint`,
          time: "Just now",
          note: outcome === "Revision Requested" ? "Please restructure section 3 quotes alignment." : "Clear release confirmed."
        };
        return {
          ...app,
          status: outcome,
          history: [auditLog, ...app.history]
        };
      }
      return app;
    });
    setApprovals(list);
  };

  // Client comment / feedback addition
  const handlePostClientComment = (text: string) => {
    const list = clients.map((cl, idx) => {
      if (idx === 0) { // Jennifer Vance (Aether Labs Client VIP)
        const nextFeedback = {
          id: `fb-dyn-${Date.now()}`,
          campaignName: "Aether GenAI Global Launch",
          text,
          date: "Just now",
          status: "new" as const
        };
        return {
          ...cl,
          feedbackList: [nextFeedback, ...cl.feedbackList]
        };
      }
      return cl;
    });
    setClients(list);
  };

  // Slack Chat simulators action channels
  const handleSendChatMessage = (text: string) => {
    const nextMsg: ChatMessage = {
      id: `msg-dyn-${Date.now()}`,
      sender: {
        name: currentRole === "Client" ? "Jennifer Vance" : "Courtney Vance",
        avatar: currentRole === "Client" 
          ? "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150" 
          : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        role: currentRole === "Client" ? "Aether Labs CEO (Client)" : "Operations Lead",
        isClient: currentRole === "Client"
      },
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      reactions: []
    };
    setChatMessages([...chatMessages, nextMsg]);
  };

  const handleAddReaction = (messageId: string, emoji: string) => {
    const nextList = chatMessages.map((msg) => {
      if (msg.id === messageId) {
        // Toggle/append reaction logic
        const existing = msg.reactions.find(r => r.emoji === emoji);
        if (existing) {
          return {
            ...msg,
            reactions: msg.reactions.map(r => r.emoji === emoji ? { ...r, count: r.count + 1 } : r)
          };
        } else {
          return {
            ...msg,
            reactions: [...msg.reactions, { emoji, count: 1, users: ["Courtney Vance"] }]
          };
        }
      }
      return msg;
    });
    setChatMessages(nextList);
  };

  // Content Asset Hub modifiers
  const handleAddContent = (asset: ContentAsset) => {
    setContents([...contents, asset]);
  };

  const handleUpdateContentText = (id: string, text: string, versionHistory?: any[]) => {
    setContents(contents.map((c) => {
      if (c.id === id) {
        return {
          ...c,
          draftText: text,
          currentVersion: versionHistory ? versionHistory[0]?.version : c.currentVersion,
          history: versionHistory || c.history
        };
      }
      return c;
    }));
  };

  // Media contacts builder
  const handleAddJournalist = (j: Journalist) => {
    setMedia([j, ...media]);
  };

  // User Actions CRUD operations
  const handleAddUser = (newUser: SystemUser) => {
    setUsers([newUser, ...users]);
  };

  const handleUpdateUser = (updatedUser: SystemUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-slate-50 dark:bg-slate-900 border-slate-200 text-slate-800 dark:text-slate-100 min-h-screen text-sans antialiased flex flex-col md:flex-row">
        
        {/* Nav Sidebar Section */}
        <Sidebar 
          currentView={currentView}
          onViewChange={(v: AppView) => setCurrentView(v)}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          isAdmin={adminMode}
          onToggleAdmin={() => setAdminMode(!adminMode)}
        />

        {/* Content Panel Frame (Takes remaining space) */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Header element */}
          <Header 
            currentView={currentView}
            pendingApprovalsCount={approvals.filter(a => a.status === "Pending").length}
            activeCampaignsCount={campaigns.filter(c => c.status === "Active").length}
            isAdminMode={adminMode}
            onToggleAdmin={() => setAdminMode(!adminMode)}
            onOpenAssistant={() => setIsAIPanelOpen(true)}
          />

          {/* Core workspace chassis view */}
          <main className="p-4 md:p-6 flex-1 space-y-6 overflow-y-auto max-w-[1700px] w-full mx-auto">
            
            {/* Conditional View Router */}
            {currentView === AppView.Dashboard && (
              <DashboardView 
                campaigns={campaigns}
                tasks={tasks}
                approvals={approvals}
                onNavigate={(view: AppView, targetId?: string) => {
                  setCurrentView(view);
                  if (targetId) setActiveCampaignId(targetId);
                }}
                onApproveReject={(id, newStatus) => handleApproveReject(id, newStatus)}
                onOpenAssistant={() => setIsAIPanelOpen(true)}
              />
            )}

            {currentView === AppView.Campaigns && (
              <CampaignRoomView 
                campaigns={campaigns}
                tasks={tasks}
                workflows={workflows}
                approvals={approvals}
                contents={contents}
                media={media}
                onAddCampaign={handleAddCampaign}
                onUpdateCampaignProgress={(id, progress) => {
                  setCampaigns(campaigns.map(c => c.id === id ? { ...c, progress } : c));
                }}
              />
            )}

            {currentView === AppView.Tasks && (
              <TaskView 
                tasks={tasks}
                campaigns={campaigns}
                onAddTask={handleAddTask}
                onUpdateTaskStatus={handleUpdateTaskStatus}
                onUpdateTaskSubtasks={handleUpdateTaskSubtasks}
                onAddComment={handleAddTaskComment}
                onDeleteTask={handleDeleteTask}
              />
            )}

            {currentView === AppView.Workflows && (
              <WorkflowView 
                workflows={workflows}
                campaigns={campaigns}
                onAddWorkflow={handleAddWorkflow}
                onUpdateWorkflow={handleUpdateWorkflow}
              />
            )}

            {currentView === AppView.Content && (
              <ContentHubView 
                contents={contents}
                campaigns={campaigns}
                onAddContent={handleAddContent}
                onUpdateContent={handleUpdateContentText}
              />
            )}

            {currentView === AppView.Media && (
              <MediaView 
                media={media}
                onAddJournalist={handleAddJournalist}
              />
            )}

            {currentView === AppView.Clients && (
              <ClientPortalView 
                campaigns={campaigns}
                approvals={approvals}
                clients={clients}
                onApproveReject={handleApproveReject}
                onPostClientComment={handlePostClientComment}
              />
            )}

            {currentView === AppView.Calendar && (
              <CalendarView 
                campaigns={campaigns}
              />
            )}

            {currentView === AppView.Reports && (
              <ReportsView 
                campaigns={campaigns}
              />
            )}

            {currentView === AppView.Users && (
              <UsersView 
                users={users}
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
              />
            )}
            {currentView === AppView.Roles && (
              <RolesView/>
            )}

            {currentView === AppView.Settings && (
              <SettingsView 
                currentRole={currentRole}
                onRoleChange={handleRoleChange}
                adminMode={adminMode}
                onToggleAdminMode={() => setAdminMode(!adminMode)}
              />
            )}

          </main>
        </div>

        {/* AI Co-Pilot Slide-over Panel (Handles server side Gemini API calls) */}
        {isAIPanelOpen && (
          <AIAssistant 
            isOpen={true}
            onClose={() => setIsAIPanelOpen(false)}
            selectedCampaignName={campaigns.find(c => c.id === activeCampaignId)?.name}
          />
        )}

      </div>
    </div>
  );
}
