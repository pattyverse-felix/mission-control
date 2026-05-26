"use client";
import React, { useState } from "react";
import { projects as initialProjects } from "@/lib/data";
import { TrendingUp, Milestone, Filter, Plus, ChevronRight } from "lucide-react";
import clsx from "clsx";

const statusColors: Record<string, string> = {
  "Active": "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "Planning": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "Complete": "bg-slate-500/20 text-slate-400 border-slate-500/30",
  "On Hold": "bg-amber-500/20 text-amber-400 border-amber-500/30",
};

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredProjects = filterStatus
    ? projects.filter(p => p.status === filterStatus)
    : projects;

  const activeCount = projects.filter(p => p.status === "Active").length;
  const completeCount = projects.filter(p => p.status === "Complete").length;
  const avgProgress = Math.round(projects.reduce((a, p) => a + p.progress, 0) / projects.length);

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
        <p className="text-[#6060A0] text-sm">Track major initiatives and their progress. Update milestones as you ship.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-white mb-1">{projects.length}</div>
          <div className="text-xs text-[#6060A0]">Total Projects</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-emerald-400 mb-1">{activeCount}</div>
          <div className="text-xs text-[#6060A0]">Active Now</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-slate-400 mb-1">{completeCount}</div>
          <div className="text-xs text-[#6060A0]">Completed</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-amber-400 mb-1">{avgProgress}%</div>
          <div className="text-xs text-[#6060A0]">Avg Progress</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6">
        <Filter size={16} className="text-[#7070A0]" />
        <div className="flex gap-2">
          {["All", "Active", "Planning", "Complete"].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status === "All" ? null : status)}
              className={clsx(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                (filterStatus === status || (status === "All" && !filterStatus))
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "bg-[#111120] text-[#7070A0] border border-[#1E1E2E] hover:border-amber-500/20"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="space-y-4">
        {filteredProjects.map(project => (
          <div
            key={project.id}
            className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6 hover:border-[#2E2E3E] transition-all"
          >
            {/* Project Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{project.emoji}</span>
                  <div>
                    <h2 className="text-lg font-semibold text-white">{project.name}</h2>
                    <p className="text-sm text-[#8080B0] mt-0.5">{project.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={clsx("text-xs px-2.5 py-1 rounded-full border font-medium", statusColors[project.status])}>
                  {project.status}
                </span>
                <button
                  onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                  className="p-2 rounded-lg hover:bg-[#111120] transition-all"
                >
                  <ChevronRight
                    size={18}
                    className={clsx(
                      "transition-transform",
                      expandedId === project.id && "rotate-90"
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs text-[#6060A0]">Progress</div>
                <div className="text-xs font-semibold text-white">{project.progress}%</div>
              </div>
              <div className="h-2 bg-[#111120] rounded-full overflow-hidden border border-[#1E1E2E]">
                <div
                  className="h-full rounded-full transition-all duration-300 bg-gradient-to-r"
                  style={{
                    width: `${project.progress}%`,
                    background: `linear-gradient(to right, ${project.color}, ${project.color}dd)`,
                  }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 pb-4 border-b border-[#1E1E2E]">
              <div>
                <div className="text-xs text-[#6060A0] mb-1">Tasks</div>
                <div className="text-lg font-semibold text-white">{project.tasks}</div>
              </div>
              <div>
                <div className="text-xs text-[#6060A0] mb-1">Last Updated</div>
                <div className="text-sm text-[#8080B0]">{project.updated}</div>
              </div>
              <div>
                <div className="text-xs text-[#6060A0] mb-1">Est. Completion</div>
                <div className="text-sm text-amber-400">
                  {Math.ceil((100 - project.progress) / 10)} weeks
                </div>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedId === project.id && (
              <div className="pt-4 mt-4 border-t border-[#1E1E2E]">
                <div className="space-y-4">
                  {/* Milestones */}
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <Milestone size={14} className="text-amber-400" />
                      Milestones
                    </h3>
                    <div className="space-y-2">
                      {[
                        { name: "Phase 1: Planning", progress: 100, date: "2026-04-30" },
                        { name: "Phase 2: Development", progress: project.progress, date: project.updated },
                        { name: "Phase 3: Testing", progress: 0, date: "TBD" },
                        { name: "Phase 4: Launch", progress: 0, date: "TBD" },
                      ].map((milestone, i) => (
                        <div key={i} className="p-2 rounded-lg bg-[#111120] border border-[#1E1E2E]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-[#9090C0]">{milestone.name}</span>
                            <span className="text-xs text-[#6060A0]">{milestone.date}</span>
                          </div>
                          <div className="h-1 bg-[#0A0A0F] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-amber-500/60 transition-all"
                              style={{ width: `${milestone.progress}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Team */}
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-2">Team</h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      {["Winston 🦁", "Builder 🔨", "Scout 🔍"].map(member => (
                        <div key={member} className="px-2 py-1 rounded-lg bg-[#111120] border border-[#1E1E2E] text-xs text-[#9090C0]">
                          {member}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 px-3 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all text-sm font-medium">
                      Update Progress
                    </button>
                    <button className="flex-1 py-2 px-3 rounded-lg bg-[#111120] text-[#7070A0] border border-[#1E1E2E] hover:border-amber-500/20 transition-all text-sm">
                      Add Milestone
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Project Button */}
      <div className="mt-6 flex justify-center">
        <button className="px-6 py-3 rounded-lg border border-dashed border-amber-500/20 text-amber-400 hover:bg-amber-500/10 transition-all text-sm font-medium flex items-center gap-2">
          <Plus size={16} />
          Add Project
        </button>
      </div>
    </div>
  );
}
