"use client";
import React, { useState } from "react";
import { TrendingUp, DollarSign, Calendar, Target, Activity, ArrowUpRight } from "lucide-react";

const revenueStreams = [
  {
    id: 1,
    name: "Legal Online Marriage",
    status: "Active",
    baseline: "$0",
    projection_30d: "$500-$2K",
    projection_6mo: "$3K-$12K",
    channel: "B2B Referral Partnerships",
    subagent: "lom_b2b_daily_outreach",
    status_color: "bg-emerald-500/20 text-emerald-400",
    emoji: "💍",
    updated: "2026-05-26",
    metrics: {
      daily_emails: "40-60",
      weekly_responses: "10-25",
      weekly_placements: "5-10",
      conversion_target: "3-5 partnerships/month"
    }
  },
  {
    id: 2,
    name: "Next Driver Prep",
    status: "Monitoring",
    baseline: "$X",
    projection_30d: "$X",
    projection_6mo: "$XXX",
    channel: "Existing SaaS (separate portal)",
    subagent: "—",
    status_color: "bg-amber-500/20 text-amber-400",
    emoji: "🚗",
    updated: "—",
    metrics: {
      status: "Tracking existing revenue",
      next_action: "Evaluate B2B channel"
    }
  },
  {
    id: 3,
    name: "New Revenue Streams",
    status: "Planning",
    baseline: "$0",
    projection_30d: "$0",
    projection_6mo: "$5K-$10K",
    channel: "TBD (agency products/services)",
    subagent: "—",
    status_color: "bg-blue-500/20 text-blue-400",
    emoji: "🎯",
    updated: "—",
    metrics: {
      target_by: "Q3 2026",
      needed_for_goal: "Growth stream"
    }
  }
];

const lomProjectDetails = {
  title: "LOM B2B Outreach — Project Details",
  status: "Live",
  started: "2026-05-26",
  audiences: [
    { name: "Hospice Centers", priority: "Tier 1", leads_available: "~3,000 US" },
    { name: "Military Family Support", priority: "Tier 1", leads_available: "~500+ orgs" },
    { name: "LGBTQ+ Venues & Travel", priority: "Tier 1", leads_available: "~1,200 orgs" },
    { name: "Wedding Planners", priority: "Tier 2", leads_available: "~30,000" },
    { name: "Immigration Attorneys", priority: "Tier 2", leads_available: "~15,000" },
    { name: "Corporate HR", priority: "Tier 2", leads_available: "~600K (filtered)" },
    { name: "LDR Platforms", priority: "Tier 3", leads_available: "~50 + creators" }
  ],
  daily_workflow: [
    { time: "9:00 AM", task: "Scrape 80-120 leads (Apify)", status: "Ready" },
    { time: "9:25 AM", task: "Verify emails (Apify)", status: "Ready" },
    { time: "9:45 AM", task: "Generate personalized emails (Sonnet 4.6)", status: "Ready" },
    { time: "10:15 AM - 1:00 PM", task: "Send staggered (2-3 min apart)", status: "Ready" },
    { time: "All day", task: "Track responses, auto-tag, queue assets", status: "Ready" },
    { time: "EOD", task: "Log metrics, schedule day-3 & day-5 follow-ups", status: "Ready" }
  ]
};

