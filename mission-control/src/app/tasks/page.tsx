"use client";
import React, { useState } from "react";
import { tasks as initialTasks } from "@/lib/data";
import { CheckCircle2, Circle, Trash2, Plus, Filter, AlertCircle } from "lucide-react";
import clsx from "clsx";

const columns = [
  { id: "todo", label: "To Do", bg: "bg-slate-900", border: "border-slate-700" },
  { id: "inprogress", label: "In Progress", bg: "bg-blue-900", border: "border-blue-700" },
  { id: "done", label: "Done", bg: "bg-emerald-900", border: "border-emerald-700" },
];

const priorityColors: Record<string, string> = {
  High: "border-red-500/50 bg-red-500/10",
  Medium: "border-amber-500/50 bg-amber-500/10",
  Low: "border-slate-500/50 bg-slate-500/10",
};

const categoryColors: Record<string, string> = {
  "Automation": "text-blue-400 bg-blue-500/10",
  "Vibe Coding": "text-purple-400 bg-purple-500/10",
  "Admin": "text-slate-400 bg-slate-500/10",
  "Client Work": "text-emerald-400 bg-emerald-500/10",
};

export default function TaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [draggedTask, setDraggedTask] = useState<any>(null);
  const [filterPriority, setFilterPriority] = useState<string | null>(null);

  const handleDragStart = (task: any) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (columnId: string) => {
    if (!draggedTask) return;
    setTasks(tasks.map(t => t.id === draggedTask.id ? { ...t, status: columnId } : t));
    setDraggedTask(null);
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = filterPriority ? tasks.filter(t => t.priority === filterPriority) : tasks;

  return (
    <div className="p-8 max-w-[1600px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Task Board</h1>
        <p className="text-[#6060A0] text-sm">Drag tasks between columns. Click to edit. Delete when done.</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-[#7070A0]" />
          <div className="flex gap-2">
            {["All", "High", "Medium", "Low"].map(p => (
              <button
                key={p}
                onClick={() => setFilterPriority(p === "All" ? null : p)}
                className={clsx(
                  "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                  (filterPriority === p || (p === "All" && !filterPriority))
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    : "bg-[#111120] text-[#7070A0] border border-[#1E1E2E] hover:border-amber-500/20"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs text-[#6060A0]">
          {tasks.length} tasks • {tasks.filter(t => t.status === "inprogress").length} in progress • {tasks.filter(t => t.status === "done").length} done
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-3 gap-5">
        {columns.map(col => (
          <div
            key={col.id}
            className={`rounded-xl border ${col.border} bg-[#0D0D14]/50 backdrop-blur-sm min-h-[600px] p-4 transition-all`}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(col.id)}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#1E1E2E]">
              <h2 className="font-semibold text-sm text-white flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${col.id === "done" ? "bg-emerald-400" : col.id === "inprogress" ? "bg-blue-400" : "bg-slate-400"}`} />
                {col.label}
              </h2>
              <span className="text-xs text-[#6060A0]">
                {filteredTasks.filter(t => t.status === col.id).length}
              </span>
            </div>

            {/* Tasks */}
            <div className="space-y-3">
              {filteredTasks
                .filter(t => t.status === col.id)
                .map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => handleDragStart(task)}
                    className={clsx(
                      "p-4 rounded-lg border bg-[#111120]/80 hover:bg-[#16162A] cursor-grab active:cursor-grabbing transition-all",
                      draggedTask?.id === task.id ? "opacity-50 scale-95" : "opacity-100",
                      priorityColors[task.priority]
                    )}
                  >
                    {/* Task Header */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-start gap-2 flex-1">
                        {task.status === "done" ? (
                          <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <Circle size={16} className="text-[#5050780] flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-white leading-tight">{task.title}</h3>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="text-[#5050780] hover:text-red-400 transition-colors flex-shrink-0 ml-2"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    {/* Task Meta */}
                    <div className="ml-6 space-y-2">
                      <span className={clsx("text-xs px-2 py-0.5 rounded inline-block", categoryColors[task.category])}>
                        {task.category}
                      </span>
                      <p className="text-xs text-[#8080B0] line-clamp-2">{task.description}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-[#1E1E2E]">
                        <div className={clsx("flex items-center gap-1 text-xs", {
                          "text-red-400": new Date(task.due) < new Date() && task.status !== "done",
                          "text-amber-400": new Date(task.due) <= new Date(Date.now() + 86400000) && task.status !== "done",
                          "text-[#6060A0]": task.status === "done"
                        })}>
                          {new Date(task.due) < new Date() && task.status !== "done" ? (
                            <AlertCircle size={12} />
                          ) : null}
                          {task.due}
                        </div>
                        <span className={clsx("px-1.5 py-0.5 text-xs font-medium rounded", {
                          "bg-red-500/20 text-red-400": task.priority === "High",
                          "bg-amber-500/20 text-amber-400": task.priority === "Medium",
                          "bg-slate-500/20 text-slate-400": task.priority === "Low"
                        })}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Add Task Button */}
            <button className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-dashed border-[#3030500] text-[#5050780] hover:text-[#7070A0] hover:border-amber-500/20 transition-all text-sm">
              <Plus size={14} />
              Add task
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
