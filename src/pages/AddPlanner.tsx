import { useState, useRef } from "react";
import { format } from "date-fns";
import { CalendarIcon, Plus, Upload, Loader2, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { assessmentTypes, getClassColor } from "@/lib/data";
import { useData } from "@/contexts/DataContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface PlannerEntry {
  className: string;
  type: string;
  date: Date;
  topic: string;
}

export default function AddPlanner() {
  const { classes, addTasks } = useData();
  const { toast } = useToast();
  const fileRef = useRef<HTMLInputElement>(null);
  const [entries, setEntries] = useState<PlannerEntry[]>([
    { className: classes[0]?.name || "", type: "Homework", date: new Date(), topic: "" },
  ]);
  const [generated, setGenerated] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);

  const updateEntry = (idx: number, field: keyof PlannerEntry, value: any) => {
    setEntries(prev => prev.map((e, i) => i === idx ? { ...e, [field]: value } : e));
  };

  const addEntry = () => {
    setEntries(prev => [...prev, { className: classes[0]?.name || "", type: "Homework", date: new Date(), topic: "" }]);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    setParsing(true);
    try {
      const base64 = await new Promise<string>((resolve) => {
        const r = new FileReader();
        r.onload = () => resolve((r.result as string).split(",")[1]);
        r.readAsDataURL(file);
      });

      const { data, error } = await supabase.functions.invoke("parse-planner", {
        body: { image: base64, classes: classes.map(c => c.name) },
      });

      if (error) throw error;

      if (data?.assignments?.length) {
        const parsed: PlannerEntry[] = data.assignments.map((a: any) => ({
          className: a.className || classes[0]?.name || "",
          type: a.type || "Homework",
          date: a.date ? new Date(a.date) : new Date(),
          topic: a.topic || "",
        }));
        setEntries(parsed);
        toast({ title: "Planner Parsed", description: `Found ${parsed.length} assignments.` });
      } else {
        toast({ title: "No assignments found", description: "Try a clearer image or add manually.", variant: "destructive" });
      }
    } catch (err) {
      console.error("Parse error:", err);
      toast({ title: "AI Parsing", description: "Could not parse image. Add assignments manually.", variant: "destructive" });
    } finally {
      setParsing(false);
    }
  };

  const generatePlan = () => {
    const valid = entries.filter(e => e.topic.trim());
    if (valid.length === 0) return;

    const newTasks = valid.flatMap(entry => {
      const mainTask = { className: entry.className, type: entry.type as any, topic: entry.topic, date: format(entry.date, "yyyy-MM-dd") };
      const prepDays = entry.type === "Exam" ? 6 : entry.type === "Test" ? 4 : entry.type === "Project" ? 5 : entry.type === "Quiz" ? 2 : entry.type === "SAT Practice" ? 7 : 1;
      const studySessions = [];
      for (let i = 1; i <= Math.min(prepDays, 4); i++) {
        const d = new Date(entry.date);
        d.setDate(d.getDate() - i);
        studySessions.push({ className: entry.className, type: "Study Session" as any, topic: `Prep: ${entry.topic}`, date: format(d, "yyyy-MM-dd") });
      }
      return [mainTask, ...studySessions];
    });

    addTasks(newTasks);
    setGenerated(true);
    toast({ title: "Study Plan Generated", description: `Added ${newTasks.length} tasks to your planner.` });
  };

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold mb-8">Add Planner</h1>
      <div className="space-y-6 max-w-2xl">
        {/* Image Upload */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-heading font-semibold mb-4">
            <Upload className="w-4 h-4 inline mr-2" />Upload Planner Image
          </h2>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          {imagePreview ? (
            <div className="space-y-3">
              <img src={imagePreview} alt="Planner" className="rounded-lg max-h-48 object-contain w-full bg-secondary" />
              {parsing && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="w-4 h-4 animate-spin" /> AI is parsing your planner...</div>}
              <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>Replace Image</Button>
            </div>
          ) : (
            <button onClick={() => fileRef.current?.click()} className="w-full border-2 border-dashed border-border rounded-lg py-10 flex flex-col items-center gap-2 hover:border-primary/50 transition-colors">
              <Image className="w-8 h-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Click to upload a planner image</span>
              <span className="text-xs text-muted-foreground">AI will extract assignments automatically</span>
            </button>
          )}
        </div>

        {/* Manual Entry */}
        <h2 className="font-heading font-semibold">Or Add Manually</h2>
        {entries.map((entry, idx) => (
          <div key={idx} className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Class</Label>
                <Select value={entry.className} onValueChange={v => updateEntry(idx, "className", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {classes.map(c => (
                      <SelectItem key={c.id} value={c.name}>
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: `hsl(${c.color})` }} />
                          {c.name}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Type</Label>
                <Select value={entry.type} onValueChange={v => updateEntry(idx, "type", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {assessmentTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !entry.date && "text-muted-foreground")}>
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {entry.date ? format(entry.date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-popover border-border" align="start">
                    <Calendar mode="single" selected={entry.date} onSelect={d => d && updateEntry(idx, "date", d)} className="p-3 pointer-events-auto" />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">Topic</Label>
                <Input placeholder="e.g. Unit 5 Review" value={entry.topic} onChange={e => updateEntry(idx, "topic", e.target.value)} />
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" onClick={addEntry} className="w-full"><Plus className="w-4 h-4 mr-2" /> Add Another</Button>
        <Button className="w-full" size="lg" onClick={generatePlan}>Generate Study Plan</Button>

        {generated && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-heading font-semibold mb-4">✅ Study Plan Generated</h3>
            <p className="text-sm text-muted-foreground">Your assignments and prep days have been added to the calendar and weekly view.</p>
          </div>
        )}
      </div>
    </div>
  );
}
