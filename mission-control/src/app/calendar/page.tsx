"use client";
import React, { useState } from "react";
import { cronJobs } from "@/lib/data";
import { Clock, Play, Pause, Edit2, Trash2, Plus } from "lucide-react";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, startOfWeek, endOfWeek } from "date-fns";

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [jobs, setJobs] = useState(cronJobs);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));

  const getJobsForDay = (day: Date) => {
    // Mock: return jobs that might run on this day based on cron
    const dayOfWeek = day.getDay();
    if (dayOfWeek === 0) return jobs.filter(j => j.cron.includes("0"));
    return [];
  };

  return (
    <div className="p-8 max-w-[1400px]">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Calendar & Cron Jobs</h1>
        <p className="text-[#6060A0] text-sm">View scheduled tasks and cron job execution times. All times in EST.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="col-span-2 bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">
              {format(currentDate, "MMMM yyyy")}
            </h2>
            <div className="flex gap-2">
              <button
                onClick={handlePrevMonth}
                className="px-3 py-1.5 rounded-lg bg-[#111120] border border-[#1E1E2E] text-[#7070A0] hover:text-white transition-all text-sm"
              >
                ← Prev
              </button>
              <button
                onClick={handleNextMonth}
                className="px-3 py-1.5 rounded-lg bg-[#111120] border border-[#1E1E2E] text-[#7070A0] hover:text-white transition-all text-sm"
              >
                Next →
              </button>
            </div>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-1 mb-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div key={day} className="text-center text-xs font-semibold text-[#6060A0] py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map(day => {
              const isCurrentMonth = day.getMonth() === currentDate.getMonth();
              const isToday = format(day, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd");
              const dayJobs = getJobsForDay(day);

              return (
                <div
                  key={format(day, "yyyy-MM-dd")}
                  onClick={() => setSelectedDay(day)}
                  className={`
                    aspect-square p-2 rounded-lg border transition-all cursor-pointer
                    ${isCurrentMonth
                      ? "bg-[#111120] border-[#1E1E2E] hover:border-amber-500/30"
                      : "bg-[#0A0A0F] border-[#0A0A0F] opacity-30"
                    }
                    ${isToday ? "border-amber-500 bg-amber-500/10" : ""}
                    ${selectedDay && format(selectedDay, "yyyy-MM-dd") === format(day, "yyyy-MM-dd") ? "border-amber-400 bg-amber-500/20" : ""}
                  `}
                >
                  <div className="text-xs font-semibold text-[#9090C0] mb-1">
                    {format(day, "d")}
                  </div>
                  {dayJobs.length > 0 && (
                    <div className="flex items-center justify-center gap-0.5">
                      <div className="w-1 h-1 rounded-full bg-emerald-400" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-4 pt-4 border-t border-[#1E1E2E] text-xs text-[#6060A0] flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500" /> Today
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" /> Scheduled job
            </div>
          </div>
        </div>

        {/* Cron Jobs */}
        <div className="bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Clock size={18} />
              Active Jobs
            </h2>
            <span className="text-xs text-[#6060A0]">{jobs.filter(j => j.status === "Active").length} running</span>
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {jobs.map(job => (
              <div
                key={job.id}
                className={`p-3 rounded-lg border ${
                  job.status === "Active"
                    ? "bg-emerald-500/10 border-emerald-500/30"
                    : "bg-[#111120] border-[#1E1E2E] opacity-50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xs font-semibold text-white">{job.name}</h3>
                    <p className="text-[10px] text-[#6060A0] mt-0.5">{job.cron}</p>
                  </div>
                  <div className="flex gap-1">
                    {job.status === "Active" ? (
                      <button className="p-1 rounded text-emerald-400 hover:bg-emerald-500/20 transition-all">
                        <Pause size={12} />
                      </button>
                    ) : (
                      <button className="p-1 rounded text-[#7070A0] hover:text-emerald-400 transition-all">
                        <Play size={12} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-[#8080B0]">
                    <span className="text-[#6060A0]">Next:</span> {job.nextRun}
                  </div>
                  <div className="text-[10px] text-[#8080B0]">
                    <span className="text-[#6060A0]">Last:</span> {job.lastRun}
                  </div>
                </div>

                <div className="flex gap-1 mt-2 pt-2 border-t border-[#1E1E2E]">
                  <button className="flex-1 py-1 text-[10px] rounded bg-[#16162A] hover:bg-[#1E1E3A] text-[#7070A0] transition-all flex items-center justify-center gap-1">
                    <Edit2 size={10} /> Edit
                  </button>
                  <button className="flex-1 py-1 text-[10px] rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all flex items-center justify-center gap-1">
                    <Trash2 size={10} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add Job Button */}
          <button className="mt-4 w-full py-2.5 rounded-lg border border-dashed border-[#3030500] text-[#5050780] hover:text-amber-400 hover:border-amber-500/20 transition-all text-sm flex items-center justify-center gap-2">
            <Plus size={14} />
            Add job
          </button>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="mt-6 bg-[#0D0D14] border border-[#1E1E2E] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Upcoming Executions (Next 7 Days)</h2>
        <div className="space-y-2">
          {[
            { time: "Today 3:00 PM", job: "Calendar Sync", status: "Active" },
            { time: "Today 6:00 PM", job: "Daily Digest Report", status: "Active" },
            { time: "Tomorrow 9:00 AM", job: "Daily Email Check", status: "Active" },
            { time: "Sunday 10:00 AM", job: "Weekly Memory Review", status: "Active" },
            { time: "Sunday 12:00 AM", job: "Log Cleanup", status: "Paused" },
          ].map((event, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#111120] border border-[#1E1E2E]">
              <div>
                <p className="text-sm text-white">{event.job}</p>
                <p className="text-xs text-[#6060A0] mt-0.5">{event.time}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                event.status === "Active" 
                  ? "bg-emerald-500/20 text-emerald-400" 
                  : "bg-[#16162A] text-[#6060A0]"
              }`}>
                {event.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
