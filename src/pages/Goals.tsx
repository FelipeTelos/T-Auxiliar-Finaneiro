import { useState } from "react";
import { motion } from "framer-motion";
import { Target, Plus, Pencil, Trash2, Check, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import AppLayout from "@/components/AppLayout";

interface Goal {
  id: number;
  name: string;
  target: number;
  current: number;
  deadline: string;
}

const initialGoals: Goal[] = [
  { id: 1, name: "Reserva de emergência", target: 30000, current: 18500, deadline: "2026-12-31" },
  { id: 2, name: "Viagem Europa", target: 15000, current: 5200, deadline: "2027-06-01" },
  { id: 3, name: "Novo notebook", target: 8000, current: 6400, deadline: "2026-06-01" },
];

const formatCurrency = (v: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

const Goals = () => {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Goal | null>(null);
  const [formName, setFormName] = useState("");
  const [formTarget, setFormTarget] = useState("");
  const [formCurrent, setFormCurrent] = useState("");
  const [formDeadline, setFormDeadline] = useState("");
  const { toast } = useToast();

  const openNew = () => { setEditing(null); setFormName(""); setFormTarget(""); setFormCurrent("0"); setFormDeadline(""); setDialogOpen(true); };
  const openEdit = (g: Goal) => { setEditing(g); setFormName(g.name); setFormTarget(String(g.target)); setFormCurrent(String(g.current)); setFormDeadline(g.deadline); setDialogOpen(true); };

  const handleSave = () => {
    if (!formName || !formTarget) return;
    const data = { name: formName, target: parseFloat(formTarget), current: parseFloat(formCurrent) || 0, deadline: formDeadline };
    if (editing) {
      setGoals(prev => prev.map(g => g.id === editing.id ? { ...g, ...data } : g));
      toast({ title: "Meta atualizada" });
    } else {
      setGoals(prev => [...prev, { id: Date.now(), ...data }]);
      toast({ title: "Meta criada" });
    }
    setDialogOpen(false);
  };

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Planejamento</p>
            <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Metas</h1>
          </div>
          <Button size="sm" className="gradient-primary text-primary-foreground shadow-glow text-xs" onClick={openNew}>
            <Plus className="w-3.5 h-3.5 mr-1.5" />Nova meta
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((g) => {
            const pct = Math.round((g.current / g.target) * 100);
            const remaining = g.target - g.current;
            return (
              <Card key={g.id} className="shadow-card border-border/60 hover:shadow-md transition-all duration-300">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center">
                        <Target className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{g.name}</p>
                        {g.deadline && <p className="text-[11px] text-muted-foreground">Prazo: {new Date(g.deadline + "T12:00:00").toLocaleDateString("pt-BR")}</p>}
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      <button onClick={() => openEdit(g)} className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"><Pencil className="w-3.5 h-3.5" /></button>
                      <button onClick={() => { setGoals(prev => prev.filter(x => x.id !== g.id)); toast({ title: "Meta excluída" }); }} className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex justify-between text-sm tabular-nums">
                      <span className="text-muted-foreground">{formatCurrency(g.current)}</span>
                      <span className="font-semibold">{formatCurrency(g.target)}</span>
                    </div>
                    <Progress value={Math.min(pct, 100)} className="h-2.5" />
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-[10px] font-semibold px-2 py-0.5 rounded-full">
                        <TrendingUp className="w-3 h-3 mr-1" />{pct}%
                      </Badge>
                      <span className="text-[11px] text-muted-foreground">Faltam {formatCurrency(remaining > 0 ? remaining : 0)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader><DialogTitle className="font-display">{editing ? "Editar Meta" : "Nova Meta"}</DialogTitle></DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="space-y-2"><Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nome</Label><Input value={formName} onChange={e => setFormName(e.target.value)} placeholder="Ex: Reserva de emergência" className="h-10" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Valor alvo (R$)</Label><Input type="number" value={formTarget} onChange={e => setFormTarget(e.target.value)} className="h-10" /></div>
                <div className="space-y-2"><Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Valor atual (R$)</Label><Input type="number" value={formCurrent} onChange={e => setFormCurrent(e.target.value)} className="h-10" /></div>
              </div>
              <div className="space-y-2"><Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Prazo</Label><Input type="date" value={formDeadline} onChange={e => setFormDeadline(e.target.value)} className="h-10" /></div>
              <Button onClick={handleSave} className="w-full h-11 gradient-primary text-primary-foreground font-semibold shadow-glow"><Check className="w-4 h-4 mr-2" />{editing ? "Salvar" : "Criar meta"}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>
    </AppLayout>
  );
};

export default Goals;
