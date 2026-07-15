import React, { useState, useRef, useEffect } from "react";
import { Workflow, WorkflowNode, WorkflowEdge, Campaign } from "../types";
import { 
  Play, 
  Plus, 
  Trash2, 
  Check, 
  Sparkles, 
  Zap, 
  User, 
  Bell, 
  Clock, 
  Activity, 
  ArrowRight,
  GitCommit,
  Layers,
  Lightbulb,
  MousePointer
} from "lucide-react";

interface WorkflowViewProps {
  workflows: Workflow[];
  campaigns: Campaign[];
  onAddWorkflow: (w: Workflow) => void;
  onUpdateWorkflow: (w: Workflow) => void;
}

export default function WorkflowView({
  workflows,
  campaigns,
  onAddWorkflow,
  onUpdateWorkflow
}: WorkflowViewProps) {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>("w-1");
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("node-3");
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Canvas Panning offset states
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  // Creation State
  const [showCreateFlow, setShowCreateFlow] = useState(false);
  const [newFlowName, setNewFlowName] = useState("");
  const [newFlowCampaignId, setNewFlowCampaignId] = useState("c-1");

  // Connection source state
  const [connectionSourceId, setConnectionSourceId] = useState<string | null>(null);
  const [connectionSourceType, setConnectionSourceType] = useState<"in" | "out" | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  // Simulation Running State
  const [isSimulating, setIsSimulating] = useState(false);

  // Escape key cancels connection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setConnectionSourceId(null);
        setMousePos(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const activeWorkflow = workflows.find((w) => w.id === selectedWorkflowId) || workflows[0];
  const activeNode = activeWorkflow?.nodes.find((n) => n.id === selectedNodeId);

  // Add standard node types
  const nodeTypes = [
    { type: "Start", color: "from-emerald-500 to-teal-600", darkColor: "bg-emerald-950/20 text-emerald-400 border-emerald-500/30", icon: Play },
    { type: "Task", color: "from-indigo-500 to-blue-600", darkColor: "bg-indigo-950/20 text-indigo-400 border-indigo-500/30", icon: GitCommit },
    { type: "Approval", color: "from-amber-500 to-orange-600", darkColor: "bg-amber-950/20 text-amber-400 border-amber-500/30", icon: Layers },
    { type: "Condition", color: "from-purple-500 to-indigo-600", darkColor: "bg-purple-950/20 text-purple-400 border-purple-500/30", icon: Activity },
    { type: "Notification", color: "from-rose-500 to-pink-600", darkColor: "bg-rose-950/20 text-rose-400 border-rose-500/30", icon: Bell },
    { type: "Delay", color: "from-sky-500 to-indigo-600", darkColor: "bg-sky-950/20 text-sky-400 border-sky-500/30", icon: Clock },
    { type: "Integration", color: "from-teal-500 to-cyan-600", darkColor: "bg-teal-950/20 text-teal-400 border-teal-500/30", icon: Zap },
    { type: "End", color: "from-slate-650 to-slate-800", darkColor: "bg-slate-900/20 text-slate-400 border-slate-700", icon: Check }
  ];

  // Mouse Movement math for drag-drop nodes
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();

    // If a connection is in progress, clicking ANY node completes the connection!
    if (connectionSourceId && connectionSourceType) {
      if (connectionSourceId === nodeId) {
        setConnectionSourceId(null);
        setConnectionSourceType(null);
        setMousePos(null);
        return;
      }
      
      const sourceNodeId = connectionSourceType === "out" ? connectionSourceId : nodeId;
      const targetNodeId = connectionSourceType === "in" ? connectionSourceId : nodeId;

      // Create new Edge link
      const newEdge: WorkflowEdge = {
        id: `edge-${Date.now()}`,
        source: sourceNodeId,
        target: targetNodeId,
      };

      // Guard against identical edges
      const edgeExists = activeWorkflow.edges.some(eg => eg.source === sourceNodeId && eg.target === targetNodeId);
      if (!edgeExists) {
        onUpdateWorkflow({
          ...activeWorkflow,
          edges: [...activeWorkflow.edges, newEdge],
        });
      }
      setConnectionSourceId(null);
      setConnectionSourceType(null);
      setMousePos(null);
      return;
    }

    const node = activeWorkflow.nodes.find(n => n.id === nodeId);
    if (!node) return;

    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const nodeX = node.position.x;
      const nodeY = node.position.y;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      setDraggingNodeId(nodeId);
      // Track original offset within node card so it drags precisely
      setDragOffset({ x: mouseX - nodeX, y: mouseY - nodeY });
      setSelectedNodeId(nodeId);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    // If drawing line, continuously capture visual cursor coordinates
    if (canvasRef.current && connectionSourceId) {
      const rect = canvasRef.current.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }

    // Canvas panning check
    if (isPanning) {
      const newX = e.clientX - panStart.x;
      const newY = e.clientY - panStart.y;
      setPanOffset({ x: newX, y: newY });
      return;
    }

    if (!draggingNodeId || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    let targetX = mouseX - dragOffset.x;
    let targetY = mouseY - dragOffset.y;

    // Boundaries clamping (allow wider panning/positioning)
    targetX = Math.max(-5000, Math.min(5000, targetX));
    targetY = Math.max(-5000, Math.min(5000, targetY));

    const updatedNodes = activeWorkflow.nodes.map((n) => {
      if (n.id === draggingNodeId) {
        return { ...n, position: { x: targetX, y: targetY } };
      }
      return n;
    });

    onUpdateWorkflow({
      ...activeWorkflow,
      nodes: updatedNodes,
    });
  };

  const handleMouseUp = () => {
    setDraggingNodeId(null);
    setIsPanning(false);
  };

  // Both Left and Right Port click handler (Bidirectional linkage)
  const handlePortClick = (e: React.MouseEvent, nodeId: string, clickedPortType: "in" | "out") => {
    e.stopPropagation();

    if (!connectionSourceId) {
      // Start a draft connection from this port!
      setConnectionSourceId(nodeId);
      setConnectionSourceType(clickedPortType);
      
      const sourceNode = activeWorkflow.nodes.find(n => n.id === nodeId);
      if (sourceNode) {
        // Adjust default preview position of arrow tip based on port type and include panning
        const startX = clickedPortType === "out"
          ? sourceNode.position.x + 176 + panOffset.x
          : sourceNode.position.x + panOffset.x;
          const startY = sourceNode.position.y + 37 + panOffset.y;
        setMousePos({ x: startX, y: startY });
      }
    } else {
      // If clicking same node, cancel
      if (connectionSourceId === nodeId) {
        setConnectionSourceId(null);
        setConnectionSourceType(null);
        setMousePos(null);
        return;
      }

      // If clicked same port type on another node, switch the starting anchor to it!
      if (connectionSourceType === clickedPortType) {
        setConnectionSourceId(nodeId);
        setConnectionSourceType(clickedPortType);
        const sourceNode = activeWorkflow.nodes.find(n => n.id === nodeId);
        if (sourceNode) {
          const startX = clickedPortType === "out"
            ? sourceNode.position.x + 176 + panOffset.x
            : sourceNode.position.x + panOffset.x;
          const startY = sourceNode.position.y + 37 + panOffset.y;
          setMousePos({ x: startX, y: startY });
        }
        return;
      }

      // Valid connection: one side must be 'out' and the other must be 'in'
      const sourceNodeId = connectionSourceType === "out" ? connectionSourceId : nodeId;
      const targetNodeId = connectionSourceType === "in" ? connectionSourceId : nodeId;

      const newEdge: WorkflowEdge = {
        id: `edge-${Date.now()}`,
        source: sourceNodeId,
        target: targetNodeId,
      };

      const edgeExists = activeWorkflow.edges.some(eg => eg.source === sourceNodeId && eg.target === targetNodeId);
      if (!edgeExists) {
        onUpdateWorkflow({
          ...activeWorkflow,
          edges: [...activeWorkflow.edges, newEdge],
        });
      }

      setConnectionSourceId(null);
      setConnectionSourceType(null);
      setMousePos(null);
    }
  };

  // Node creator tool helper
  const handleAddNode = (type: any, label: string) => {
    const defaultPositions = [
      { x: 120, y: 150 },
      { x: 320, y: 150 },
      { x: 520, y: 150 },
      { x: 720, y: 150 },
      { x: 920, y: 150 }
    ];
    // Find an empty space roughly
    const existingCount = activeWorkflow.nodes.length;
    const startPos = defaultPositions[existingCount % defaultPositions.length];
    const offsetPos = { x: startPos.x + (existingCount * 12) % 100, y: startPos.y + (existingCount * 15) % 100 };

    const newNode: WorkflowNode = {
      id: `node-${Date.now()}`,
      type,
      label: `New ${type} Action`,
      status: "idle",
      position: offsetPos,
    };

    onUpdateWorkflow({
      ...activeWorkflow,
      nodes: [...activeWorkflow.nodes, newNode],
    });
    setSelectedNodeId(newNode.id);
  };

  // Delete node
  const handleDeleteNode = (nodeId: string) => {
    const updatedNodes = activeWorkflow.nodes.filter(n => n.id !== nodeId);
    const updatedEdges = activeWorkflow.edges.filter(e => e.source !== nodeId && e.target !== nodeId);
    onUpdateWorkflow({
      ...activeWorkflow,
      nodes: updatedNodes,
      edges: updatedEdges,
    });
    setSelectedNodeId(null);
  };

  // Complete Simulation Run Engine
  const triggerSimulation = async () => {
    if (isSimulating) return;
    setIsSimulating(true);

    // Turn all nodes idle
    let resetNodes = activeWorkflow.nodes.map(n => ({ ...n, status: "idle" as const }));
    onUpdateWorkflow({ ...activeWorkflow, nodes: resetNodes });

    // Step by step progression
    for (let i = 0; i < activeWorkflow.nodes.length; i++) {
      const node = activeWorkflow.nodes[i];
      // Set to running
      let runningNodes = activeWorkflow.nodes.map((n, idx) => {
        if (n.id === node.id) {
          return { ...n, status: "running" as const };
        } else if (idx < i) {
          return { ...n, status: "completed" as const };
        }
        return { ...n, status: "idle" as const };
      });
      onUpdateWorkflow({ ...activeWorkflow, nodes: runningNodes });
      await new Promise(resolve => setTimeout(resolve, 1400));
    }

    // Mark last nodes complete
    let finalNodes = activeWorkflow.nodes.map(n => ({ ...n, status: "completed" as const }));
    onUpdateWorkflow({ ...activeWorkflow, nodes: finalNodes });
    setIsSimulating(false);
  };

  const handleCreateWorkflowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFlowName.trim()) return;

    const newFlow: Workflow = {
      id: `w-${Date.now()}`,
      name: newFlowName,
      campaignId: newFlowCampaignId,
      nodes: [
        { id: "node-1", type: "Start", label: "Press Key Trigger", status: "idle", position: { x: 50, y: 150 } },
        { id: "node-2", type: "End", label: "Resolution Complete", status: "idle", position: { x: 450, y: 150 } }
      ],
      edges: [
        { id: "edge-1", source: "node-1", target: "node-2" }
      ],
      isActive: true
    };

    onAddWorkflow(newFlow);
    setSelectedWorkflowId(newFlow.id);
    setShowCreateFlow(false);
    setNewFlowName("");
  };

  return (
    <div className="space-y-6">
      
      {/* Workflow Strategy Selector bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-white shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase font-mono tracking-wide">Orchestration Automation</div>
            <select
              value={selectedWorkflowId}
              onChange={(e) => {
                setSelectedWorkflowId(e.target.value);
                setSelectedNodeId(null);
              }}
              className="text-sm font-bold bg-transparent outline-none pr-6 text-slate-800 dark:text-white cursor-pointer"
            >
              {workflows.map((w) => (
                <option key={w.id} value={w.id} className="dark:bg-slate-900">
                  {w.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Studio Actions Bar */}
        <div className="flex items-center gap-2">
          <button
            id="btn-simulate-workflow"
            onClick={triggerSimulation}
            disabled={isSimulating}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-all"
          >
            <Play className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
            <span>{isSimulating ? "Executing Automation Block..." : "Validate & Run Script"}</span>
          </button>

          <button
            id="btn-open-workflow-modal"
            onClick={() => setShowCreateFlow(true)}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Visual Pipeline</span>
          </button>
        </div>
      </div>

      {/* Visual Workspace Canvas Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        
        {/* Nodes Insertion Palette Sidebar */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h4 className="text-xs font-extrabold uppercase font-mono text-slate-400">Node Palette</h4>
            <p className="text-[10px] text-slate-400">Click a node type to inject it directly into your active designer workspace</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {nodeTypes.map((nodeT) => {
              const ActionIcon = nodeT.icon;
              return (
                <button
                  key={nodeT.type}
                  id={`palette-node-${nodeT.type.toLowerCase()}`}
                  onClick={() => handleAddNode(nodeT.type as any, nodeT.type)}
                  className="p-2.5 rounded-xl border border-slate-150 dark:border-slate-750 bg-slate-50 dark:bg-slate-900/40 hover:border-indigo-500/30 dark:hover:border-indigo-500/20 text-left transition-all hover:scale-103 cursor-pointer group flex flex-col justify-between h-20"
                >
                  <span className={`p-1.5 rouded bg-gradient-to-br ${nodeT.color} text-white w-fit rounded-lg shadow-sm`}>
                    <ActionIcon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 font-display">
                    + {nodeT.type}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-750">
            <div className="flex gap-2 p-2.5 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-950/40 rounded-xl text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" />
              <span><strong>Visual tip:</strong> To connect Node A to Node B, click the output circle (right) of Node A and then click **ANYWHERE** on Node B to link them. Drag nodes around to align. Press <kbd className="bg-white dark:bg-slate-800 px-1 py-0.5 border rounded">Esc</kbd> to cancel.</span>
            </div>
          </div>
        </div>

        {/* Visual Drawing Stage Canvas (3 Columns) */}
        <div className="xl:col-span-3 space-y-4">
          <div 
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => {
              setDraggingNodeId(null);
              setIsPanning(false);
            }}
            onMouseDown={(e) => {
              if (connectionSourceId) {
                setConnectionSourceId(null);
                setMousePos(null);
                return;
              }
              // Start dragging/panning the entire canvas empty background
              setIsPanning(true);
              setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
            }}
            className={`w-full h-[470px] bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850/80 rounded-3xl relative overflow-hidden select-none transition-shadow ${
              isPanning ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{ 
              backgroundImage: "radial-gradient(#cbd5e1 1.5px, transparent 1.5px)", 
              backgroundSize: "24px 24px",
              backgroundPosition: `${panOffset.x}px ${panOffset.y}px`
            }}
          >
            {/* SVG Link Edge Paths Layer */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="16"
                  refY="5"
                  markerWidth="8"
                  markerHeight="8"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="rgb(99, 102, 241)" />
                </marker>
              </defs>

              {activeWorkflow?.edges.map((edge) => {
                const sourceNode = activeWorkflow.nodes.find(n => n.id === edge.source);
                const targetNode = activeWorkflow.nodes.find(n => n.id === edge.target);

                if (!sourceNode || !targetNode) return null;

                // Center coordinates of node blocks with Canvas Pan Offset
                const startX = sourceNode.position.x + 176 + panOffset.x;
                const startY = sourceNode.position.y + 37 + panOffset.y;
                const endX = targetNode.position.x + panOffset.x;
                const endY = targetNode.position.y + 37 + panOffset.y;

                // Curved bezier path
                const controlX1 = startX + 50;
                const controlY1 = startY;
                const controlX2 = endX - 50;
                const controlY2 = endY;

                return (
                  <path
                    key={edge.id}
                    d={`M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`}
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeDasharray={isSimulating ? "5, 5" : ""}
                    className={isSimulating ? "animate-pulse" : ""}
                    markerEnd="url(#arrow)"
                  />
                );
              })}

              {/* Dynamic mouse connection draft line taking panning into account */}
              {connectionSourceId && mousePos && (
                (() => {
                  const sourceNode = activeWorkflow.nodes.find(n => n.id === connectionSourceId);
                  if (!sourceNode) return null;
                  const startX = connectionSourceType === "out"
                    ? sourceNode.position.x + 176 + panOffset.x
                    : sourceNode.position.x + panOffset.x;
                  const startY = sourceNode.position.y + 37 + panOffset.y;
                  const endX = mousePos.x;
                  const endY = mousePos.y;

                  const controlX1 = connectionSourceType === "out" ? startX + 50 : startX - 50;
                  const controlY1 = startY;
                  const controlX2 = connectionSourceType === "out" ? endX - 50 : endX + 50;
                  const controlY2 = endY;

                  return (
                    <path
                      d={`M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`}
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="2.5"
                      strokeDasharray="6, 6"
                      className="opacity-80"
                    />
                  );
                })()
              )}
            </svg>

            {/* Draggable HTML Cards Layer */}
            {activeWorkflow?.nodes.map((node) => {
              const matchedPalette = nodeTypes.find(t => t.type === node.type) || nodeTypes[0];
              const NodeIcon = matchedPalette.icon;
              const isSelected = selectedNodeId === node.id;
              
              // Precise state detection for bidirectional linkages
              const isActiveSourcePort = connectionSourceId === node.id;
              const isInputActiveSource = isActiveSourcePort && connectionSourceType === "in";
              const isOutputActiveSource = isActiveSourcePort && connectionSourceType === "out";

              const isInputPotentialTarget = connectionSourceId && connectionSourceId !== node.id && connectionSourceType === "out";
              const isOutputPotentialTarget = connectionSourceId && connectionSourceId !== node.id && connectionSourceType === "in";

              // If a connection is active and is from an OUT port, this entire card reacts as potential target
              const isCardPotentialTarget = isInputPotentialTarget;

              return (
                <div
                  key={node.id}
                  id={`visual-node-${node.id}`}
                  onMouseDown={(e) => handleMouseDown(e, node.id)}
                  className={`absolute w-44 p-3 bg-white dark:bg-slate-900 border rounded-2xl shadow-md cursor-grab active:cursor-grabbing hover:border-indigo-500/50 hover:scale-102 transition-all ${
                    isSelected 
                      ? "ring-2 ring-indigo-600 border-indigo-600" 
                      : isCardPotentialTarget
                        ? "border-emerald-500/80 ring-2 ring-emerald-500/10 shadow-emerald-100 dark:shadow-none animate-pulse"
                        : "border-slate-200 dark:border-slate-800"
                  }`}
                  style={{ 
                    left: `${node.position.x + panOffset.x}px`, 
                    top: `${node.position.y + panOffset.y}px` 
                  }}
                >
                  
                  {/* Absolute Left Entry Port - now a fully functional interactive button! */}
                  {node.type !== "Start" && (
                    <button
                      id={`port-in-${node.id}`}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => handlePortClick(e, node.id, "in")}
                      className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4.5 h-4.5 rounded-full border bg-white dark:bg-slate-900 z-30 flex items-center justify-center transition-all cursor-pointer ${
                        isInputActiveSource 
                          ? "border-rose-500 ring-4 ring-rose-500/35 scale-110" 
                          : isInputPotentialTarget
                            ? "border-emerald-500 ring-4 ring-emerald-500/25 scale-120 bg-emerald-50 dark:bg-emerald-950" 
                            : "border-slate-300 dark:border-slate-700 hover:scale-120 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                      title={isInputActiveSource ? "Click to cancel" : isInputPotentialTarget ? "Click to connect endpoint here" : "Click to start connection backwards"}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isInputActiveSource ? "bg-rose-500 animate-ping" : isInputPotentialTarget ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                    </button>
                  )}

                  {/* Absolute Right Exit Port - now calling handlePortClick */}
                  {node.type !== "End" && (
                    <button
                      id={`port-out-${node.id}`}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => handlePortClick(e, node.id, "out")}
                      className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4.5 h-4.5 rounded-full border bg-white dark:bg-slate-900 z-30 flex items-center justify-center transition-all cursor-pointer ${
                        isOutputActiveSource 
                          ? "border-rose-500 ring-4 ring-rose-500/35 scale-110" 
                          : isOutputPotentialTarget
                            ? "border-emerald-500 ring-4 ring-emerald-500/25 scale-125 bg-emerald-50 dark:bg-emerald-950"
                            : "border-indigo-500 hover:scale-120 hover:bg-indigo-50 dark:hover:bg-indigo-950"
                      }`}
                      title={isOutputActiveSource ? "Click to cancel" : isOutputPotentialTarget ? "Click to complete backwards connection here" : "Connect node to successor"}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isOutputActiveSource ? "bg-rose-500 animate-ping" : isOutputPotentialTarget ? "bg-emerald-500 animate-pulse" : "bg-indigo-500"}`} />
                    </button>
                  )}

                  <div className="flex items-center gap-2">
                    <span className={`p-1.5 rounded-lg bg-gradient-to-br ${matchedPalette.color} text-white`}>
                      <NodeIcon className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[9px] uppercase font-mono tracking-wider text-slate-400 dark:text-slate-500 leading-none">{node.type}</p>
                      <span className="text-[10px] font-bold text-slate-800 dark:text-slate-100 truncate block font-display pt-1">{node.label}</span>
                    </div>
                  </div>

                  <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-[9px] text-slate-400 font-mono">
                    <span className={`flex items-center gap-1 ${
                      node.status === "completed" ? "text-emerald-500 font-bold" :
                      node.status === "running" ? "text-amber-500 font-bold animate-soft-pulse" : "text-slate-400"
                    }`}>
                      ● {node.status}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Float HUD Controls for Canvas */}
            <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/95 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-lg text-[10px] font-sans pointer-events-auto">
              <span className="px-2 text-slate-550 dark:text-slate-400 font-medium font-mono">Pan: {panOffset.x}px, {panOffset.y}px</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setPanOffset({ x: 0, y: 0 });
                }}
                className="px-2 py-1 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 dark:hover:bg-indigo-900 text-indigo-650 dark:text-indigo-400 font-bold rounded-lg transition-all cursor-pointer"
                title="Reset canvas pan to start view"
              >
                Reset View
              </button>
            </div>
          </div>

          {/* ACTIVE SELECTED NODE INSPECTOR BOARD */}
          {activeNode && (
            <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 animate-fadeIn">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase font-mono font-bold text-indigo-600 dark:text-indigo-400">Node Properties Inspection</span>
                  <span className="text-[9px] bg-slate-100 dark:bg-slate-750 font-semibold text-slate-500 px-1.5 py-0.5 rounded font-mono">ID: {activeNode.id}</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={activeNode.label}
                    onChange={(e) => {
                      const updated = activeWorkflow.nodes.map(n => n.id === activeNode.id ? { ...n, label: e.target.value } : n);
                      onUpdateWorkflow({ ...activeWorkflow, nodes: updated });
                    }}
                    className="text-sm font-bold bg-slate-550 dark:bg-slate-900 border dark:border-slate-750 p-1.5 rounded-lg text-slate-800 dark:text-white outline-none focus:ring-1 focus:ring-indigo-500 w-64"
                  />
                  <div className="flex gap-1.5 items-center bg-slate-50 dark:bg-slate-850 px-2.5 rounded-xl border">
                    <span className="text-[10px] text-slate-400">Automation status:</span>
                    <span className="text-[10px] font-bold uppercase text-indigo-500 font-mono">{activeNode.status}</span>
                  </div>
                </div>
              </div>

              {/* Connected Targets Sub-Panel */}
              {activeWorkflow.edges.filter(e => e.source === activeNode.id).length > 0 && (
                <div id="outgoing-edges-panel" className="bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2 max-w-xs w-full">
                  <p className="text-[10px] uppercase font-bold font-mono tracking-wider text-slate-400 dark:text-slate-500">Outgoing links:</p>
                  <div className="space-y-1.5 max-h-24 overflow-y-auto">
                    {activeWorkflow.edges.filter(e => e.source === activeNode.id).map((edge) => {
                      const targetNode = activeWorkflow.nodes.find(n => n.id === edge.target);
                      return (
                        <div key={edge.id} className="flex justify-between items-center text-xs bg-white dark:bg-slate-950 px-2 py-1 rounded border border-slate-100 dark:border-slate-800">
                          <span className="font-semibold text-slate-600 dark:text-slate-300 truncate pr-2 max-w-[130px]">
                            → {targetNode ? targetNode.label : edge.target}
                          </span>
                          <button
                            onClick={() => {
                              onUpdateWorkflow({
                                ...activeWorkflow,
                                edges: activeWorkflow.edges.filter(eg => eg.id !== edge.id),
                              });
                            }}
                            className="p-1 text-slate-400 hover:text-red-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded transition-all cursor-pointer"
                            title="Disconnect link"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-2 items-center shrink-0">
                <button
                  id="btn-delete-node"
                  onClick={() => handleDeleteNode(activeNode.id)}
                  className="p-2.5 bg-red-50 text-red-650 hover:bg-red-650 hover:text-white rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                  title="Remove Node from Pipeline"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span className="text-xs font-semibold">Delete Node</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* CREATE WORKFLOW MODAL */}
      {showCreateFlow && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl w-full max-w-sm p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-display font-bold text-sm">Add Automation Pipeline</h3>
              <button onClick={() => setShowCreateFlow(false)} className="text-slate-400 hover:text-slate-650">✕</button>
            </div>

            <form onSubmit={handleCreateWorkflowSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Workflow Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Crisis Communications Route"
                  value={newFlowName}
                  onChange={(e) => setNewFlowName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 p-2 text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Bind to Campaign Room</label>
                <select
                  value={newFlowCampaignId}
                  onChange={(e) => setNewFlowCampaignId(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 p-2 text-xs"
                >
                  {campaigns.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow mt-4"
              >
                Launch Visual Stage
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
