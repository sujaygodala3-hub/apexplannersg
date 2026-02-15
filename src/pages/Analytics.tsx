import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { useData } from "@/contexts/DataContext";
import { calculateBurnout, getClassColor } from "@/lib/data";
import { AlertTriangle } from "lucide-react";

export default function Analytics() {
  const { classes, tasks } = useData();

  // Workload over weeks (next 8 weeks from today)
  const workloadData = Array.from({ length: 8 }, (_, i) => {
    const start = new Date("2026-02-14");
    start.setDate(start.getDate() + i * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const s = start.toISOString().split("T")[0];
    const e = end.toISOString().split("T")[0];
    return { week: `W${i + 1}`, tasks: tasks.filter(t => t.date >= s && t.date <= e).length };
  });

  // Subject distribution
  const subjectData = classes.map(cls => ({
    name: cls.name,
    value: tasks.filter(t => t.className === cls.name).length,
    color: `hsl(${cls.color})`,
  })).filter(s => s.value > 0);

  // Burnout trend over 8 weeks
  const burnoutTrend = Array.from({ length: 8 }, (_, i) => {
    const d = new Date("2026-02-14");
    d.setDate(d.getDate() + i * 7);
    const b = calculateBurnout(tasks, d.toISOString().split("T")[0]);
    return { week: `W${i + 1}`, risk: b.percentage };
  });

  const currentBurnout = calculateBurnout(tasks, "2026-02-14");
  const isWarning = currentBurnout.level === "High" || currentBurnout.level === "Extreme";

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold mb-8">Analytics</h1>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Workload Graph */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-heading font-semibold mb-4">Workload Over Time</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={workloadData}>
              <XAxis dataKey="week" tick={{ fill: "hsl(218,11%,65%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(218,11%,65%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "hsl(222,33%,10%)", border: "1px solid hsl(220,13%,20%)", borderRadius: "8px", color: "hsl(220,14%,96%)", fontSize: 12 }} />
              <Bar dataKey="tasks" fill="hsl(263,84%,58%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-heading font-semibold mb-4">Subject Distribution</h2>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={subjectData} dataKey="value" cx="50%" cy="50%" outerRadius={70} innerRadius={40}>
                  {subjectData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5">
              {subjectData.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
                  <span className="text-muted-foreground">{s.name}</span>
                  <span className="font-medium">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Burnout Trend */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-heading font-semibold mb-4">Burnout Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={burnoutTrend}>
              <XAxis dataKey="week" tick={{ fill: "hsl(218,11%,65%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: "hsl(218,11%,65%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "hsl(222,33%,10%)", border: "1px solid hsl(220,13%,20%)", borderRadius: "8px", color: "hsl(220,14%,96%)", fontSize: 12 }} />
              <Line type="monotone" dataKey="risk" stroke="hsl(0,60%,45%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(0,60%,45%)" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Heavy Week Warning */}
        <div className={`bg-card border rounded-lg p-6 ${isWarning ? "border-destructive/50" : "border-border"}`}>
          <h2 className="font-heading font-semibold mb-4">
            {isWarning && <AlertTriangle className="w-4 h-4 inline mr-2 text-destructive" />}
            Heavy Week Warning
          </h2>
          {isWarning ? (
            <div className="space-y-3">
              <div className="px-4 py-2 rounded-lg bg-destructive/15 text-destructive font-heading font-semibold">{currentBurnout.level}</div>
              <p className="text-sm text-muted-foreground">You have an overload week approaching. Consider shifting prep earlier.</p>
              <p className="text-xs text-muted-foreground">{currentBurnout.message}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="px-4 py-2 rounded-lg bg-primary/15 text-primary font-heading font-semibold">{currentBurnout.level}</div>
              <p className="text-sm text-muted-foreground">{currentBurnout.message}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
