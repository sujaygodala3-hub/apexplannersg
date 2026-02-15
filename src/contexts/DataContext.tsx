import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { type ClassInfo, type Task, defaultClasses, generatePresetData } from "@/lib/data";

interface DataContextType {
  classes: ClassInfo[];
  tasks: Task[];
  addClass: (name: string, color: string) => void;
  updateClass: (id: string, name: string, color: string) => void;
  deleteClass: (id: string) => void;
  addTask: (task: Omit<Task, "id">) => void;
  addTasks: (tasks: Omit<Task, "id">[]) => void;
  deleteTask: (id: string) => void;
  replaceWeekTasks: (weekStart: string, weekEnd: string, newTasks: Omit<Task, "id">[]) => void;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [classes, setClasses] = useState<ClassInfo[]>(() => {
    const saved = localStorage.getItem("apex-classes");
    return saved ? JSON.parse(saved) : defaultClasses;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("apex-tasks");
    if (saved) return JSON.parse(saved);
    return generatePresetData(defaultClasses);
  });

  const persist = (cls: ClassInfo[], tsk: Task[]) => {
    localStorage.setItem("apex-classes", JSON.stringify(cls));
    localStorage.setItem("apex-tasks", JSON.stringify(tsk));
  };

  const addClass = useCallback((name: string, color: string) => {
    setClasses(prev => {
      const next = [...prev, { id: `c${Date.now()}`, name, color }];
      persist(next, tasks);
      return next;
    });
  }, [tasks]);

  const updateClass = useCallback((id: string, name: string, color: string) => {
    setClasses(prev => {
      const old = prev.find(c => c.id === id);
      const next = prev.map(c => c.id === id ? { ...c, name, color } : c);
      if (old && old.name !== name) {
        setTasks(t => {
          const updated = t.map(task => task.className === old.name ? { ...task, className: name } : task);
          persist(next, updated);
          return updated;
        });
      } else {
        persist(next, tasks);
      }
      return next;
    });
  }, [tasks]);

  const deleteClass = useCallback((id: string) => {
    setClasses(prev => {
      const cls = prev.find(c => c.id === id);
      const next = prev.filter(c => c.id !== id);
      if (cls) {
        setTasks(t => {
          const updated = t.filter(task => task.className !== cls.name);
          persist(next, updated);
          return updated;
        });
      }
      return next;
    });
  }, []);

  const addTask = useCallback((task: Omit<Task, "id">) => {
    setTasks(prev => {
      const next = [...prev, { ...task, id: `t${Date.now()}` }];
      localStorage.setItem("apex-tasks", JSON.stringify(next));
      return next;
    });
  }, []);

  const addTasks = useCallback((newTasks: Omit<Task, "id">[]) => {
    setTasks(prev => {
      const next = [...prev, ...newTasks.map((t, i) => ({ ...t, id: `t${Date.now()}_${i}` }))];
      localStorage.setItem("apex-tasks", JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => {
      const next = prev.filter(t => t.id !== id);
      localStorage.setItem("apex-tasks", JSON.stringify(next));
      return next;
    });
  }, []);

  const replaceWeekTasks = useCallback((weekStart: string, weekEnd: string, newTasks: Omit<Task, "id">[]) => {
    setTasks(prev => {
      const filtered = prev.filter(t => t.date < weekStart || t.date > weekEnd);
      const next = [...filtered, ...newTasks.map((t, i) => ({ ...t, id: `t${Date.now()}_${i}` }))];
      localStorage.setItem("apex-tasks", JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <DataContext.Provider value={{ classes, tasks, addClass, updateClass, deleteClass, addTask, addTasks, deleteTask, replaceWeekTasks }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
