import { Link } from "react-router-dom";
import { PlusCircle, Upload, Calendar, BookOpen, Play, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useData } from "@/contexts/DataContext";
import { calculateBurnout, getRecommendedPodcast, getClassColor } from "@/lib/data";
import { format, startOfWeek, endOfWeek, addDays } from "date-fns";

export default function Dashboard() {
  const { classes, tasks } = useData();
  const today = "2026-02-14";
  const weekStart = startOfWeek(new Date(today), { weekStartsOn: 1 });
  const weekEnd = endOfWeek(new Date(today), { weekStartsOn: 1 });

  // Current week tasks grouped by day
  const weekTasks = tasks
    .filter(t => t.date >= format(weekStart, "yyyy-MM-dd") && t.date <= format(weekEnd, "yyyy-MM-dd"))
    .sort((a, b) => a.date.localeCompare(b.date));

  const dayGroups: Record<string, typeof weekTasks> = {};
  for (let i = 0; i < 7; i++) {
    const d = format(addDays(weekStart, i), "yyyy-MM-dd");
    dayGroups[d] = weekTasks.filter(t => t.date === d);
  }

  const burnout = calculateBurnout(tasks, today);
  const recommended = getRecommendedPodcast(burnout.level);

  const burnoutColors: Record<string, string> = {
    Low: "160 60% 40%", Moderate: "43 80% 55%", High: "30 80% 50%", Extreme: "0 60% 45%",
  };
  const bColor = burnoutColors[burnout.level] || "263 84% 58%";

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Current Week Overview */}
        <div className="bg-card border border-border rounded-lg p-6 lg:col-span-2">
          <h2 className="font-heading font-semibold mb-4">Current Week Overview</h2>
          <div className="grid grid-cols-7 gap-2">
            {Object.entries(dayGroups).map(([date, dayTasks]) => (
              <div key={date} className="space-y-1.5">
                <div className="text-center">
                  <p className="text-[10px] text-muted-foreground uppercase">{format(new Date(date), "EEE")}</p>
                  <p className={`text-sm font-semibold ${date === today ? "text-primary" : ""}`}>{format(new Date(date), "d")}</p>
                  <span className="text-[10px] text-muted-foreground">{dayTasks.length} tasks</span>
                </div>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {dayTasks.slice(0, 4).map(t => (
                    <div key={t.id} className="text-[10px] rounded px-1.5 py-1 truncate" style={{ backgroundColor: `hsl(${getClassColor(classes, t.className)} / 0.15)`, color: `hsl(${getClassColor(classes, t.className)})` }}>
                      {t.topic}
                    </div>
                  ))}
                  {dayTasks.length > 4 && <p className="text-[10px] text-muted-foreground text-center">+{dayTasks.length - 4} more</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Burnout Score */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-heading font-semibold mb-4">Burnout Score</h2>
          <div className="flex items-center gap-6">
            <div className="relative w-28 h-28">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" className="stroke-muted" />
                <circle cx="50" cy="50" r="42" fill="none" strokeWidth="8" strokeLinecap="round" style={{ stroke: `hsl(${bColor})` }} strokeDasharray={`${burnout.percentage * 2.64} 264`} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-heading font-bold text-xl">{burnout.percentage}%</span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Burnout Risk</p>
              <p className="font-heading font-semibold text-lg" style={{ color: `hsl(${bColor})` }}>{burnout.level}</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">{burnout.message}</p>
            </div>
          </div>
        </div>

        {/* Podcast Recommendation */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-heading font-semibold mb-4">
            <Headphones className="w-4 h-4 inline mr-2" />Recommended Podcast
          </h2>
          <div className="space-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/15 text-primary">
              {recommended.category}
            </span>
            <h3 className="font-heading font-semibold">{recommended.title}</h3>
            <p className="text-sm text-muted-foreground">{recommended.description}</p>
            <Link to="/podcasts">
              <Button size="sm" variant="outline" className="mt-2"><Play className="w-3.5 h-3.5 mr-1.5" /> Listen Now</Button>
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border rounded-lg p-6 lg:col-span-2">
          <h2 className="font-heading font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Link to="/add"><Button variant="outline" className="w-full h-20 flex flex-col gap-1.5"><PlusCircle className="w-5 h-5" /><span className="text-xs">Add Assignment</span></Button></Link>
            <Link to="/add"><Button variant="outline" className="w-full h-20 flex flex-col gap-1.5"><Upload className="w-5 h-5" /><span className="text-xs">Upload Planner</span></Button></Link>
            <Link to="/calendar"><Button variant="outline" className="w-full h-20 flex flex-col gap-1.5"><Calendar className="w-5 h-5" /><span className="text-xs">Open Calendar</span></Button></Link>
            <Link to="/classes"><Button variant="outline" className="w-full h-20 flex flex-col gap-1.5"><BookOpen className="w-5 h-5" /><span className="text-xs">Manage Classes</span></Button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
