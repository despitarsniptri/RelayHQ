import React, { useState } from "react";
import { Task, TaskStatus, TaskPriority, Campaign } from "../types";
import { 
  CheckSquare, 
  Plus, 
  Filter, 
  Calendar, 
  ListTodo, 
  Kanban, 
  GanttChartSquare, 
  Trash2, 
  Check, 
  Users2, 
  Smile, 
  Clock, 
  Sparkles,
  Paperclip,
  MoreHorizontal,
  ChevronRight,
  MessageSquare,
  Bookmark
} from "lucide-react";

interface TaskViewProps {
  tasks: Task[];
  campaigns: Campaign[];
  onAddTask: (task: Task) => void;
  onUpdateTaskStatus: (id: string, status: TaskStatus) => void;
  onUpdateTaskSubtasks: (id: string, subtasks: any[]) => void;
  onAddComment: (taskId: string, commentText: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskView({
  tasks,
  campaigns,
  onAddTask,
  onUpdateTaskStatus,
  onUpdateTaskSubtasks,
  onAddComment,
  onDeleteTask
}: TaskViewProps) {
  const [viewType, setViewType] = useState<"Kanban" | "Table" | "Timeline" | "Calendar">("Kanban");
  const [filterPriority, setFilterPriority] = useState<TaskPriority | "All">("All");
  const [filterCampaign, setFilterCampaign] = useState<string>("All");

  // State for active task comments popup
  const [activeTaskIdForDetail, setActiveTaskIdForDetail] = useState<string | null>(null);
  const [newCommentInput, setNewCommentInput] = useState("");

  // State for Create Task Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDesc, setNewTaskDesc] = useState("");
  const [newTaskCampaignId, setNewTaskCampaignId] = useState("c-1");
  const [newTaskPriority, setNewTaskPriority] = useState<TaskPriority>(TaskPriority.Medium);
  const [newTaskDate, setNewTaskDate] = useState("2026-06-30");
  const [newTaskAssignee, setNewTaskAssignee] = useState("Elena Rostova");

  const activeDetailTask = tasks.find(t => t.id === activeTaskIdForDetail);

  // Subtask checkbox click
  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;
    const updatedSubtasks = task.subtasks.map(stub => {
      if (stub.id === subtaskId) {
        return { ...stub, completed: !stub.completed };
      }
      return stub;
    });
    onUpdateTaskSubtasks(taskId, updatedSubtasks);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    let assigneeAvatar = "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150";
    if (newTaskAssignee === "Sarah Jenkins") assigneeAvatar = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150";
    if (newTaskAssignee === "Marcus Chen") assigneeAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150";

    const newTask: Task = {
      id: `task-${Date.now()}`,
      campaignId: newTaskCampaignId,
      title: newTaskTitle,
      description: newTaskDesc,
      status: TaskStatus.Todo,
      priority: newTaskPriority,
      assignee: {
        name: newTaskAssignee,
        avatar: assigneeAvatar,
        role: "Operator"
      },
      dueDate: newTaskDate,
      subtasks: [],
      dependencies: [],
      attachments: [],
      comments: [],
      labels: ["Writing", "System Task"]
    };

    onAddTask(newTask);
    setShowCreateModal(false);
    setNewTaskTitle("");
    setNewTaskDesc("");
  };

  const handlePostCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentInput.trim() || !activeTaskIdForDetail) return;
    onAddComment(activeTaskIdForDetail, newCommentInput);
    setNewCommentInput("");
  };

  // Filter strategy
  const filteredTasks = tasks.filter((t) => {
    const matchesPriority = filterPriority === "All" || t.priority === filterPriority;
    const matchesCampaign = filterCampaign === "All" || t.campaignId === filterCampaign;
    return matchesPriority && matchesCampaign;
  });

  const statuses = [TaskStatus.Todo, TaskStatus.InProgress, TaskStatus.InReview, TaskStatus.Completed];

  return (
    <div className="space-y-6">
      {/* Filters and View Toggles Bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        
        {/* Toggle selectors view */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          <button
            id="view-toggle-kanban"
            onClick={() => setViewType("Kanban")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewType === "Kanban" 
                ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Kanban className="w-3.5 h-3.5" />
            <span>Kanban Board</span>
          </button>
          <button
            id="view-toggle-table"
            onClick={() => setViewType("Table")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewType === "Table" 
                ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <ListTodo className="w-3.5 h-3.5" />
            <span>Table View</span>
          </button>
          <button
            id="view-toggle-timeline"
            onClick={() => setViewType("Timeline")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewType === "Timeline" 
                ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <GanttChartSquare className="w-3.5 h-3.5" />
            <span>Gantt Chart</span>
          </button>
          <button
            id="view-toggle-calendar"
            onClick={() => setViewType("Calendar")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewType === "Calendar" 
                ? "bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Calendar</span>
          </button>
        </div>

        {/* Filters dropdown lists */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span>Filters:</span>
          </div>

          <select
            value={filterCampaign}
            onChange={(e) => setFilterCampaign(e.target.value)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border dark:border-slate-700 p-2 py-1.5 rounded-lg text-slate-650 outline-none"
          >
            <option value="All">All Campaigns</option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as any)}
            className="text-xs bg-slate-50 dark:bg-slate-900 border dark:border-slate-700 p-2 py-1.5 rounded-lg text-slate-650 outline-none"
          >
            <option value="All">All Priorities</option>
            <option value={TaskPriority.Low}>Low</option>
            <option value={TaskPriority.Medium}>Medium</option>
            <option value={TaskPriority.High}>High</option>
            <option value={TaskPriority.Critical}>Critical</option>
          </select>

          <button
            id="btn-trigger-task-modal"
            onClick={() => setShowCreateModal(true)}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* RENDER DYNAMIC VIEW CHASSIS */}
      {viewType === "Kanban" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          {statuses.map((status) => {
            const statusTasks = filteredTasks.filter((t) => t.status === status);
            return (
              <div key={status} className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 font-display flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      status === TaskStatus.Todo ? "bg-slate-400" :
                      status === TaskStatus.InProgress ? "bg-amber-400" :
                      status === TaskStatus.InReview ? "bg-indigo-500" : "bg-emerald-500"
                    }`}></span>
                    {status}
                  </span>
                  <span className="text-[10px] font-mono bg-slate-200/55 dark:bg-slate-800 text-slate-500 px-2 rounded-full font-bold">
                    {statusTasks.length}
                  </span>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {statusTasks.map((task) => (
                    <div
                      key={task.id}
                      onClick={() => setActiveTaskIdForDetail(task.id)}
                      className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800/80 shadow-xs hover:shadow-md hover:border-indigo-500/20 transition-all cursor-pointer space-y-3 group"
                    >
                      <div className="flex justify-between items-start">
                        <span className={`text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded ${
                          task.priority === "Critical" ? "bg-red-500/10 text-red-600 border border-red-500/10" :
                          task.priority === "High" ? "bg-orange-500/10 text-orange-600 pointer-events-none" : "bg-slate-100 dark:bg-slate-700 text-slate-500"
                        }`}>
                          {task.priority}
                        </span>
                        
                        {/* Interactive column switches */}
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {status !== TaskStatus.Completed && (
                            <button
                              id={`move-right-${task.id}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                const nextStat = status === TaskStatus.Todo ? TaskStatus.InProgress :
                                                 status === TaskStatus.InProgress ? TaskStatus.InReview : TaskStatus.Completed;
                                onUpdateTaskStatus(task.id, nextStat);
                              }}
                              className="p-1 rounded bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-colors"
                              title="Advance Status"
                            >
                              <ChevronRight className="w-2.5 h-2.5" />
                            </button>
                          )}
                          <button
                            id={`trash-${task.id}`}
                            onClick={(e) => { e.stopPropagation(); onDeleteTask(task.id); }}
                            className="p-1 rounded bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                          >
                            <Trash2 className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 font-display group-hover:text-indigo-600 transition-colors">
                        {task.title}
                      </h4>
                      <p className="text-[10px] text-slate-450 line-clamp-2 leading-relaxed">{task.description}</p>

                      {/* Subtask micro indicators */}
                      {task.subtasks.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-[9px] font-mono text-slate-400 font-semibold uppercase">
                            Subtasks ({task.subtasks.filter(s=>s.completed).length} / {task.subtasks.length})
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-700 h-1 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(task.subtasks.filter(s=>s.completed).length / task.subtasks.length) * 100}%` }}></div>
                          </div>
                        </div>
                      )}

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-750 flex justify-between items-center text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1 text-[9px]"><Clock className="w-3 h-3 text-slate-350" /> {task.dueDate}</span>
                        <div className="flex items-center gap-1.5">
                          {task.comments.length > 0 && (
                            <span className="flex items-center gap-0.5"><MessageSquare className="w-3 h-3" /> {task.comments.length}</span>
                          )}
                          <img src={task.assignee.avatar} alt="" className="w-5 h-5 rounded-full object-cover ring-1 ring-slate-100" />
                        </div>
                      </div>
                    </div>
                  ))}
                  {statusTasks.length === 0 && (
                    <div className="p-6 text-center text-[11px] text-slate-400 border border-dashed rounded-xl border-slate-200">
                      Empty Lane
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TABLE VIEW */}
      {viewType === "Table" && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-slate-450 font-mono uppercase tracking-wider text-[10px] font-bold">
                <th className="p-4">Assigned Task</th>
                <th className="p-4">Campaign context</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Assignee</th>
                <th className="p-4 text-right">Pipeline Point</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-750">
              {filteredTasks.map((t) => (
                <tr 
                  key={t.id} 
                  onClick={() => setActiveTaskIdForDetail(t.id)}
                  className="hover:bg-slate-50 dark:hover:bg-slate-750/30 cursor-pointer transition-colors"
                >
                  <td className="p-4 font-semibold text-slate-800 dark:text-slate-100">{t.title}</td>
                  <td className="p-4 text-slate-500 font-medium">Aether GenAI Launch</td>
                  <td className="p-4 font-mono font-medium text-slate-450">{t.dueDate}</td>
                  <td className="p-4">
                    <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold ${
                      t.priority === "Critical" ? "bg-red-100 text-red-650" : "bg-slate-100 dark:bg-slate-700 text-slate-500"
                    }`}>
                      {t.priority}
                    </span>
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <img src={t.assignee.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                    <span>{t.assignee.name}</span>
                  </td>
                  <td className="p-4 text-right font-medium">
                    <span className={`text-[11px] font-bold ${
                      t.status === "Completed" ? "text-emerald-500" : "text-amber-500"
                    }`}>
                      ● {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TIMELINE GANTT VIEW */}
      {viewType === "Timeline" && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-800 dark:text-slate-100">Release Milestones & Gantt Dependencies</h3>
            <p className="text-xs text-slate-400">Sequential roadmap alignment of planned content and live distribution exclusive peaks</p>
          </div>

          <div className="space-y-4">
            {filteredTasks.map((t, idx) => (
              <div key={t.id} className="flex items-center gap-4">
                <div className="w-48 text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{t.title}</div>
                
                {/* Visual duration bar offset based on index to emulate sequential timeline Gantt */}
                <div className="flex-1 bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 h-8 rounded-lg relative overflow-hidden">
                  <div 
                    className="absolute bg-gradient-to-r from-indigo-500 to-indigo-650 h-full rounded flex items-center px-3 text-[10px] text-white font-bold font-mono shadow-xs"
                    style={{ left: `${(idx * 16) % 60}%`, width: "35%" }}
                  >
                    {t.dueDate}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MONTHLY CALENDAR VIEW */}
      {viewType === "Calendar" && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b pb-3 border-slate-100 dark:border-slate-750">
            <h3 className="text-sm font-bold font-display">June 2026</h3>
            <span className="text-[11px] font-mono text-slate-500">UTC System Calibrated</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono font-semibold text-slate-400">
            <span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span>
          </div>

          <div className="grid grid-cols-7 gap-2 min-h-64">
            {Array.from({ length: 30 }).map((_, dIdx) => {
              const dayNum = dIdx + 1;
              const hasTasks = filteredTasks.filter(t => t.dueDate.endsWith(`-${dayNum < 10 ? '0' + dayNum : dayNum}`));
              return (
                <div key={dIdx} className="p-2 border border-slate-100 dark:border-slate-850 rounded-lg min-h-16 flex flex-col justify-between bg-slate-50/50 dark:bg-slate-900/10">
                  <span className="text-[10px] text-slate-400 font-mono font-bold block">{dayNum}</span>
                  {hasTasks.map(t => (
                    <div 
                      key={t.id} 
                      onClick={() => setActiveTaskIdForDetail(t.id)}
                      className="text-[9px] bg-indigo-600 text-white p-1 rounded font-display leading-none tracking-tight font-medium truncate cursor-pointer"
                      title={t.title}
                    >
                      {t.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TASK DETAIL SIDEBAR DIALOG */}
      {activeDetailTask && (
        <div className="fixed inset-y-0 right-0 w-[420px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/20 to-white dark:from-slate-900">
            <div>
              <span className="text-[10px] uppercase font-mono bg-indigo-100 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded font-bold">
                Task Workspace
              </span>
              <h3 className="font-display font-extrabold text-xs text-slate-850 dark:text-slate-100 mt-1">Assignee Action Center</h3>
            </div>
            <button 
              onClick={() => setActiveTaskIdForDetail(null)} 
              className="text-slate-400 hover:text-slate-600 text-sm font-bold"
            >
              ✕
            </button>
          </div>

          {/* Details body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            <div>
              <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white leading-snug">{activeDetailTask.title}</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{activeDetailTask.description}</p>
            </div>

            {/* Subtasks checklist */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">Subtask Checklist</span>
              <div className="space-y-1.5">
                {activeDetailTask.subtasks.map((sub) => (
                  <label key={sub.id} className="flex items-center gap-2.5 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-100 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sub.completed}
                      onChange={() => handleToggleSubtask(activeDetailTask.id, sub.id)}
                      className="accent-indigo-600 rounded"
                    />
                    <span className={`text-xs ${sub.completed ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-200"}`}>
                      {sub.title}
                    </span>
                  </label>
                ))}
                {activeDetailTask.subtasks.length === 0 && (
                  <p className="text-[11px] text-slate-400 italic">No checklist items designated.</p>
                )}
              </div>
            </div>

            {/* Comments Stream */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">Activity Discussion</span>
              
              <div className="space-y-2.5 max-h-36 overflow-y-auto pr-1">
                {activeDetailTask.comments.map((comm) => (
                  <div key={comm.id} className="p-3 bg-slate-50 dark:bg-slate-900 border rounded-xl space-y-1">
                    <div className="flex justify-between items-center text-[10px] text-slate-400">
                      <span className="font-bold text-slate-700 dark:text-slate-200">{comm.author}</span>
                      <span className="font-mono">11:32 AM</span>
                    </div>
                    <p className="text-[11px] text-slate-650 dark:text-slate-300 leading-normal">{comm.text}</p>
                  </div>
                ))}
                {activeDetailTask.comments.length === 0 && (
                  <p className="text-[11px] text-slate-400 italic">No direct comments has been logged yet.</p>
                )}
              </div>

              {/* Comment submission form */}
              <form onSubmit={handlePostCommentSubmit} className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Ask for feedback or log completion..."
                  value={newCommentInput}
                  onChange={(e) => setNewCommentInput(e.target.value)}
                  className="flex-1 bg-slate-50 dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-2 text-xs text-slate-800 outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!newCommentInput.trim()}
                  className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs"
                >
                  Post
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* CREATE TASK DIALOG */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-250 rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-display font-bold text-sm">Add Campaign Task Block</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Schedule embargoed founder pitch"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Description</label>
                <textarea
                  placeholder="Outline criteria, link relevant target files..."
                  value={newTaskDesc}
                  onChange={(e) => setNewTaskDesc(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Campaign Room</label>
                  <select
                    value={newTaskCampaignId}
                    onChange={(e) => setNewTaskCampaignId(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs"
                  >
                    {campaigns.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Priority Level</label>
                  <select
                    value={newTaskPriority}
                    onChange={(e) => setNewTaskPriority(e.target.value as any)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs"
                  >
                    <option value={TaskPriority.Low}>Low</option>
                    <option value={TaskPriority.Medium}>Medium</option>
                    <option value={TaskPriority.High}>High</option>
                    <option value={TaskPriority.Critical}>Critical</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Assignee</label>
                  <select
                    value={newTaskAssignee}
                    onChange={(e) => setNewTaskAssignee(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs"
                  >
                    <option value="Elena Rostova">Elena Rostova</option>
                    <option value="Sarah Jenkins">Sarah Jenkins</option>
                    <option value="Marcus Chen">Marcus Chen</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Target Date</label>
                  <input
                    type="date"
                    value={newTaskDate}
                    onChange={(e) => setNewTaskDate(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-2 text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow mt-4"
              >
                Assemble Task
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
