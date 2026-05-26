"use client";
import { useEffect, useState } from "react";
import { agents, activityFeed } from "@/lib/data";

const DESK_POSITIONS = [
  { x: 80, y: 120, agent: "Winston" },
  { x: 280, y: 120, agent: "Builder" },
  { x: 480, y: 120, agent: "Scout" },
  { x: 680, y: 120, agent: "Conductor" },
  { x: 180, y: 300, agent: "Postman" },
  { x: 480, y: 300, agent: "Archivist" },
];

const FLOOR_TILES = Array.from({ length: 20 * 10 }, (_, i) => i);

const tickerMessages = [
  "🦁 Winston initialized session — all systems nominal",
  "🔨 Builder subagent completed scaffold task",
  "📮 Postman delivered daily digest to Patty & Coye",
  "🔍 Scout retrieved 3 research results for TheraNovex",
  "🗄️ Archivist updated MEMORY.md with weekly distillation",
  "💛 Heartbeat check: 0 anomalies detected",
  "🚀 New project kicked off: AI Receptionist prototype",
  "✅ Task completed: Workspace bootstrap & config",
  "🔄 Calendar sync triggered — 4 events updated",
  "🧠 Long-term memory distillation complete",
];

export default function Office() {
  const [tick, setTick] = useState(0);
  const [tickerIdx, setTickerIdx] = useState(0);
  const [bobFrames, setBobFrames] = useState<Record<string, number>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
      setTickerIdx(i => (i + 1) % tickerMessages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const frames: Record<string, number> = {};
    agents.forEach((a, i) => {
      frames[a.name] = i;
    });
    setBobFrames(frames);
  }, []);

  return (
    <div className="p-8 max-w-[1400px]">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">The Office</h1>
        <p className="text-[#6060A0] text-sm mt-0.5">Where the magic happens — agent headquarters 🏢</p>
      </div>

      {/* Office visualization */}
      <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-2xl overflow-hidden mb-4">
        {/* Room header bar */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-[#1E1E2E] bg-[#0A0A10]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
          </div>
          <span className="text-xs text-[#5050780] ml-2 font-mono">winston-hq.local — Agent HQ Floor 1</span>
        </div>

        {/* Office scene */}
        <div className="relative overflow-hidden" style={{height:"420px", background:"linear-gradient(180deg, #0C0C18 0%, #0A0A14 100%)"}}>
          {/* Grid floor */}
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "linear-gradient(#F59E0B22 1px, transparent 1px), linear-gradient(90deg, #F59E0B22 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />

          {/* Back wall */}
          <div className="absolute top-0 left-0 right-0 h-16 bg-[#0F0F1E] border-b border-[#2A2A3E]">
            <div className="flex items-center justify-center h-full gap-8">
              {["📊","🖥️","📈","🔒"].map((e,i) => (
                <div key={i} className="text-xl opacity-40">{e}</div>
              ))}
            </div>
          </div>

          {/* Desks and agents */}
          {DESK_POSITIONS.map((desk) => {
            const agent = agents.find(a => a.name === desk.agent);
            if (!agent) return null;
            const isActive = agent.status === "Active";
            const bobOffset = isActive ? Math.sin((tick + (bobFrames[agent.name] || 0)) * 0.8) * 3 : 0;

            return (
              <div key={desk.agent} className="absolute" style={{left: desk.x, top: desk.y}}>
                {/* Desk */}
                <div className="relative">
                  <div className={`w-28 h-16 rounded-lg border flex items-end pb-1 px-2 ${isActive ? "bg-amber-500/8 border-amber-500/20" : "bg-[#111120] border-[#1E1E2E]"}`}>
                    {/* Monitor */}
                    <div className={`w-10 h-8 rounded-sm mx-auto border ${isActive ? "border-amber-500/40 bg-amber-500/10" : "border-[#2A2A3E] bg-[#0A0A14]"} flex items-center justify-center`}>
                      {isActive && (
                        <div className="flex gap-0.5">
                          {[...Array(3)].map((_,i) => (
                            <div key={i} className="w-0.5 rounded-full bg-amber-400 animate-pulse" style={{height:`${8+i*4}px`, animationDelay:`${i*0.2}s`}} />
                          ))}
                        </div>
                      )}
                    </div>
                    {/* Coffee / items */}
                    <div className="absolute right-2 bottom-1 text-sm opacity-60">☕</div>
                  </div>

                  {/* Agent avatar */}
                  <div
                    className="absolute -top-10 left-1/2 -translate-x-1/2 text-center transition-all duration-300"
                    style={{transform: `translateX(-50%) translateY(${bobOffset}px)`}}
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xl border-2 mx-auto ${isActive ? "border-amber-500/60 bg-amber-500/20 shadow-lg shadow-amber-500/20" : "border-[#2A2A3E] bg-[#111120]"}`}>
                      {agent.emoji}
                    </div>
                  </div>

                  {/* Name + status */}
                  <div className="mt-2 text-center">
                    <div className="text-[10px] font-semibold text-white">{agent.name}</div>
                    <div className={`text-[9px] ${isActive ? "text-emerald-400" : "text-[#4040680]"}`}>
                      {isActive ? "● working" : "○ idle"}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Plants / decor */}
          <div className="absolute bottom-4 right-4 text-3xl opacity-40">🌿</div>
          <div className="absolute bottom-4 left-4 text-3xl opacity-40">🌱</div>
          <div className="absolute top-20 right-8 text-2xl opacity-30">🗓️</div>
        </div>

        {/* Activity ticker */}
        <div className="flex items-center gap-3 px-4 py-2.5 bg-[#0A0A10] border-t border-[#1E1E2E]">
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-widest">Live</span>
          </div>
          <div className="overflow-hidden flex-1">
            <div
              key={tickerIdx}
              className="text-xs text-[#9090C0] animate-pulse"
            >
              {tickerMessages[tickerIdx]}
            </div>
          </div>
          <div className="text-[10px] text-[#4040680] flex-shrink-0 font-mono">
            {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Agent Status Grid */}
      <div className="grid grid-cols-6 gap-3">
        {agents.map(agent => (
          <div key={agent.id} className={`bg-[#0D0D14] border rounded-xl p-3 text-center ${agent.status === "Active" ? "border-amber-500/20" : "border-[#1E1E2E]"}`}>
            <div className="text-2xl mb-1">{agent.emoji}</div>
            <div className="text-xs font-semibold text-white">{agent.name}</div>
            <div className="text-[9px] text-[#6060A0] mb-1.5">{agent.role.split(" ")[0]}</div>
            <div className={`inline-flex items-center gap-1 text-[9px] font-medium ${agent.status === "Active" ? "text-emerald-400" : "text-[#5050780]"}`}>
              <div className={`w-1 h-1 rounded-full ${agent.status === "Active" ? "bg-emerald-400 animate-pulse" : "bg-[#3030500]"}`} />
              {agent.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
