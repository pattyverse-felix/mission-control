"use client";
import React, { useState } from "react";
import { docs as initialDocs } from "@/lib/data";
import { BookOpen, Search, Folder, Download, Share2, Star, Trash2, Plus } from "lucide-react";
import clsx from "clsx";

const categoryColors: Record<string, string> = {
  "Config": "text-purple-400 bg-purple-500/10",
  "Client Work": "text-emerald-400 bg-emerald-500/10",
  "Automation": "text-blue-400 bg-blue-500/10",
  "Strategy": "text-amber-400 bg-amber-500/10",
  "Architecture": "text-cyan-400 bg-cyan-500/10",
};

export default function Docs() {
  const [docs, setDocs] = useState(initialDocs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [starred, setStarred] = useState<number[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categories = Array.from(new Set(docs.map(d => d.category))).sort();

  const filteredDocs = docs.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.preview.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || d.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleStar = (id: number) => {
    setStarred(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const starredDocs = filteredDocs.filter(d => starred.includes(d.id));
  const otherDocs = filteredDocs.filter(d => !starred.includes(d.id));
  const sortedDocs = [...starredDocs, ...otherDocs];

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
          <BookOpen size={28} className="text-amber-400" />
          Documentation
        </h1>
        <p className="text-[#6060A0] text-sm">Searchable document library. Configuration, client work, architecture, and strategy.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-white mb-1">{docs.length}</div>
          <div className="text-xs text-[#6060A0]">Total Docs</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-amber-400 mb-1">{starred.length}</div>
          <div className="text-xs text-[#6060A0]">Starred</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-slate-400 mb-1">{categories.length}</div>
          <div className="text-xs text-[#6060A0]">Categories</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-lg font-bold text-emerald-400 mb-1">Latest</div>
          <div className="text-xs text-[#6060A0]">{docs[0].date}</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-5 h-fit">
          <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Folder size={14} />
            Categories
          </h2>
          <div className="space-y-1.5">
            <button
              onClick={() => setSelectedCategory(null)}
              className={clsx(
                "w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all",
                !selectedCategory
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                  : "text-[#7070A0] hover:text-white hover:bg-[#111120]"
              )}
            >
              All Docs
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={clsx(
                  "w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all",
                  selectedCategory === cat
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    : "text-[#7070A0] hover:text-white hover:bg-[#111120]"
                )}
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full mr-1.5" style={{
                  backgroundColor: categoryColors[cat]?.split(" ")[0].replace("text-", "").replace("-400", "-500") || "#666"
                }} />
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="col-span-3">
          {/* Search */}
          <div className="mb-6 relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6060A0]" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#111120] border border-[#1E1E2E] text-white placeholder-[#5050780] focus:border-amber-500/30 outline-none transition-all"
            />
          </div>

          {/* Documents List */}
          <div className="space-y-3">
            {sortedDocs.length > 0 ? (
              sortedDocs.map(doc => (
                <div
                  key={doc.id}
                  className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-5 hover:border-[#2E2E3E] transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="flex-1 cursor-pointer"
                      onClick={() => setExpandedId(expandedId === doc.id ? null : doc.id)}
                    >
                      <div className="flex items-start gap-3 mb-2">
                        <BookOpen size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-white">{doc.title}</h3>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className={clsx("text-xs px-2 py-0.5 rounded-full font-medium", categoryColors[doc.category])}>
                              {doc.category}
                            </span>
                            <span className="text-xs text-[#6060A0]">{doc.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-[#8080B0] ml-7">{doc.preview}</p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        onClick={() => toggleStar(doc.id)}
                        className={clsx(
                          "p-2 rounded-lg transition-all",
                          starred.includes(doc.id)
                            ? "text-amber-400 bg-amber-500/10"
                            : "text-[#6060A0] hover:text-amber-400 hover:bg-amber-500/10"
                        )}
                      >
                        <Star size={14} fill={starred.includes(doc.id) ? "currentColor" : "none"} />
                      </button>
                      <button className="p-2 rounded-lg text-[#6060A0] hover:text-amber-400 transition-all">
                        <Share2 size={14} />
                      </button>
                      <button className="p-2 rounded-lg text-[#6060A0] hover:text-red-400 transition-all">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Preview */}
                  {expandedId === doc.id && (
                    <div className="mt-4 pt-4 border-t border-[#1E1E2E]">
                      <div className="text-sm text-[#A0A0C0] space-y-2 max-h-[300px] overflow-y-auto">
                        <p>{doc.preview}</p>
                        <button className="text-amber-400 hover:text-amber-300 text-xs font-medium flex items-center gap-1 mt-2">
                          <Download size={12} />
                          Download PDF
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-[#6060A0]">
                <Search size={32} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">No documents match your search.</p>
                <button className="mt-4 text-amber-400 hover:text-amber-300 text-xs font-medium">
                  ← Try a different search
                </button>
              </div>
            )}
          </div>

          {/* Add Document Button */}
          <div className="mt-6 flex justify-center">
            <button className="px-6 py-3 rounded-lg border border-dashed border-amber-500/20 text-amber-400 hover:bg-amber-500/10 transition-all text-sm font-medium flex items-center gap-2">
              <Plus size={16} />
              Add Document
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
