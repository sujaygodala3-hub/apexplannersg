import { format } from "date-fns";
import { Headphones, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { podcasts } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

const categoryColors: Record<string, string> = {
  "Partner Series": "263 84% 58%",
  "Wellbeing": "160 60% 40%",
  "Computer Science": "187 70% 50%",
  "Hackathon": "43 80% 55%",
  "Final Episode": "0 60% 45%",
};

export default function Podcasts() {
  const { toast } = useToast();

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Headphones className="w-8 h-8 text-primary" />
        <h1 className="font-heading text-3xl font-bold">Podcasts</h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {podcasts.map(pod => {
          const catColor = categoryColors[pod.category] || "263 84% 58%";
          return (
            <div key={pod.id} className="bg-card border border-border rounded-lg p-6 flex flex-col">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `hsl(${catColor} / 0.15)`, color: `hsl(${catColor})` }}
                >
                  {pod.category}
                </span>
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2 leading-tight">{pod.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 flex-1">{pod.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {format(new Date(pod.publishDate), "MMM d, yyyy")}
                </span>
                <Button
                  size="sm"
                  onClick={() => toast({ title: "Coming Soon", description: `${pod.title} will be available for streaming soon.` })}
                >
                  <Play className="w-3.5 h-3.5 mr-1.5" /> Listen Now
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
