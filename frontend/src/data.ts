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
  SystemUser
} from "./types";

export const INITIAL_CAMPAIGNS: Campaign[] = [
  {
    id: "c-1",
    name: "Aether GenAI Global Launch",
    client: "Aether Tech Labs",
    progress: 68,
    budget: {
      total: 120000,
      spent: 85000,
    },
    deadline: "2026-07-15",
    deliverables: ["TechCrunch Exclusive Interview", "Global Press Release Distribution", "Product Hunt Campaign Coordination", "Influencer Review Kits"],
    risks: [
      { level: "Medium", description: "Heavy review backlog at mainstream outlets during WWDC week." },
      { level: "Low", description: "Visual asset delays from product design team." }
    ],
    team: [
      { name: "Sarah Jenkins", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", role: "V.P. Media Strategy" },
      { name: "Marcus Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", role: "PR Outreach Specialist" },
      { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", role: "Content Director" }
    ],
    activityFeed: [
      { id: "act-1", user: "Sarah Jenkins", action: "secured draft confirmation with TechCrunch senior editor", time: "2 hours ago" },
      { id: "act-2", user: "Marcus Chen", action: "outreached to 25 target SaaS journalists", time: "5 hours ago" },
      { id: "act-3", user: "Elena Rostova", action: "pushed Press Release Draft V2 to Approval Center", time: "1 day ago" }
    ],
    healthScore: 92,
    status: "Active",
    brief: "Aether Labs is launching its flagship developer tool, GenAI Studio, built on cutting-edge agentic workflows. Our campaign objective is high-authority tech sector dominant visibility."
  },
  {
    id: "c-2",
    name: "EcoSustain Green Drive",
    client: "EcoSustain Solutions",
    progress: 35,
    budget: {
      total: 45000,
      spent: 12000,
    },
    deadline: "2026-08-30",
    deliverables: ["Wired Green Feature Story", "Sustainable Tech Podcast Tour", "ESG Impact Report PR Hub"],
    risks: [
      { level: "High", description: "Competitor launching a similar ESG certification tool early July." }
    ],
    team: [
      { name: "Marcus Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", role: "Account Director" },
      { name: "Dave Miller", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", role: "Environmental Writer" }
    ],
    activityFeed: [
      { id: "act-4", user: "Dave Miller", action: "completed ESG Report introduction sheet", time: "10 hours ago" }
    ],
    healthScore: 78,
    status: "Active",
    brief: "EcoSustain Solutions is releasing a groundbreaking modular bioreactor. The campaign targets environmental journals, policy analysts, and clean energy podcasts."
  },
  {
    id: "c-3",
    name: "Apex Gaming Championship",
    client: "Apex Interactive",
    progress: 95,
    budget: {
      total: 250000,
      spent: 242000,
    },
    deadline: "2026-06-25",
    deliverables: ["Esports World Broadcast Pitch", "Twitch Frontpage Banner PR Partnership", "Press Arena Setup"],
    risks: [],
    team: [
      { name: "Sarah Jenkins", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", role: "V.P. Media Strategy" },
      { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", role: "Gaming Desk Outreach" }
    ],
    activityFeed: [
      { id: "act-5", user: "Sarah Jenkins", action: "finalized broadcast license release", time: "20 mins ago" }
    ],
    healthScore: 98,
    status: "Completed",
    brief: "Apex Interactive is celebrating the conclusion of their premier tier esports bracket. Our work leverages global live sports desks and gaming journalists."
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: "t-1",
    campaignId: "c-1",
    title: "Draft Aether Launch Press Release",
    description: "Write custom initial draft showcasing Aether's proprietary LLM fine-tuning performance. Reference the open source benchmarking metrics.",
    status: TaskStatus.Completed,
    priority: TaskPriority.High,
    assignee: {
      name: "Elena Rostova",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      role: "Content Director"
    },
    dueDate: "2026-06-18",
    subtasks: [
      { id: "sub-1", title: "Extract benchmark performance numbers", completed: true },
      { id: "sub-2", title: "Write key product differentiators section", completed: true },
      { id: "sub-3", title: "Gather CEO launch quotes", completed: true }
    ],
    dependencies: [],
    attachments: [
      { name: "Aether_Benchmark_Report.pdf", size: "1.4 MB" }
    ],
    comments: [
      { id: "comm-1", author: "Sarah Jenkins", text: "Looks great Elena! Sent to Aether team for approval.", timestamp: "2026-06-18T14:30:00Z" }
    ],
    labels: ["Writing", "Press Release", "Launch"]
  },
  {
    id: "t-2",
    campaignId: "c-1",
    title: "Secure TechCrunch Exclusive Pitch Slot",
    description: "Coordinate with Alex Wilhelm or senior enterprise reporter for the embargoed announcement. Embargo: July 15, 8:00 AM EST.",
    status: TaskStatus.InProgress,
    priority: TaskPriority.Critical,
    assignee: {
      name: "Sarah Jenkins",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      role: "V.P. Media Strategy"
    },
    dueDate: "2026-06-25",
    subtasks: [
      { id: "sub-4", title: "Draft custom email pitch framing", completed: true },
      { id: "sub-5", title: "Gather founders availability schedules", completed: false },
      { id: "sub-6", title: "Conduct dry run launch demo", completed: false }
    ],
    dependencies: ["t-1"],
    attachments: [],
    comments: [
      { id: "comm-2", author: "Marcus Chen", text: "Alex prefers direct product videos. Let's attach a loom link.", timestamp: "2026-06-20T09:15:00Z" }
    ],
    labels: ["Outreach", "Exclusive"]
  },
  {
    id: "t-3",
    campaignId: "c-1",
    title: "Produce Visual Media Launch Kit Asset Pack",
    description: "Design high-res product mockups, team portraits, founder bio shots, headshots, and system architecture diagrams for resource pages.",
    status: TaskStatus.Todo,
    priority: TaskPriority.Medium,
    assignee: {
      name: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      role: "Asset Lead"
    },
    dueDate: "2026-07-02",
    subtasks: [
      { id: "sub-7", title: "Design high-res clean UI mockups", completed: false },
      { id: "sub-8", title: "Export brand logo SVG formats", completed: false }
    ],
    dependencies: [],
    attachments: [],
    comments: [],
    labels: ["Assets", "Design"]
  },
  {
    id: "t-4",
    campaignId: "c-2",
    title: "Compile Bio-Reactor Target Podcast List",
    description: "Identify top 20 sustainability, climatetech, and ESG-oriented podcasts with over 10K downloads per episode.",
    status: TaskStatus.InProgress,
    priority: TaskPriority.Medium,
    assignee: {
      name: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      role: "Account Coordinator"
    },
    dueDate: "2026-06-28",
    subtasks: [
      { id: "sub-9", title: "Query media database for sustainability tags", completed: true },
      { id: "sub-10", title: "Verify latest episode dates", completed: false }
    ],
    dependencies: [],
    attachments: [],
    comments: [],
    labels: ["Outreach", "Podcast"]
  },
  {
    id: "t-5",
    campaignId: "c-2",
    title: "Draft Sustainability ESG White Paper PR Plan",
    description: "Structure outreach targets, write high-authority talking points, and draft template emails for policy and tech outlets.",
    status: TaskStatus.Todo,
    priority: TaskPriority.High,
    assignee: {
      name: "Dave Miller",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      role: "Environmental Writer"
    },
    dueDate: "2026-07-10",
    subtasks: [],
    dependencies: [],
    attachments: [],
    comments: [],
    labels: ["Strategy", "Writing"]
  }
];

export const INITIAL_WORKFLOWS: Workflow[] = [
  {
    id: "w-1",
    name: "Strategic Press Release Approval",
    campaignId: "c-1",
    nodes: [
      { id: "node-1", type: "Start", label: "Workflow Triggered", status: "completed", position: { x: 50, y: 150 } },
      { id: "node-2", type: "Task", label: "Draft Press Release Content", status: "completed", assignee: "Elena Rostova", position: { x: 250, y: 150 } },
      { id: "node-3", type: "Approval", label: "PR Director Peer Review", status: "completed", assignee: "Sarah Jenkins", position: { x: 450, y: 150 } },
      { id: "node-4", type: "Approval", label: "Client Executive Sign-off", status: "running", assignee: "Aether CEO", position: { x: 650, y: 150 } },
      { id: "node-5", type: "Condition", label: "Approve or Revision?", status: "idle", position: { x: 850, y: 150 } },
      { id: "node-6", type: "Notification", label: "Slack and Wire Alert", status: "idle", position: { x: 1050, y: 50 } },
      { id: "node-7", type: "Integration", label: "Distribute via BusinessWire", status: "idle", position: { x: 1250, y: 150 } },
      { id: "node-8", type: "End", label: "Archive & Monitor Coverage", status: "idle", position: { x: 1450, y: 150 } }
    ],
    edges: [
      { id: "e-1", source: "node-1", target: "node-2" },
      { id: "e-2", source: "node-2", target: "node-3" },
      { id: "e-3", source: "node-3", target: "node-4" },
      { id: "e-4", source: "node-4", target: "node-5" },
      { id: "e-5", source: "node-5", target: "node-6", condition: "Yes" },
      { id: "e-6", source: "node-5", target: "node-2", condition: "Requires Revision" },
      { id: "e-7", source: "node-6", target: "node-7" },
      { id: "e-8", source: "node-7", target: "node-8" }
    ],
    isActive: true
  },
  {
    id: "w-2",
    name: "Crisis Media Communication Routine",
    campaignId: "c-2",
    nodes: [
      { id: "node-201", type: "Start", label: "Inbound Crisis Flagged", status: "completed", position: { x: 50, y: 150 } },
      { id: "node-202", type: "Task", label: "Consult Legal & Policy Officers", status: "completed", position: { x: 250, y: 150 } },
      { id: "node-203", type: "Task", label: "Compose Safe Press Briefing", status: "idle", position: { x: 450, y: 150 } },
      { id: "node-204", type: "Approval", label: "Corporate V.P. Sign-off", status: "idle", position: { x: 650, y: 150 } },
      { id: "node-205", type: "Notification", label: "Ping Stakeholders via SMS/Email", status: "idle", position: { x: 850, y: 150 } },
      { id: "node-206", type: "End", label: "Resolve Alert Ticketing", status: "idle", position: { x: 1050, y: 150 } }
    ],
    edges: [
      { id: "e2-1", source: "node-201", target: "node-202" },
      { id: "e2-2", source: "node-202", target: "node-203" },
      { id: "e2-3", source: "node-203", target: "node-204" },
      { id: "e2-4", source: "node-204", target: "node-205" },
      { id: "e2-5", source: "node-205", target: "node-206" }
    ],
    isActive: false
  }
];

export const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: "ap-1",
    name: "Aether GenAI Launch Press Release Draft v2",
    type: "Press Release",
    campaignName: "Aether GenAI Global Launch",
    requester: "Elena Rostova",
    submittedAt: "2026-06-20T11:45:00Z",
    status: "Pending",
    history: [
      { user: "Elena Rostova", action: "Submitted PR for Executive Sign-off", time: "1 day ago" }
    ],
    contentPreview: `**AETHER LABS UNVEILS GENERATIVE AI ENGINE TO AUTOMATE ENTERPRISE AGENT WORKFLOWS**

June 21, 2026 -- San Francisco, CA -- Aether Labs today announced the public beta of GenAI Studio, the enterprise’s first multi-agent orchestration framework capable of executing cross-functional development cycles.

"Our benchmark results show a 4.2x reduction in pipeline configuration errors," said Dr. Jennifer Vance, CEO of Aether Labs. "We are moving away from passive chatbots toward autonomous pipelines that actively solve issues."`
  },
  {
    id: "ap-2",
    name: "Tech Crunch Launch Pitch Deck Video",
    type: "Client Deliverables",
    campaignName: "Aether GenAI Global Launch",
    requester: "Sarah Jenkins",
    submittedAt: "2026-06-19T08:00:00Z",
    status: "Approved",
    history: [
      { user: "Sarah Jenkins", action: "Uploaded dry run screencast video", time: "2 days ago" },
      { user: "Jennifer Vance (Aether)", action: "Approved layout and bio citations", time: "1 day ago" }
    ],
    contentPreview: "Asset Link: https://relayhq.io/drive/aether/video_draft_final.mp4 -- Review Checklist: Foundational slides cover seed figures, architecture diagrams have high-contrast text, speaker profiles have high res PNGs."
  },
  {
    id: "ap-3",
    name: "Sustainable Tech Podcast Guide Outreach",
    type: "Campaign Assets",
    campaignName: "EcoSustain Green Drive",
    requester: "Dave Miller",
    submittedAt: "2026-06-21T01:30:00Z",
    status: "Pending",
    history: [
      { user: "Dave Miller", action: "Suggested podcast email sequence template", time: "3 hours ago" }
    ],
    contentPreview: `Subject: Re-inventing the Circular Bio-Economy: Modular Bioreactors

Hey [Host Name],
I loved your recent episode on clean hydrogen. I am pitching Dr. Carter from EcoSustain, who has just engineered a deployable bio-reactor that scales local waste reprocessing by 80%. Would love to discuss an episode booking.`
  }
];

export const INITIAL_CONTENT: ContentAsset[] = [
  {
    id: "ct-1",
    name: "Aether Developer Studio Press Release Draft",
    campaignId: "c-1",
    type: "Press Release",
    status: "Reviewing",
    currentVersion: "v2.0",
    draftText: `FOR IMMEDIATE RELEASE

Aether Tech Labs Introduces GenAI Creator Suite: A breakthrough API endpoint to power self-monitoring code repair tasks in enterprise applications. Built with robust safety guards.`,
    history: [
      { version: "v2.0", author: "Elena Rostova", timestamp: "2026-06-20", summary: "Added benchmarks and safety policy citations." },
      { version: "v1.0", author: "Elena Rostova", timestamp: "2026-06-18", summary: "Initial drafting of company statement and boilerplate." }
    ]
  },
  {
    id: "ct-2",
    name: "Climatetech Hub Premium Guest Editorial",
    campaignId: "c-2",
    type: "Blog Post",
    status: "Draft",
    currentVersion: "v1.1",
    draftText: `Why Decentralized Modular Re-manufacturing is the Key to Reaching Net-Zero 2030

Industrial waste processes have remained centralized, expensive, and logistically fragile. Here is how modern modular biosensors change the equation...`,
    history: [
      { version: "v1.1", author: "Dave Miller", timestamp: "2026-06-21", summary: "Refined policy quotes and linked stats." }
    ]
  }
];

export const INITIAL_MEDIA: Journalist[] = [
  {
    id: "j-1",
    name: "Alex Wilhelm",
    outlet: "TechCrunch",
    category: "Tech",
    email: "alex@techcrunch.com",
    relationshipScore: 88,
    lastContacted: "2026-06-15",
    coverageHistory: [
      { title: "Aether Labs Raises $12M for Autonomous APIs", url: "#", sentiment: "Positive", date: "2025-11-10" }
    ],
    outreachNotes: "Alex likes deep technical deep dives with live sandboxes. Never pitch dry buzzwords. Respond instantly with founder calendars."
  },
  {
    id: "j-2",
    name: "Joanna Stern",
    outlet: "Wall Street Journal",
    category: "Business",
    email: "joanna.stern@wsj.com",
    relationshipScore: 72,
    lastContacted: "2026-05-20",
    coverageHistory: [],
    outreachNotes: "Requires physical demo components or interactive 3D files. Very interested in real-world citizen testing."
  },
  {
    id: "j-3",
    name: "Emily Chang",
    outlet: "Bloomberg Technology",
    category: "Tech",
    email: "echang@bloomberg.net",
    relationshipScore: 94,
    lastContacted: "2026-06-18",
    coverageHistory: [
      { title: "Esports Arena Viewership Hits Historic Peak", url: "#", sentiment: "Neutral", date: "2026-06-10" }
    ],
    outreachNotes: "Prefers broadcast segments and high-profile team acquisitions. Great rapport; prompt responses to scheduling are must."
  }
];

export const INITIAL_CLIENTS: ClientProfile[] = [
  {
    id: "cl-1",
    name: "Jennifer Vance",
    company: "Aether Tech Labs",
    logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150",
    email: "jennifer@aetherlabs.com",
    campaignIds: ["c-1"],
    feedbackList: [
      { id: "fb-1", campaignName: "Aether GenAI Global Launch", text: "Please elaborate on section 3's open source licensing constraints before Pitch Day.", date: "2 hours ago", status: "new" },
      { id: "fb-2", campaignName: "Aether GenAI Global Launch", text: "Approved the slide templates, nice visual choice!", date: "1 day ago", status: "addressed" }
    ]
  },
  {
    id: "cl-2",
    name: "Robert Keel",
    company: "EcoSustain Solutions",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150",
    email: "robert@ecosustain.org",
    campaignIds: ["c-2"],
    feedbackList: [
      { id: "fb-3", campaignName: "EcoSustain Green Drive", text: "Can we target European Union agricultural publications during this wave?", date: "2 days ago", status: "new" }
    ]
  }
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: "msg-1",
    sender: { name: "Sarah Jenkins", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", role: "V.P. Media Strategy" },
    text: "Welcome team to the RelayHQ product launch control channel! Let's get the Aether Global Launch details sorted.",
    timestamp: "10:15 AM",
    reactions: [{ emoji: "🚀", count: 4, users: ["Marcus Chen", "Elena Rostova", "Jennifer Vance"] }]
  },
  {
    id: "msg-2",
    sender: { name: "Jennifer Vance", avatar: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150", isClient: true, role: "Aether Tech Labs CEO" },
    text: "Thanks for having me in this workspace! The interface makes it incredibly clear where our deliverables stand.",
    timestamp: "10:20 AM",
    reactions: [{ emoji: "🙌", count: 2, users: ["Sarah Jenkins", "Elena Rostova"] }]
  },
  {
    id: "msg-3",
    sender: { name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", role: "Content Director" },
    text: "Just sent the refined PR release v2 to the approvals desk. Give it a look!",
    timestamp: "11:47 AM",
    reactions: [{ emoji: "👀", count: 1, users: ["Sarah Jenkins"] }]
  }
];

export const INITIAL_USERS: SystemUser[] = [
  {
    id: "u-1",
    name: "Courtney Vance",
    email: "courtney.vance@relayhq.com",
    role: "Operations Lead",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    campaignsCount: 3,
    status: "Active"
  },
  {
    id: "u-2",
    name: "Sarah Jenkins",
    email: "sarah.jenkins@relayhq.com",
    role: "V.P. Media Strategy",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    campaignsCount: 2,
    status: "Active"
  },
  {
    id: "u-3",
    name: "Marcus Chen",
    email: "marcus.chen@relayhq.com",
    role: "PR Outreach Specialist",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    campaignsCount: 2,
    status: "Active"
  },
  {
    id: "u-4",
    name: "Elena Rostova",
    email: "elena.rostova@relayhq.com",
    role: "Content Director",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    campaignsCount: 2,
    status: "Active"
  },
  {
    id: "u-5",
    name: "Dave Miller",
    email: "dave.miller@relayhq.com",
    role: "Environmental Writer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    campaignsCount: 1,
    status: "Active"
  },
  {
    id: "u-6",
    name: "Jennifer Vance",
    email: "jennifer@aetherlabs.com",
    role: "Aether Tech Labs CEO (Client)",
    avatar: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=150",
    campaignsCount: 1,
    status: "Active"
  }
];

