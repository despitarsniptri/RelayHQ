import React, { useState } from "react";
import { Campaign } from "../types";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Plus, 
  Tag, 
  Users, 
  Filter, 
  Flame, 
  Layers 
} from "lucide-react";

interface CalendarViewProps {
  campaigns: Campaign[];
}

interface CalendarEvent {
  id: string;
  title: string;
  campaignId: string;
  date: string;
  time: string;
  type: "Embargo" | "Release" | "Press Pitch" | "Meeting";
  refPerson: string;
  tags: string[];
}

export default function CalendarView({ campaigns }: CalendarViewProps) {
  const [selectedEventType, setSelectedEventType] = useState<string>("All");
  const [showEventModal, setShowEventModal] = useState(false);

  // Default Calendar Events representation
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: "e-1", title: "TechCrunch Embargo Release", campaignId: "c-1", date: "2026-06-25", time: "09:00 AM EST", type: "Embargo", refPerson: "Joanna Stern", tags: ["Exclusive", "Strict"] },
    { id: "e-2", title: "Aether Global Wire Distribution", campaignId: "c-1", date: "2026-06-28", time: "08:30 AM EST", type: "Release", refPerson: "Courtney Vance", tags: ["Wire", "Global"] },
    { id: "e-3", title: "Pitching VentureBeat Sustainability", campaignId: "c-2", date: "2026-06-22", time: "11:00 AM EST", type: "Press Pitch", refPerson: "Alex Wilhelm", tags: ["Target Pitch"] },
    { id: "e-4", title: "EcoPR Bi-Weekly Alignment Meeting", campaignId: "c-2", date: "2026-06-24", time: "02:00 PM EST", type: "Meeting", refPerson: "Jennifer Vance", tags: ["Client sync", "Review"] },
    { id: "e-5", title: "Aether GenAI Demo Video Asset Review", campaignId: "c-1", date: "2026-06-29", time: "04:00 PM EST", type: "Release", refPerson: "Elena Rostova", tags: ["Asset App"] }
  ]);

  // Create Event Form state
  const [newEventTitle, setNewEventTitle] = useState("");
  const [newEventDate, setNewEventDate] = useState("2026-06-25");
  const [newEventTime, setNewEventTime] = useState("10:00 AM");
  const [newEventType, setNewEventType] = useState<"Embargo" | "Release" | "Press Pitch" | "Meeting">("Embargo");
  const [newEventRef, setNewEventRef] = useState("Joanna Stern");

  const filteredEvents = events.filter((e) => {
    return selectedEventType === "All" || e.type === selectedEventType;
  });

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;

    const newEv: CalendarEvent = {
      id: `e-${Date.now()}`,
      title: newEventTitle,
      campaignId: "c-1",
      date: newEventDate,
      time: newEventTime,
      type: newEventType,
      refPerson: newEventRef,
      tags: ["Dynamic", "Operator Action"]
    };

    setEvents([...events, newEv]);
    setShowEventModal(false);
    setNewEventTitle("");
  };

  return (
    <div className="space-y-6">
      
      {/* Calendar header controller bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        
        {/* Type Toggles list */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          {["All", "Embargo", "Release", "Press Pitch", "Meeting"].map((type) => (
            <button
              key={type}
              id={`calendar-tab-${type.toLowerCase().replace(" ", "-")}`}
              onClick={() => setSelectedEventType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                selectedEventType === type 
                  ? "bg-white dark:bg-slate-800 text-slate-850 dark:text-white shadow-xs" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <button
          id="btn-calendar-add-event"
          onClick={() => setShowEventModal(true)}
          className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Scheduled Alert</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Master Month View (2 Columns) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b pb-3">
            <h3 className="font-bold text-sm font-display flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-500" />
              June 2026 Calendar
            </h3>
            <span className="text-[10px] font-mono text-slate-400">Timezone: America/New_York (EST)</span>
          </div>

          <div className="grid grid-cols-7 gap-2.5 text-center text-[10px] font-mono font-bold text-slate-400">
            <span>SUN</span><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span>
          </div>

          {/* Month grid structure */}
          <div className="grid grid-cols-7 gap-2.5 min-h-[380px]">
            {Array.from({ length: 30 }).map((_, idx) => {
              const day = idx + 1;
              const dateString = `2026-06-${day < 10 ? "0" + day : day}`;
              const dayEvents = filteredEvents.filter(e => e.date === dateString);

              return (
                <div key={idx} className="p-2 border dark:border-slate-850 rounded-xl min-h-20 bg-slate-50/40 dark:bg-slate-900/10 flex flex-col justify-between hover:border-indigo-500/20 hover:scale-101 transition-all">
                  <span className="text-[10px] font-semibold text-slate-400 block font-mono">{day}</span>
                  
                  <div className="space-y-1">
                    {dayEvents.map(e => (
                      <div
                        key={e.id}
                        className={`text-[9px] p-1 rounded font-display leading-tight truncate cursor-pointer font-bold ${
                          e.type === "Embargo" ? "bg-red-500 text-white" :
                          e.type === "Release" ? "bg-indigo-600 text-white" :
                          e.type === "Press Pitch" ? "bg-amber-500 text-zinc-950" : "bg-teal-600 text-white"
                        }`}
                        title={`${e.title} at ${e.time}`}
                      >
                        {e.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action itemized events list (1 Column) */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold font-display text-slate-850 dark:text-slate-100">Live Agenda Items</h3>
            <p className="text-xs text-slate-450">Chronological list of milestones for client distribution approval</p>
          </div>

          <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
            {filteredEvents.map((e) => (
              <div key={e.id} className="p-3.5 rounded-xl bg-slate-50/50 dark:bg-slate-900 border flex items-start gap-3">
                <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                  e.type === "Embargo" ? "bg-red-500" :
                  e.type === "Release" ? "bg-indigo-500" :
                  e.type === "Press Pitch" ? "bg-amber-400" : "bg-teal-500"
                }`}></span>

                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] uppercase font-mono font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-1.5 rounded">{e.type}</span>
                    <span className="text-[9px] font-mono text-slate-400">{e.time}</span>
                  </div>
                  <h4 className="font-semibold text-xs leading-snug">{e.title}</h4>
                  <p className="text-[10px] text-zinc-400">Lead Operator: {e.refPerson}</p>

                  <div className="flex gap-1 pt-1 flex-wrap">
                    {e.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-mono text-slate-450 bg-slate-100 dark:bg-slate-800 px-1.5 rounded">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CREATE EVENT MODAL */}
      {showEventModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl w-full max-w-sm p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="font-display font-bold text-sm">Add Scheduled Alert</h3>
              <button onClick={() => setShowEventModal(false)} className="text-slate-400 hover:text-slate-650">✕</button>
            </div>

            <form onSubmit={handleAddEvent} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Alert Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Forbes Pitch Launch Embargo"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-800 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Date</label>
                  <input
                    type="date"
                    value={newEventDate}
                    onChange={(e) => setNewEventDate(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-855"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Time</label>
                  <input
                    type="text"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-855"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-slate-400">Alert Type</label>
                  <select
                    value={newEventType}
                    onChange={(e: any) => setNewEventType(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-855"
                  >
                    <option value="Embargo">Embargo</option>
                    <option value="Release">Release</option>
                    <option value="Press Pitch">Press Pitch</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-mono font-bold tracking-wide text-zinc-400 font-sans">Lead contact</label>
                  <input
                    type="text"
                    value={newEventRef}
                    onChange={(e) => setNewEventRef(e.target.value)}
                    className="w-full bg-slate-50 border rounded-lg p-2 text-xs text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold cursor-pointer shadow mt-4"
              >
                Catalog Scheduled Alert
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
