"use client";
import { agents } from "@/lib/data";
import { Cpu, CheckSquare, Crown } from "lucide-react";
import clsx from "clsx";

export default function Team() {
  const primary = agents.find(a => a.name === "Winston")!;
  const subagents = agents.filter(a => a.name !== "Winston");

  return (
    <div className="p-8 max-w-[1400px]">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Team</h1>
        <p className="text-[#6060A0] text-sm mt-0.5">Agent org map — Winston and the subagent crew</p>
      </div>

      {/* Primary Agent */}
      <div className="mb-8">
        <div className="text-xs font-semibold text-[#5050780] uppercase tracking-widest mb-3">Primary Agent</div>
        <div className="bg-[#0D0D14] border-2 border-amber-500/30 rounded-2xl p-6 max-w-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-3xl">
              {primary.emoji}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xl font-bold text-white">{primary.name}</span>
                <Crown size={14} className="text-amber-400" />
              </div>
              <div className="text-sm text-amber-400/80 mb-1">{primary.role}</div>
              <div className="text-xs text-[#6060A0]">{primary.mission}</div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1.5 justify-end mb-1">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400 font-medium">Active</span>
              </div>
              <div className="text-[10px] text-[#5050780]">{primary.tasks} active tasks</div>
              <div className="text-[10px] text-[#4040680] font-mono mt-0.5">{primary.model}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Connector line */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-6 border-l-2 border-dashed border-[#2A2A3E] ml-8 h-6" />
        <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-[#2A2A3E] to-transparent" />
      </div>

      {/* Subagents */}
      <div>
        <div className="text-xs font-semibold text-[#5050780] uppercase tracking-widest mb-3">Subagents</div>
        <div className="grid grid-cols-3 gap-4">
          {subagents.map(agent => (
            <div key={agent.id} className={clsx(
              "bg-[#0D0D14] border rounded-xl p-4 transition-all",
              agent.status === "Active" ? "border-emerald-500/20 hover:border-emerald-500/40" : "border-[#1E1E2E] hover:border-[#2A2A3E]"
            )}>
              <div className="flex items-start gap-3 mb-3">
                <div className={clsx("w-11 h-11 rounded-xl flex items-center justify-center text-2xl",
                  agent.status === "Active" ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-[#111120] border border-[#1E1E2E]"
                )}>
                  {agent.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-white">{agent.name}</div>
                  <div className="text-[11px] text-[#7070A0]">{agent.role}</div>
                </div>
                <div className="flex items-center gap-1">
                  <div className={clsx("w-1.5 h-1.5 rounded-full", agent.status === "Active" ? "bg-emerald-400 animate-pulse" : "bg-[#3030500]")} />
                  <span className={clsx("text-[10px] font-medium", agent.status === "Active" ? "text-emerald-400" : "text-[#5050780]")}>
                    {agent.status}
                  </span>
                </div>
              </div>
              <p className="text-xs text-[#6060A0] leading-relaxed mb-3">{agent.mission}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[#5050780]">
                  <CheckSquare size={10} />
                  <span className="text-[10px]">{agent.tasks} tasks</span>
                </div>
                <div className="flex items-center gap-1 text-[#4040680]">
                  <Cpu size={10} />
                  <span className="text-[10px] font-mono">{agent.model}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
