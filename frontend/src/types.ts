export enum AppView {
  Dashboard = "Dashboard",
  Campaigns = "Campaigns",
  Tasks = "Tasks",
  Workflows = "Workflows",
  Content = "Content",
  Media = "Media",
  Clients = "Clients",
  Calendar = "Calendar",
  Reports = "Reports",
  Settings = "Settings",
  Users = "Users",
  Roles = "Roles",
}

export enum TaskStatus {
  Todo = "Todo",
  InProgress = "In Progress",
  InReview = "In Review",
  Completed = "Completed",
}

export enum TaskPriority {
  Low = "Low",
  Medium = "Medium",
  High = "High",
  Critical = "Critical",
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface TaskComment {
  id: string;
  author: string;
  avatar?: string;
  text: string;
  timestamp: string;
}

export interface Task {
  id: string;
  campaignId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: {
    name: string;
    avatar: string;
    role: string;
  };
  dueDate: string;
  subtasks: Subtask[];
  dependencies: string[]; // Task IDs
  attachments: { name: string; size: string; url?: string }[];
  comments: TaskComment[];
  labels: string[];
}

export interface Campaign {
  id: string;
  name: string;
  client: string;
  progress: number;
  budget: {
    total: number;
    spent: number;
  };
  deadline: string;
  deliverables: string[];
  risks: {
    level: "Low" | "Medium" | "High";
    description: string;
  }[];
  team: {
    name: string;
    avatar: string;
    role: string;
  }[];
  activityFeed: {
    id: string;
    user: string;
    action: string;
    time: string;
  }[];
  healthScore: number; // 0-100
  status: "Planning" | "Active" | "Paused" | "Completed";
  brief: string;
}

export interface WorkflowNode {
  id: string;
  type: "Start" | "Task" | "Approval" | "Condition" | "Notification" | "Delay" | "Integration" | "End";
  label: string;
  status: "idle" | "running" | "completed" | "error";
  assignee?: string;
  config?: any;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  condition?: string;
}

export interface Workflow {
  id: string;
  name: string;
  campaignId: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  isActive: boolean;
}

export interface ApprovalItem {
  id: string;
  name: string;
  type: "Press Release" | "Social Assets" | "Media Plan" | "Client Pitch" | "Client Deliverables" | "Campaign Assets" | string;
  campaignName: string;
  requester: string;
  submittedAt: string;
  status: "Pending" | "Approved" | "Revision Requested" | "Rejected";
  history: {
    user: string;
    action: string;
    note?: string;
    time: string;
  }[];
  contentPreview: string; // Draft text / description
}

export interface ContentAsset {
  id: string;
  name: string;
  campaignId: string;
  type: "Press Release" | "Newsletter" | "Social Pitch" | "Blog Post";
  status: "Draft" | "Reviewing" | "Approved" | "Published";
  currentVersion: string;
  draftText: string;
  history: {
    version: string;
    author: string;
    timestamp: string;
    summary: string;
  }[];
}

export interface Journalist {
  id: string;
  name: string;
  outlet: string;
  category: "Tech" | "Business" | "Lifestyle" | "Entertainment" | "General Desk" | "Finance";
  email: string;
  relationshipScore: number; // 0-100
  lastContacted: string;
  coverageHistory: {
    title: string;
    url: string;
    sentiment: "Positive" | "Neutral" | "Negative";
    date: string;
  }[];
  outreachNotes: string;
}

export interface ClientProfile {
  id: string;
  name: string;
  company: string;
  logo: string;
  email: string;
  campaignIds: string[];
  feedbackList: {
    id: string;
    campaignName: string;
    text: string;
    date: string;
    status: "new" | "addressed";
  }[];
}

export interface ChatMessage {
  id: string;
  sender: {
    name: string;
    avatar: string;
    isClient?: boolean;
    role: string;
  };
  text: string;
  timestamp: string;
  reactions: { emoji: string; count: number; users: string[] }[];
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  campaignsCount: number;
  status: "Active" | "Inactive";
}

export interface Role {
  id: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
}
