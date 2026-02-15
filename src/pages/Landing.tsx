import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, ShieldAlert, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Brain,
    title: "Smart Study Distribution",
    desc: "Automatically spreads prep days before exams.",
  },
  {
    icon: ShieldAlert,
    title: "Burnout Detection",
    desc: "Tracks workload intensity and flags overload weeks.",
  },
  {
    icon: Palette,
    title: "Class-Based Planning",
    desc: "Color-coded organization for AP World, Stats, Physics, CSA, SAT.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <header className="flex items-center justify-between px-8 py-5 max-w-6xl mx-auto w-full">
        <span className="font-heading text-xl font-bold tracking-tight">
          Apex<span className="text-primary">Planner</span>
        </span>
        <Link to="/dashboard">
          <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-foreground">
            Dashboard →
          </Button>
        </Link>
      </header>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-6"
        >
          Apex<span className="text-primary">Planner</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10"
        >
          AI-powered academic planning for AP, SAT, and competitive students.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4"
        >
          <Link to="/add">
            <Button size="lg">Start Planning</Button>
          </Link>
          <a href="#features">
            <Button size="lg" variant="outline">
              See How It Works
            </Button>
          </a>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-6 pb-24 grid md:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-card border border-border rounded-lg p-7"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
              <f.icon className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section className="text-center px-6 pb-24">
        <h2 className="font-heading text-3xl font-bold mb-6">
          Take Control of Your Academic Year.
        </h2>
        <Link to="/add">
          <Button size="lg">Create My Plan</Button>
        </Link>
      </section>
    </div>
  );
}
