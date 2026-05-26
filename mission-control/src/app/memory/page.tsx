"use client";
import React, { useState } from "react";
import { memoryFiles, longTermMemory } from "@/lib/data";
import { Brain, Search, Tag, Calendar, ChevronRight, Lock } from "lucide-react";
import clsx from "clsx";

const tagColors: Record<string, string> = {
  "bootstrap": "bg-amber-500/20 text-amber-400",
  "setup": "bg-blue-500/20 text-blue-400",
  "email": "bg-emerald-500/20 text-emerald-400",
  "automation": "bg-purple-500/20 text-purple-400",
  "theraovex": "bg-pink-500/20 text-pink-400",
  "planning": "bg-slate-500/20 text-slate-400",
  "architecture": "bg-cyan-500/20 text-cyan-400",
  "agents": "bg-indigo-500/20 text-indigo-400",
  "strategy": "bg-lime-500/20 text-lime-400",
};

export default function Memory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [showLongTerm, setShowLongTerm] = useState(false);

  const filteredMemories = memoryFiles.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.preview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || m.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const allTags = Array.from(new Set(memoryFiles.flatMap(m => m.tags))).sort();

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
          <Brain size={28} className="text-purple-400" />
          Memory
        </h1>
        <p className="text-[#6060A0] text-sm">Daily logs, searchable memory files, and long-term knowledge base.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-white mb-1">{memoryFiles.length}</div>
          <div className="text-xs text-[#6060A0]">Daily Logs</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-purple-400 mb-1">{allTags.length}</div>
          <div className="text-xs text-[#6060A0]">Tags</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-amber-400 mb-1">{Math.ceil(memoryFiles.length / 7)}</div>
          <div className="text-xs text-[#6060A0]">Weeks Logged</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-slate-400 mb-1">∞</div>
          <div className="text-xs text-[#6060A0]">Long-term Memory</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6060A0]" />
          <input
            type="text"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#111120] border border-[#1E1E2E] text-white placeholder-[#5050780] focus:border-amber-500/30 outline-none transition-all"
          />
        </div>

        {/* Tag Filter */}
        <div className="flex items-start gap-2 flex-wrap">
          <button
            onClick={() => setSelectedTag(null)}
            className={clsx(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
              !selectedTag
                ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                : "bg-[#111120] text-[#7070A0] border border-[#1E1E2E] hover:border-amber-500/20"
            )}
          >
            All
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
              className={clsx(
                "px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5",
                selectedTag === tag
                  ? tagColors[tag] + " border border-current/50"
                  : "bg-[#111120] text-[#7070A0] border border-[#1E1E2E] hover:border-current/20"
              )}
            >
              <Tag size={12} />
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Daily Logs */}
        <div className="col-span-2 space-y-3">
          <h2 className="text-lg font-semibold text-white mb-4">Daily Logs</h2>
          {filteredMemories.length > 0 ? (
            filteredMemories.map(memory => (
              <div
                key={memory.id}
                className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-5 hover:border-[#2E2E3E] transition-all cursor-pointer"
                onClick={() => setExpandedId(expandedId === memory.id ? null : memory.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar size={14} className="text-[#6060A0]" />
                      <span className="text-xs text-[#6060A0]">{memory.date}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-white">{memory.title}</h3>
                  </div>
                  <ChevronRight
                    size={16}
                    className={clsx(
                      "text-[#6060A0] transition-transform flex-shrink-0",
                      expandedId === memory.id && "rotate-90"
                    )}
                  />
                </div>

                <p className="text-sm text-[#8080B0] mb-3 line-clamp-2">{memory.preview}</p>

                {/* Tags */}
                <div className="flex items-center gap-2 flex-wrap">
                  {memory.tags.map(tag => (
                    <span
                      key={tag}
                      className={clsx("text-[10px] px-2 py-0.5 rounded-full font-medium", tagColors[tag])}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Expanded Content */}
                {expandedId === memory.id && (
                  <div className="mt-4 pt-4 border-t border-[#1E1E2E]">
                    <p className="text-sm text-[#A0A0C0] whitespace-pre-wrap">{memory.preview}</p>
                    <button className="mt-3 text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1">
                      View full entry →
                    </button>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-[#6060A0]">
              <Search size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No logs match your search.</p>
            </div>
          )}
        </div>

        {/* Long-term Memory */}
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6 max-h-[700px] overflow-y-auto">
          <button
            onClick={() => setShowLongTerm(!showLongTerm)}
            className="w-full flex items-center justify-between mb-4 pb-4 border-b border-[#1E1E2E]"
          >
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Lock size={16} className="text-amber-400" />
              Long-Term Memory
            </h2>
            <ChevronRight
              size={18}
              className={clsx("transition-transform", showLongTerm && "rotate-90")}
            />
          </button>

          {showLongTerm && (
            <div className="text-sm text-[#A0A0C0] space-y-4">
              {longTermMemory.content.split("\n").map((line, i) => {
                const isHeader = line.startsWith("#");
                const isBold = line.startsWith("- **");

                return (
                  <div key={i}>
                    {isHeader ? (
                      <h3 className="text-white font-semibold mt-3 mb-1.5">{line.replace(/^#+\s/, "")}</h3>
                    ) : isBold ? (
                      <div className="text-[#C0C0E0]">{line}</div>
                    ) : line.trim() ? (
                      <div>{line}</div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          )}

          {!showLongTerm && (
            <div className="text-center py-6 text-[#6060A0]">
              <Lock size={24} className="mx-auto mb-2 opacity-30" />
              <p className="text-xs">Click to view long-term memory</p>
              <p className="text-[10px] mt-1">Last updated: {longTermMemory.lastUpdated}</p>
            </div>
          )}

          <button className="mt-4 w-full py-2 rounded-lg border border-dashed border-[#3030500] text-[#5050780] hover:text-amber-400 transition-all text-xs font-medium">
            Add memory entry
          </button>
        </div>
      </div>
    </div>
  );
}
