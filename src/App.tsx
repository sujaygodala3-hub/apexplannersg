import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "@/contexts/DataContext";
import AppLayout from "@/components/AppLayout";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import YearView from "@/pages/YearView";
import AddPlanner from "@/pages/AddPlanner";
import WeeklyFocus from "@/pages/WeeklyFocus";
import Analytics from "@/pages/Analytics";
import Classes from "@/pages/Classes";
import Podcasts from "@/pages/Podcasts";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <DataProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/calendar" element={<YearView />} />
              <Route path="/add" element={<AddPlanner />} />
              <Route path="/weekly" element={<WeeklyFocus />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/classes" element={<Classes />} />
              <Route path="/podcasts" element={<Podcasts />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </DataProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
