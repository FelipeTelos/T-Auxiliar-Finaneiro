import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Pencil, Trash2, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import AppLayout from "@/components/AppLayout";

interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  limit: number;
  spent: number;
}

const ICONS = ["🏠", "🍔", "🚗", "🎮", "💊", "📚", "👔", "💼", "✈️", "💰", "📱", "🎬", "🏋️", "🐕", "🎁", "⚡"];
const COLORS = [
  "hsl(160, 84%, 36%)", "hsl(200, 85%, 48%)", "hsl(262, 68%, 56%)",
  "hsl(38, 92%, 52%)", "hsl(340, 75%, 55%)", "hsl(20, 85%, 55%)",
  "hsl(260, 60%, 50%)", "hsl(180, 70%, 40%)",
];

const initialCategories: Category[] = [
  { id: 1, name: "Moradia", icon: "🏠", color: COLORS[0], limit: 3500, spent: 2800 },
  { id: 2, name: "Alimentação", icon: "🍔", color: COLORS[1], limit: 2000, spent: 1500 },
  { id: 3, name: "Transporte", icon: "🚗", color: COLORS[2], limit: 1000, spent: 800 },
  { id: 4, name: "Lazer", icon: "🎮", color: COLORS[3], limit: 800, spent: 600 },
  { id: 5, name: "Saúde", icon: "💊", color: COLORS[4], limit: 500, spent: 120 },
  { id: 6, name: "Investimentos", icon: "💰", color: COLORS[5], limit: 0, spent: 0 },
];

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const { toast } = useToast();

  const [formName, setFormName] = useState("");
  const [formIcon, setFormIcon] = useState("🏠");
  const [formColor, setFormColor] = useState(COLORS[0]);
  const [formLimit, setFormLimit] = useState("");

  const openNew = () => { setEditing(null); setFormName(""); setFormIcon("🏠"); setFormColor(COLORS[0]); setFormLimit(""); setDialogOpen(true); };
  const openEdit = (cat: Category) => { setEditing(cat); setFormName(cat.name); setFormIcon(cat.icon); setFormColor(cat.color); setFormLimit(cat.limit ? String(cat.limit) : ""); setDialogOpen(true); };

  const handleSave = () => {
    if (!formName) return;
    if (editing) {
      setCategories((prev) => prev.map((c) => c.id === editing.id ? { ...c, name: formName, icon: formIcon, color: formColor, limit: parseFloat(formLimit) || 0 } : c));
      toast({ title: "Categoria atualizada" });
    } else {
      setCategories((prev) => [...prev, { id: Date.now(), name: formName, icon: formIcon, color: formColor, limit: parseFloat(formLimit) || 0, spent: 0 }]);
      toast({ title: "Categoria criada" });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => { setCategories((prev) => prev.filter((c) => c.id !== id)); toast({ title: "Categoria excluída" }); };

  const formatCurrency = (v: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(v);

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Organização</p>
            <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Categorias</h1>
          </div>
          <Button size="sm" className="gradient-primary text-primary-foreground shadow-glow text-xs" onClick={openNew}>
            <Plus className="w-3.5 h-3.5 mr-1.5" />Nova
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const pct = cat.limit > 0 ? Math.round((cat.spent / cat.limit) * 100) : 0;
            const overBudget = pct > 90;
            return (
              <motion.div key={cat.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
                <Card className="shadow-card border-border/60 hover:shadow-md transition-all duration-300">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg" style={{ backgroundColor: cat.color + "15" }}>
                          {cat.icon}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{cat.name}</p>
                          {cat.limit > 0 && (
                            <p className="text-[11px] text-muted-foreground tabular-nums">
                              {formatCurrency(cat.spent)} / {formatCurrency(cat.limit)}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        <button onClick={() => openEdit(cat)} className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"><Pencil className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDelete(cat.id)} className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    {cat.limit > 0 && (
                      <div>
                        <Progress value={Math.min(pct, 100)} className="h-2" style={{ ['--progress-color' as string]: overBudget ? "hsl(0, 72%, 51%)" : cat.color }} />
                        <p className={`text-[11px] mt-2 ${overBudget ? "text-destructive font-semibold" : "text-muted-foreground"}`}>
                          {pct}% do limite utilizado
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">{editing ? "Editar Categoria" : "Nova Categoria"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nome</Label>
                <Input value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="Ex: Alimentação" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ícone</Label>
                <div className="flex flex-wrap gap-2">
                  {ICONS.map((icon) => (
                    <button key={icon} onClick={() => setFormIcon(icon)}
                      className={`w-10 h-10 rounded-lg text-lg flex items-center justify-center border transition-all ${formIcon === icon ? "border-primary bg-accent shadow-glow" : "border-border hover:border-muted-foreground"}`}>
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cor</Label>
                <div className="flex gap-2">
                  {COLORS.map((color) => (
                    <button key={color} onClick={() => setFormColor(color)}
                      className={`w-8 h-8 rounded-full transition-all ${formColor === color ? "ring-2 ring-primary ring-offset-2 ring-offset-background scale-110" : "hover:scale-105"}`}
                      style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Limite mensal (R$)</Label>
                <Input type="number" value={formLimit} onChange={(e) => setFormLimit(e.target.value)} placeholder="0 = sem limite" className="h-10" />
              </div>
              <Button onClick={handleSave} className="w-full h-11 gradient-primary text-primary-foreground font-semibold shadow-glow">
                <Check className="w-4 h-4 mr-2" />{editing ? "Salvar" : "Criar categoria"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>
    </AppLayout>
  );
};

export default Categories;
