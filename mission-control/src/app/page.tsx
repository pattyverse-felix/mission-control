"use client";
import { tasks, projects, cronJobs, activityFeed, agents } from "@/lib/data";
import { CheckSquare, FolderOpen, Clock, Brain, Zap, ArrowRight, TrendingUp, Activity } from "lucide-react";

const statCards = [
  { label: "Active Tasks", value: tasks.filter(t => t.status !== "done").length, icon: CheckSquare, color: "amber", sub: `${tasks.filter(t=>t.status==="inprogress").length} in progress` },
  { label: "Projects", value: projects.filter(p=>p.status==="Active").length, icon: FolderOpen, color: "blue", sub: `${projects.length} total` },
  { label: "Scheduled Jobs", value: cronJobs.filter(j=>j.status==="Active").length, icon: Clock, color: "emerald", sub: "running now" },
  { label: "Agents", value: agents.length, icon: Brain, color: "purple", sub: `${agents.filter(a=>a.status==="Active").length} active` },
];

const colorMap: Record<string, string> = {
  amber: "from-amber-500/20 to-amber-500/5 border-amber-500/20 text-amber-400",
  blue: "from-blue-500/20 to-blue-500/5 border-blue-500/20 text-blue-400",
  emerald: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400",
  purple: "from-purple-500/20 to-purple-500/5 border-purple-500/20 text-purple-400",
};

const activityColors: Record<string, string> = {
  build: "bg-amber-400",
  code: "bg-blue-400",
  heartbeat: "bg-emerald-400",
  email: "bg-purple-400",
  search: "bg-cyan-400",
  memory: "bg-pink-400",
  system: "bg-gray-400",
};

export default function Dashboard() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-amber-400/60 text-sm mb-1">
          <Activity size={13} />
          <span>{greeting}, Patty &amp; Coye</span>
        </div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Mission Control</h1>
        <p className="text-[#6060A0] mt-1 text-sm">Winston's Ops Board — everything in one place, always running smooth.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className={`rounded-xl border bg-gradient-to-br p-5 ${colorMap[color]}`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`p-2 rounded-lg bg-white/5`}>
                <Icon size={16} />
              </div>
              <TrendingUp size={12} className="opacity-40 mt-1" />
            </div>
            <div className="text-3xl font-bold text-white mb-0.5">{value}</div>
            <div className="text-sm font-medium opacity-80">{label}</div>
            <div className="text-xs opacity-50 mt-0.5">{sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="col-span-2 bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Recent Activity</h2>
            <span className="text-xs text-[#5050780] flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>
          <div className="space-y-1">
            {activityFeed.map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-2.5 border-b border-[#1A1A28] last:border-0">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${activityColors[item.type] || "bg-gray-400"}`} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-[#8080B0]">{item.agent}</div>
                  <div className="text-sm text-[#C0C0E0] truncate">{item.action}</div>
                </div>
                <span className="text-xs text-[#4040680] flex-shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions + Projects */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-5">
            <h2 className="text-sm font-semibold text-white mb-3">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: "Revenue Dashboard", href: "/revenue", icon: "💰" },
                { label: "Lead CRM", href: "/crm", icon: "📊" },
                { label: "New Task", href: "/tasks", icon: "✅" },
                { label: "New Project", href: "/projects", icon: "📁" },
                { label: "View Schedule", href: "/calendar", icon: "📅" },
              ].map(({ label, href, icon }) => (
                <a key={label} href={href} className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#111120] hover:bg-[#16162A] border border-[#1E1E2E] hover:border-amber-500/20 transition-all group">
                  <div className="flex items-center gap-2 text-sm text-[#9090C0] group-hover:text-white">
                    <span>{icon}</span> {label}
                  </div>
                  <ArrowRight size={12} className="text-[#3030500] group-hover:text-amber-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Active Projects */}
          <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-5">
            <h2 className="text-sm font-semibold text-white mb-3">Active Projects</h2>
            <div className="space-y-3">
              {projects.filter(p => p.status === "Active").slice(0, 3).map(p => (
                <div key={p.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#9090C0] flex items-center gap-1.5">
                      <span>{p.emoji}</span> {p.name}
                    </span>
                    <span className="text-xs text-[#6060A0]">{p.progress}%</span>
                  </div>
                  <div className="h-1 bg-[#1E1E2E] rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-400 transition-all" style={{ width: `${p.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
