"use client";
import React, { useState } from "react";
import { Search, Filter, ChevronRight, Mail, Phone, MapPin, Zap, Eye, Tag, Calendar, TrendingUp, MessageCircle, CheckCircle, Clock } from "lucide-react";

// Sample lead data - will sync with /data/teams/lom/tracking/
const initialLeads = [
  {
    id: "lead_001",
    company_name: "Visiting Angels - Salt Lake City",
    decision_maker: "Sarah Martinez",
    email: "sarah@visitingangels.com",
    phone: "(801) 555-0123",
    segment: "hospice",
    status: "resource_requested",
    status_label: "Resource Requested",
    sent_date: "2026-05-26",
    last_contact: "2026-05-26",
    response: "Hi Felix, this would be helpful for our social workers. Can you send the blurb?",
    notes: "Positive response, interested in placement. Social worker team needs resource.",
    revenue_potential: "$50-200/mo (referral partnership)",
    priority: "high",
    tags: ["hospice", "responding", "ready-to-convert"]
  },
  {
    id: "lead_002",
    company_name: "Encompass Health - Utah",
    decision_maker: "Michelle Chen",
    email: "michelle@encompasshealth.com",
    phone: "(801) 555-0456",
    segment: "hospice",
    status: "sent",
    status_label: "Awaiting Response",
    sent_date: "2026-05-26",
    last_contact: "2026-05-26",
    response: null,
    notes: "Initial outreach sent. Premium hospice provider, likely high-volume referral opportunity.",
    revenue_potential: "$100-300/mo (high-volume potential)",
    priority: "high",
    tags: ["hospice", "high-volume", "large-org"]
  },
  {
    id: "lead_003",
    company_name: "National Hospice Foundation",
    decision_maker: "Director of Partnerships",
    email: "partnerships@nationalhospiceorg",
    phone: "(202) 555-0789",
    segment: "hospice",
    status: "sent",
    status_label: "Awaiting Response",
    sent_date: "2026-05-26",
    last_contact: "2026-05-26",
    response: null,
    notes: "National organization, potential for tier-1 partnership. Mass referral opportunity.",
    revenue_potential: "$500-1K+/mo (strategic partnership)",
    priority: "critical",
    tags: ["hospice", "national-org", "strategic", "high-roi"]
  },
  {
    id: "lead_004",
    company_name: "Military OneSource - Defense",
    decision_maker: "Captain James Rodriguez",
    email: "j.rodriguez@militaryonesource.mil",
    phone: "(703) 555-1234",
    segment: "military",
    status: "sent",
    status_label: "Awaiting Response",
    sent_date: "2026-05-26",
    last_contact: "2026-05-26",
    response: null,
    notes: "First military contact. DoD partnership could unlock large government channel.",
    revenue_potential: "$1K-5K/mo (tier-1 government)",
    priority: "critical",
    tags: ["military", "government", "strategic"]
  },
  {
    id: "lead_005",
    company_name: "Pride Events Coordinating Council",
    decision_maker: "Alex Thompson",
    email: "alex@prideevent.org",
    phone: "(404) 555-5678",
    segment: "lgbtq_travel",
    status: "sent",
    status_label: "Awaiting Response",
    sent_date: "2026-05-26",
    last_contact: "2026-05-26",
    response: null,
    notes: "LGBTQ+ venue network. Multiple pride events across US. Referral potential significant.",
    revenue_potential: "$200-600/mo (multi-event network)",
    priority: "high",
    tags: ["lgbtq", "venues", "multi-location"]
  }
];

const statusColors: Record<string, { bg: string; text: string; icon: string }> = {
  "resource_requested": { bg: "bg-emerald-500/20", text: "text-emerald-400", icon: "✓" },
  "resource_added": { bg: "bg-green-500/20", text: "text-green-400", icon: "💚" },
  "sent": { bg: "bg-blue-500/20", text: "text-blue-400", icon: "📤" },
  "no_response": { bg: "bg-gray-500/20", text: "text-gray-400", icon: "⏳" },
  "right_contact_provided": { bg: "bg-amber-500/20", text: "text-amber-400", icon: "→" },
  "not_relevant": { bg: "bg-slate-500/20", text: "text-slate-400", icon: "✗" },
  "staff_review": { bg: "bg-purple-500/20", text: "text-purple-400", icon: "👀" },
};

const segmentEmoji: Record<string, string> = {
  hospice: "🏥",
  military: "🪖",
  lgbtq_travel: "🌈",
  wedding: "💒",
  immigration: "✈️",
  corporate_hr: "💼",
  ldr_platforms: "💗"
};

const priorityColors: Record<string, string> = {
  critical: "text-red-400 bg-red-500/20",
  high: "text-amber-400 bg-amber-500/20",
  medium: "text-blue-400 bg-blue-500/20",
  low: "text-gray-400 bg-gray-500/20"
};