export default function Revenue() {
  const [expandedStream, setExpandedStream] = useState<number | null>(1);

  const totalBaselineMonthly = "$X";
  const totalProjection30d = "$500-2K (LOM channel)";
  const totalProjection6mo = "$3.5K-15K";
  const targetByEOY = "$20,000/month";

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">💰 Revenue Operations</h1>
        <p className="text-[#6060A0] text-sm">Mission: Build a $20K/month conglomerate by 12/31/2026</p>
      </div>

      {/* Target Metrics */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6060A0] font-medium">Target by EOY</div>
            <Target size={16} className="text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white">{targetByEOY}</div>
        </div>

        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6060A0] font-medium">Next 30 Days</div>
            <TrendingUp size={16} className="text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">{totalProjection30d}</div>
        </div>

        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6060A0] font-medium">6 Month View</div>
            <DollarSign size={16} className="text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400">{totalProjection6mo}</div>
        </div>

        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6060A0] font-medium">Active Channels</div>
            <Activity size={16} className="text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-purple-400">3 Streams</div>
        </div>
      </div>

      {/* Revenue Streams */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Revenue Streams</h2>
        <div className="space-y-4">
          {revenueStreams.map(stream => (
            <div
              key={stream.id}
              className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6 cursor-pointer hover:border-[#3E3E5E] transition-colors"
              onClick={() => setExpandedStream(expandedStream === stream.id ? null : stream.id)}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{stream.emoji}</span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{stream.name}</h3>
                    <p className="text-xs text-[#6060A0]">{stream.channel}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-lg text-xs font-medium ${stream.status_color}`}>
                  {stream.status}
                </div>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="bg-[#111120] rounded-lg p-3">
                  <div className="text-xs text-[#7070A0] mb-1">Baseline (Today)</div>
                  <div className="text-sm font-bold text-white">{stream.baseline}</div>
                </div>
                <div className="bg-[#111120] rounded-lg p-3">
                  <div className="text-xs text-[#7070A0] mb-1">30-Day Projection</div>
                  <div className="text-sm font-bold text-white">{stream.projection_30d}</div>
                </div>
                <div className="bg-[#111120] rounded-lg p-3">
                  <div className="text-xs text-[#7070A0] mb-1">6-Month View</div>
                  <div className="text-sm font-bold text-white">{stream.projection_6mo}</div>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedStream === stream.id && (
                <div className="mt-6 pt-6 border-t border-[#1E1E2E]">
                  {stream.id === 1 && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-bold text-white mb-2">Sub-Agent</h4>
                        <p className="text-xs text-[#7070A0]">Task: {stream.subagent}</p>
                        <p className="text-xs text-emerald-400 mt-1">Schedule: Daily 9 AM - 5 PM ET</p>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white mb-2">Daily Performance Targets</h4>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="bg-[#111120] rounded p-2">
                            <div className="text-xs text-[#7070A0]">Emails/Day</div>
                            <div className="text-sm font-bold text-white">{stream.metrics.daily_emails}</div>
                          </div>
                          <div className="bg-[#111120] rounded p-2">
                            <div className="text-xs text-[#7070A0]">Weekly Responses</div>
                            <div className="text-sm font-bold text-white">{stream.metrics.weekly_responses}</div>
                          </div>
                          <div className="bg-[#111120] rounded p-2">
                            <div className="text-xs text-[#7070A0]">Weekly Placements</div>
                            <div className="text-sm font-bold text-white">{stream.metrics.weekly_placements}</div>
                          </div>
                          <div className="bg-[#111120] rounded p-2">
                            <div className="text-xs text-[#7070A0]">Conv. Target</div>
                            <div className="text-sm font-bold text-white">{stream.metrics.conversion_target}</div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white mb-2">B2B Audiences (7 Segments)</h4>
                        <div className="space-y-2">
                          {lomProjectDetails.audiences.map((aud, i) => (
                            <div key={i} className="flex items-center justify-between text-xs bg-[#111120] rounded p-2">
                              <span className="text-white">{aud.name}</span>
                              <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                aud.priority === "Tier 1" ? "bg-emerald-500/20 text-emerald-400" : 
                                aud.priority === "Tier 2" ? "bg-amber-500/20 text-amber-400" :
                                "bg-blue-500/20 text-blue-400"
                              }`}>{aud.priority}</span>
                              <span className="text-[#7070A0]">{aud.leads_available}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white mb-2">Daily Execution (Starting Tomorrow)</h4>
                        <div className="space-y-2">
                          {lomProjectDetails.daily_workflow.map((step, i) => (
                            <div key={i} className="flex items-start gap-3 bg-[#111120] rounded p-2">
                              <div className="text-xs font-mono text-[#7070A0] min-w-fit">{step.time}</div>
                              <div className="flex-1">
                                <p className="text-xs text-white">{step.task}</p>
                              </div>
                              <div className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">{step.status}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded p-3">
                        <p className="text-xs text-emerald-300">
                          ✨ All systems validated and ready. Sub-agent deployment complete. First execution begins tomorrow 9 AM ET.
                        </p>
                      </div>
                    </div>
                  )}

                  {stream.id === 2 && (
                    <div className="text-xs text-[#7070A0]">
                      <p>Existing SaaS product with direct payment processing. Monitoring baseline revenue. B2B channel evaluation planned.</p>
                    </div>
                  )}

                  {stream.id === 3 && (
                    <div className="text-xs text-[#7070A0]">
                      <p>New revenue stream TBD based on opportunity analysis. Target launch Q3 2026 to support $20K/month goal.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Timeline to $20K/Month</h2>
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-blue-500/20 text-blue-400 rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</div>
              <div>
                <h4 className="text-sm font-bold text-white">Week of 5/26 — LOM B2B Launch</h4>
                <p className="text-xs text-[#7070A0] mt-1">Deploy persistent sub-agent. Begin daily lead generation (250-400 emails/week). Test all pipelines.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-500/20 text-amber-400 rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold flex-shrink-0">1</div>
              <div>
                <h4 className="text-sm font-bold text-white">Week of 5/29 — First Responses</h4>
                <p className="text-xs text-[#7070A0] mt-1">First replies & resource placements arrive. Refine templates based on feedback. Identify fastest-converting segments.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-amber-500/20 text-amber-400 rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold flex-shrink-0">2</div>
              <div>
                <h4 className="text-sm font-bold text-white">Week of 6/2 — 6/9 — Resource Placements</h4>
                <p className="text-xs text-[#7070A0] mt-1">5-10 placements by end of week 2. LOM added to resource lists, client packets, vendor guides. Active partnerships forming.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-500/20 text-emerald-400 rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold flex-shrink-0">3-4</div>
              <div>
                <h4 className="text-sm font-bold text-white">Week of 6/16 — 6/30 — Early Revenue</h4>
                <p className="text-xs text-[#7070A0] mt-1">2-3 referral partnerships active. First inbound referrals arriving. Revenue tracking begins. Adjust strategy based on data.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-emerald-500/20 text-emerald-400 rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold flex-shrink-0">5-7</div>
              <div>
                <h4 className="text-sm font-bold text-white">July — December 2026 — Scale & Expand</h4>
                <p className="text-xs text-[#7070A0] mt-1">LOM B2B channel stabilizes at $500-2K/month. Launch Next Driver Prep B2B channel. Identify & build new revenue stream #3. Close gap to $20K/month.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Links */}
      <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
        <h3 className="text-sm font-bold text-white mb-4">📚 Documentation & Tracking</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-xs">
            <p className="text-[#7070A0] mb-1">Strategy Files:</p>
            <ul className="space-y-1 text-blue-400">
              <li>• LOM_B2B_OUTREACH_FINAL.md</li>
              <li>• LOM_B2B_OUTREACH_CONFIG.json</li>
              <li>• OPERATIONS_DASHBOARD.md</li>
            </ul>
          </div>
          <div className="text-xs">
            <p className="text-[#7070A0] mb-1">Execution Logs (Daily):</p>
            <ul className="space-y-1 text-blue-400">
              <li>• /data/teams/lom/leads/</li>
              <li>• /data/teams/lom/tracking/</li>
              <li>• /data/teams/lom/reports/ (Fridays)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
