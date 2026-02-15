import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useData } from "@/contexts/DataContext";
import { presetColorOptions } from "@/lib/data";

export default function Classes() {
  const { classes, addClass, updateClass, deleteClass } = useData();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [color, setColor] = useState(presetColorOptions[0]);

  const openAdd = () => { setEditId(null); setName(""); setColor(presetColorOptions[0]); setDialogOpen(true); };
  const openEdit = (cls: typeof classes[0]) => { setEditId(cls.id); setName(cls.name); setColor(cls.color); setDialogOpen(true); };

  const save = () => {
    if (!name.trim()) return;
    if (editId) updateClass(editId, name.trim(), color);
    else addClass(name.trim(), color);
    setDialogOpen(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl font-bold">Classes</h1>
        <Button onClick={openAdd}><Plus className="w-4 h-4 mr-2" /> Add Class</Button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {classes.map(cls => (
          <div key={cls.id} className="bg-card border border-border rounded-lg p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg shrink-0" style={{ backgroundColor: `hsl(${cls.color})` }} />
            <div className="flex-1 min-w-0">
              <p className="font-heading font-semibold">{cls.name}</p>
            </div>
            <div className="flex gap-1 shrink-0">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(cls)}>
                <Pencil className="w-3.5 h-3.5" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteClass(cls.id)}>
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-heading">{editId ? "Edit Class" : "Add Class"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input placeholder="Class name" value={name} onChange={e => setName(e.target.value)} />
            <div>
              <p className="text-xs text-muted-foreground mb-2">Pick a color</p>
              <div className="flex flex-wrap gap-2">
                {presetColorOptions.map(c => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`w-8 h-8 rounded-lg border-2 transition-all ${color === c ? "border-primary scale-110" : "border-transparent"}`}
                    style={{ backgroundColor: `hsl(${c})` }}
                  />
                ))}
              </div>
            </div>
            <Button className="w-full" onClick={save}>
              <Check className="w-4 h-4 mr-2" /> {editId ? "Save Changes" : "Add Class"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
