import { startOfWeek, addDays, format } from "date-fns";
import { useData } from "@/contexts/DataContext";
import { getClassColor } from "@/lib/data";

export default function WeeklyFocus() {
  const { classes, tasks } = useData();
  const weekStart = startOfWeek(new Date("2026-02-14"), { weekStartsOn: 1 });

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(weekStart, i);
    const dateStr = format(date, "yyyy-MM-dd");
    return {
      label: format(date, "EEE"),
      date: format(date, "MMM d"),
      dateStr,
      tasks: tasks.filter(t => t.date === dateStr).sort((a, b) => a.className.localeCompare(b.className)),
    };
  });

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold mb-8">Weekly Focus</h1>
      <div className="grid grid-cols-7 gap-3">
        {days.map(day => (
          <div key={day.dateStr} className="space-y-2">
            <div className={`text-center pb-2 border-b border-border ${day.dateStr === "2026-02-14" ? "border-primary" : ""}`}>
              <p className="text-xs text-muted-foreground uppercase">{day.label}</p>
              <p className={`text-sm font-semibold ${day.dateStr === "2026-02-14" ? "text-primary" : ""}`}>{day.date}</p>
            </div>
            <div className="space-y-1.5">
              {day.tasks.map(t => (
                <div
                  key={t.id}
                  className="rounded-lg p-2 text-[11px] border"
                  style={{
                    borderColor: `hsl(${getClassColor(classes, t.className)} / 0.3)`,
                    backgroundColor: `hsl(${getClassColor(classes, t.className)} / 0.08)`,
                  }}
                >
                  <p className="font-semibold truncate" style={{ color: `hsl(${getClassColor(classes, t.className)})` }}>
                    {t.className}
                  </p>
                  <p className="text-muted-foreground truncate">{t.topic}</p>
                  <span className="text-[9px] text-muted-foreground">{t.type}</span>
                </div>
              ))}
              {day.tasks.length === 0 && <p className="text-[10px] text-muted-foreground text-center py-4">No tasks</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
