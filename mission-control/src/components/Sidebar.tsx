"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, CheckSquare, Calendar, FolderOpen,
  Brain, BookOpen, Users, Building2, Zap
} from "lucide-react";
import clsx from "clsx";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tasks", label: "Task Board", icon: CheckSquare },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/memory", label: "Memory", icon: Brain },
  { href: "/docs", label: "Docs", icon: BookOpen },
  { href: "/team", label: "Team", icon: Users },
  { href: "/office", label: "Office", icon: Building2 },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-[#0D0D14] border-r border-[#1E1E2E] flex flex-col z-40">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-[#1E1E2E]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-base">
            🦁
          </div>
          <div>
            <div className="text-sm font-semibold text-white leading-tight">Winston</div>
            <div className="text-[10px] text-amber-400/70 font-medium tracking-wide uppercase">Ops Manager</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        <div className="px-2 pb-1 pt-1">
          <span className="text-[10px] font-semibold text-[#3E3E5A] uppercase tracking-widest">Navigation</span>
        </div>
        {nav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 group",
                active
                  ? "bg-amber-500/15 text-amber-400 border border-amber-500/20"
                  : "text-[#7070A0] hover:text-white hover:bg-[#16162A]"
              )}
            >
              <Icon size={15} className={clsx(active ? "text-amber-400" : "text-[#5050780] group-hover:text-[#A0A0C0]")} />
              {label}
              {active && <div className="ml-auto w-1 h-1 rounded-full bg-amber-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Status */}
      <div className="px-3 py-3 border-t border-[#1E1E2E]">
        <div className="flex items-center gap-2 px-2 py-2 rounded-lg bg-[#111120]">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-40" />
          </div>
          <span className="text-xs text-[#6060A0]">Systems nominal</span>
        </div>
      </div>
    </aside>
  );
}
