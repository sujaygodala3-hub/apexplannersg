import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Calendar, PlusCircle, BarChart3, Target, Home, BookOpen, Headphones } from "lucide-react";
import VoiceWidget from "@/components/VoiceWidget";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/calendar", label: "Year View", icon: Calendar },
  { to: "/add", label: "Add Planner", icon: PlusCircle },
  { to: "/weekly", label: "Weekly Focus", icon: Target },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/classes", label: "Classes", icon: BookOpen },
  { to: "/podcasts", label: "Podcasts", icon: Headphones },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  if (location.pathname === "/") return <>{children}<VoiceWidget /></>;

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 border-r border-border bg-secondary/30 flex flex-col py-8 px-4 shrink-0">
        <Link to="/" className="font-heading text-xl font-bold tracking-tight mb-10 px-3">
          Apex<span className="text-primary">Planner</span>
        </Link>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.slice(1).map(item => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto px-8 py-8">{children}</div>
      </main>
      <VoiceWidget />
    </div>
  );
}
