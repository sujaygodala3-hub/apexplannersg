import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useData } from "@/contexts/DataContext";
import { getClassColor } from "@/lib/data";

const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function YearView() {
  const [year, setYear] = useState(2026);
  const { classes, tasks } = useData();

  const getMonthDays = (month: number) => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days: (number | null)[] = Array(firstDay === 0 ? 6 : firstDay - 1).fill(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);
    return days;
  };

  const getDateTasks = (month: number, day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return tasks.filter(t => t.date === dateStr);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold">Year View</h1>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setYear(y => y - 1)}><ChevronLeft className="w-4 h-4" /></Button>
          <span className="font-heading font-semibold text-lg">{year}</span>
          <Button variant="ghost" size="icon" onClick={() => setYear(y => y + 1)}><ChevronRight className="w-4 h-4" /></Button>
        </div>
      </div>

      <div className="grid grid-cols-3 lg:grid-cols-4 gap-4">
        {monthNames.map((name, month) => (
          <div key={month} className="bg-card border border-border rounded-lg p-3">
            <h3 className="font-heading text-sm font-semibold mb-2 text-center">{name}</h3>
            <div className="grid grid-cols-7 gap-px text-[9px]">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <div key={i} className="text-center text-muted-foreground font-medium py-0.5">{d}</div>
              ))}
              {getMonthDays(month).map((day, i) => {
                if (!day) return <div key={i} />;
                const dayTasks = getDateTasks(month, day);
                const today = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}` === "2026-02-14";

                if (dayTasks.length === 0) {
                  return (
                    <div key={i} className={`text-center py-0.5 rounded text-muted-foreground ${today ? "bg-primary/20 text-primary font-bold" : ""}`}>
                      {day}
                    </div>
                  );
                }

                return (
                  <Popover key={i}>
                    <PopoverTrigger asChild>
                      <button className={`text-center py-0.5 rounded cursor-pointer hover:bg-secondary transition-colors font-medium ${today ? "bg-primary/20 text-primary" : "text-foreground"}`}>
                        {day}
                        <div className="flex justify-center gap-px mt-px">
                          {dayTasks.slice(0, 3).map((t, j) => (
                            <span key={j} className="w-1 h-1 rounded-full" style={{ backgroundColor: `hsl(${getClassColor(classes, t.className)})` }} />
                          ))}
                        </div>
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56 p-3 bg-popover border-border" side="right" align="start">
                      <p className="text-xs font-semibold mb-2">{name} {day}, {year}</p>
                      <div className="space-y-1.5">
                        {dayTasks.map(t => (
                          <div key={t.id} className="text-[11px] rounded px-2 py-1" style={{ backgroundColor: `hsl(${getClassColor(classes, t.className)} / 0.15)`, color: `hsl(${getClassColor(classes, t.className)})` }}>
                            <span className="font-medium">{t.className}</span> · {t.type}
                            <p className="text-foreground/70 truncate">{t.topic}</p>
                          </div>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