export default function CRM() {
  const [leads, setLeads] = useState(initialLeads);
  const [filterSegment, setFilterSegment] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLead, setSelectedLead] = useState<typeof initialLeads[0] | null>(initialLeads[0]);
  const [sortBy, setSortBy] = useState<"date" | "priority" | "status">("date");

  // Filter leads
  let filteredLeads = leads
    .filter(l => !filterSegment || l.segment === filterSegment)
    .filter(l => !filterStatus || l.status === filterStatus)
    .filter(l => 
      !searchTerm || 
      l.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.decision_maker.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // Sort leads
  filteredLeads.sort((a, b) => {
    if (sortBy === "priority") {
      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      return (priorityOrder[a.priority as keyof typeof priorityOrder] || 999) - 
             (priorityOrder[b.priority as keyof typeof priorityOrder] || 999);
    }
    if (sortBy === "date") {
      return new Date(b.sent_date).getTime() - new Date(a.sent_date).getTime();
    }
    return 0;
  });

  // Stats
  const stats = {
    total: leads.length,
    responding: leads.filter(l => l.status === "resource_requested").length,
    awaiting: leads.filter(l => l.status === "sent").length,
    converted: leads.filter(l => l.status === "resource_added").length
  };

  return (
    <div className="p-8 max-w-[1600px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">LOM B2B Lead Management</h1>
        <p className="text-[#6060A0] text-sm">Track every outreach, conversation, and partnership opportunity. Real-time CRM synced with daily execution logs.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-white mb-1">{stats.total}</div>
          <div className="text-xs text-[#6060A0]">Total Leads</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-emerald-400 mb-1">{stats.responding}</div>
          <div className="text-xs text-[#6060A0]">Responding</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-blue-400 mb-1">{stats.awaiting}</div>
          <div className="text-xs text-[#6060A0]">Awaiting Response</div>
        </div>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="text-2xl font-bold text-green-400 mb-1">{stats.converted}</div>
          <div className="text-xs text-[#6060A0]">Resource Added</div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4 mb-6">
        <div className="grid grid-cols-12 gap-4">
          {/* Search */}
          <div className="col-span-5 relative">
            <Search size={16} className="absolute left-3 top-3 text-[#5050770]" />
            <input
              type="text"
              placeholder="Search company, contact, email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#111120] border border-[#1E1E2E] rounded-lg text-sm text-white placeholder-[#5050770] focus:outline-none focus:border-amber-500/30"
            />
          </div>

          {/* Segment Filter */}
          <div className="col-span-3">
            <select
              value={filterSegment || ""}
              onChange={(e) => setFilterSegment(e.target.value || null)}
              className="w-full px-3 py-2 bg-[#111120] border border-[#1E1E2E] rounded-lg text-sm text-white focus:outline-none focus:border-amber-500/30"
            >
              <option value="">All Segments</option>
              <option value="hospice">🏥 Hospice</option>
              <option value="military">🪖 Military</option>
              <option value="lgbtq_travel">🌈 LGBTQ+ Travel</option>
              <option value="wedding">💒 Wedding</option>
              <option value="immigration">✈️ Immigration</option>
              <option value="corporate_hr">💼 Corporate HR</option>
              <option value="ldr_platforms">💗 LDR Platforms</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="col-span-3">
            <select
              value={filterStatus || ""}
              onChange={(e) => setFilterStatus(e.target.value || null)}
              className="w-full px-3 py-2 bg-[#111120] border border-[#1E1E2E] rounded-lg text-sm text-white focus:outline-none focus:border-amber-500/30"
            >
              <option value="">All Statuses</option>
              <option value="resource_requested">✓ Resource Requested</option>
              <option value="resource_added">💚 Resource Added</option>
              <option value="sent">📤 Sent</option>
              <option value="no_response">⏳ No Response</option>
              <option value="right_contact_provided">→ Right Contact</option>
              <option value="not_relevant">✗ Not Relevant</option>
            </select>
          </div>

          {/* Sort */}
          <div className="col-span-1">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 bg-[#111120] border border-[#1E1E2E] rounded-lg text-sm text-white focus:outline-none focus:border-amber-500/30"
            >
              <option value="date">Date</option>
              <option value="priority">Priority</option>
              <option value="status">Status</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Lead List */}
        <div className="col-span-1 bg-[#0D0D14] border border-[#1E1E2E] rounded-xl overflow-hidden">
          <div className="sticky top-0 bg-[#111120] border-b border-[#1E1E2E] px-4 py-3">
            <h3 className="text-sm font-bold text-white">Leads ({filteredLeads.length})</h3>
          </div>
          <div className="overflow-y-auto max-h-[calc(100vh-300px)]">
            {filteredLeads.map(lead => (
              <div
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`px-4 py-3 border-b border-[#1A1A28] cursor-pointer transition-all ${
                  selectedLead?.id === lead.id
                    ? "bg-[#16162A] border-l-2 border-l-amber-500"
                    : "hover:bg-[#111120]"
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-lg">{segmentEmoji[lead.segment as keyof typeof segmentEmoji] || "📌"}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{lead.company_name}</p>
                      <p className="text-xs text-[#7070A0] truncate">{lead.decision_maker}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-0.5 rounded text-[10px] font-bold ${priorityColors[lead.priority]}`}>
                    {lead.priority.toUpperCase()}
                  </div>
                </div>
                <div className={`px-2 py-1 rounded text-[10px] font-medium inline-block ${statusColors[lead.status]?.bg} ${statusColors[lead.status]?.text}`}>
                  {statusColors[lead.status]?.icon} {lead.status_label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Details */}
        <div className="col-span-2">
          {selectedLead ? (
            <div className="space-y-4">
              {/* Company Header */}
              <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedLead.company_name}</h2>
                    <p className="text-sm text-[#7070A0] mt-1">Decision-maker: {selectedLead.decision_maker}</p>
                  </div>
                  <div className={`px-3 py-1.5 rounded-lg text-xs font-bold ${statusColors[selectedLead.status]?.bg} ${statusColors[selectedLead.status]?.text}`}>
                    {statusColors[selectedLead.status]?.icon} {selectedLead.status_label}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1E1E2E]">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-[#7070A0]" />
                    <span className="text-sm text-white">{selectedLead.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-[#7070A0]" />
                    <span className="text-sm text-white">{selectedLead.phone}</span>
                  </div>
                </div>

                {/* Tags & Priority */}
                <div className="mt-4 pt-4 border-t border-[#1E1E2E]">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-[#6060A0]">Tags:</span>
                    {selectedLead.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-[#111120] text-[10px] text-[#9090C0] rounded-full border border-[#1E1E2E]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline & Conversation */}
              <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <MessageCircle size={14} /> Conversation History
                </h3>

                <div className="space-y-4">
                  {/* Initial Send */}
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <Mail size={12} className="text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-white font-bold">Initial Outreach Sent</p>
                      <p className="text-xs text-[#7070A0] mt-0.5">{selectedLead.sent_date}</p>
                      <p className="text-xs text-[#9090C0] mt-2 italic">Resource request email sent (segment: {selectedLead.segment})</p>
                    </div>
                  </div>

                  {/* Response (if exists) */}
                  {selectedLead.response && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <MessageCircle size={12} className="text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-white font-bold">Response Received</p>
                        <p className="text-xs text-[#7070A0] mt-0.5">{selectedLead.last_contact}</p>
                        <div className="bg-[#111120] rounded p-3 mt-2 border border-[#1E1E2E]">
                          <p className="text-xs text-[#9090C0] italic">"{selectedLead.response}"</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Notes & Opportunity */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
                  <h3 className="text-sm font-bold text-white mb-3">Notes</h3>
                  <p className="text-xs text-[#9090C0] leading-relaxed">{selectedLead.notes}</p>
                </div>

                <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
                  <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                    <TrendingUp size={14} className="text-amber-400" /> Revenue Potential
                  </h3>
                  <p className="text-sm font-bold text-amber-400">{selectedLead.revenue_potential}</p>
                  <p className="text-xs text-[#7070A0] mt-2">Estimated monthly recurring value if converted to active referral partnership.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                {selectedLead.status === "resource_requested" && (
                  <button className="flex-1 px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm font-medium hover:bg-emerald-500/30 transition-colors">
                    ✓ Mark Resource Sent
                  </button>
                )}
                {selectedLead.status === "sent" && (
                  <button className="flex-1 px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg text-sm font-medium hover:bg-amber-500/30 transition-colors">
                    ⏰ Send Day-3 Follow-up
                  </button>
                )}
                <button className="flex-1 px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-500/30 transition-colors">
                  💬 Add Note
                </button>
                <button className="flex-1 px-4 py-2 bg-[#111120] text-[#9090C0] border border-[#1E1E2E] rounded-lg text-sm font-medium hover:border-amber-500/30 transition-colors">
                  📋 Move to...
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-[#6060A0]">
              <p className="text-sm">Select a lead to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
        <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">
          <Filter size={12} /> Status Legend
        </h4>
        <div className="grid grid-cols-4 gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-[#9090C0]">Resource Requested (hottest)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-[#9090C0]">Resource Added (converted)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-[#9090C0]">Sent (awaiting)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-500"></div>
            <span className="text-[#9090C0]">No Response (follow-up ready)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
