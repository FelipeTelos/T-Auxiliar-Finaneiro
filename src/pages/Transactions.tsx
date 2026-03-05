import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, ArrowDownRight, Search, Download,
  Plus, Pencil, Trash2, Check
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import AppLayout from "@/components/AppLayout";

interface Transaction {
  id: number;
  description: string;
  category: string;
  amount: number;
  type: "income" | "expense";
  date: string;
}

const initialTransactions: Transaction[] = [
  { id: 1, description: "Salário", category: "Renda", amount: 8500, type: "income", date: "2026-03-01" },
  { id: 2, description: "Aluguel", category: "Moradia", amount: 2800, type: "expense", date: "2026-03-05" },
  { id: 3, description: "Supermercado", category: "Alimentação", amount: 450, type: "expense", date: "2026-03-07" },
  { id: 4, description: "Freelance Design", category: "Renda", amount: 2200, type: "income", date: "2026-03-10" },
  { id: 5, description: "Uber", category: "Transporte", amount: 85, type: "expense", date: "2026-03-12" },
  { id: 6, description: "Netflix", category: "Lazer", amount: 55.9, type: "expense", date: "2026-03-15" },
  { id: 7, description: "Academia", category: "Saúde", amount: 120, type: "expense", date: "2026-03-01" },
  { id: 8, description: "Dividendos", category: "Investimentos", amount: 340, type: "income", date: "2026-03-20" },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const formatDate = (dateStr: string) => {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString("pt-BR");
};

const Transactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const { toast } = useToast();

  const [formDesc, setFormDesc] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formType, setFormType] = useState<"income" | "expense">("expense");
  const [formDate, setFormDate] = useState("");

  const categories = useMemo(() => [...new Set(transactions.map((t) => t.category))], [transactions]);

  const filtered = useMemo(() => {
    let result = transactions.filter((t) => {
      const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      const matchesType = filterType === "all" || t.type === filterType;
      const matchesCat = filterCategory === "all" || t.category === filterCategory;
      return matchesSearch && matchesType && matchesCat;
    });
    result.sort((a, b) => sortBy === "date"
      ? new Date(b.date).getTime() - new Date(a.date).getTime()
      : b.amount - a.amount
    );
    return result;
  }, [transactions, search, filterType, filterCategory, sortBy]);

  const openNew = () => {
    setEditingTx(null);
    setFormDesc(""); setFormCategory(""); setFormAmount(""); setFormType("expense");
    setFormDate(new Date().toISOString().split("T")[0]);
    setDialogOpen(true);
  };

  const openEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setFormDesc(tx.description); setFormCategory(tx.category);
    setFormAmount(String(tx.amount)); setFormType(tx.type); setFormDate(tx.date);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!formDesc || !formCategory || !formAmount || !formDate) return;
    if (editingTx) {
      setTransactions((prev) =>
        prev.map((t) => t.id === editingTx.id
          ? { ...t, description: formDesc, category: formCategory, amount: parseFloat(formAmount), type: formType, date: formDate }
          : t
        )
      );
      toast({ title: "Lançamento atualizado" });
    } else {
      setTransactions((prev) => [
        ...prev,
        { id: Date.now(), description: formDesc, category: formCategory, amount: parseFloat(formAmount), type: formType, date: formDate },
      ]);
      toast({ title: "Lançamento criado" });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: number) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    toast({ title: "Lançamento excluído" });
  };

  const exportCSV = () => {
    const header = "Descrição,Categoria,Tipo,Valor,Data\n";
    const rows = filtered.map((t) =>
      `"${t.description}","${t.category}","${t.type === "income" ? "Receita" : "Despesa"}",${t.amount},${t.date}`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "lancamentos.csv"; a.click();
    URL.revokeObjectURL(url);
    toast({ title: "CSV exportado com sucesso" });
  };

  const totalIncome = filtered.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = filtered.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Financeiro</p>
            <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Lançamentos</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={exportCSV} className="text-xs">
              <Download className="w-3.5 h-3.5 mr-1.5" />CSV
            </Button>
            <Button size="sm" className="gradient-primary text-primary-foreground shadow-glow text-xs" onClick={openNew}>
              <Plus className="w-3.5 h-3.5 mr-1.5" />Novo
            </Button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="stat-card !p-4">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Receitas</p>
            <p className="text-lg font-bold font-display text-primary mt-1">{formatCurrency(totalIncome)}</p>
          </div>
          <div className="stat-card !p-4">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Despesas</p>
            <p className="text-lg font-bold font-display text-destructive mt-1">{formatCurrency(totalExpense)}</p>
          </div>
          <div className="stat-card !p-4 col-span-2 sm:col-span-1">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Saldo</p>
            <p className={`text-lg font-bold font-display mt-1 ${totalIncome - totalExpense >= 0 ? "text-primary" : "text-destructive"}`}>
              {formatCurrency(totalIncome - totalExpense)}
            </p>
          </div>
        </div>

        {/* Filters */}
        <Card className="shadow-card border-border/60">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Buscar lançamentos..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 h-10" />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full sm:w-[140px] h-10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="income">Receitas</SelectItem>
                  <SelectItem value="expense">Despesas</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-full sm:w-[160px] h-10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas categorias</SelectItem>
                  {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={(v) => setSortBy(v as "date" | "amount")}>
                <SelectTrigger className="w-full sm:w-[130px] h-10"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Por data</SelectItem>
                  <SelectItem value="amount">Por valor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* List */}
        <Card className="shadow-card border-border/60">
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {filtered.length === 0 ? (
                <p className="text-center text-muted-foreground py-16 text-sm">Nenhum lançamento encontrado</p>
              ) : (
                filtered.map((tx) => (
                  <div key={tx.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-muted/30 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${tx.type === "income" ? "bg-accent" : "bg-destructive/8"}`}>
                        {tx.type === "income" ? <ArrowUpRight className="w-4 h-4 text-primary" /> : <ArrowDownRight className="w-4 h-4 text-destructive" />}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{tx.description}</p>
                        <p className="text-[11px] text-muted-foreground">{tx.category} · {formatDate(tx.date)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-sm font-semibold tabular-nums whitespace-nowrap ${tx.type === "income" ? "text-primary" : "text-destructive"}`}>
                        {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                      </span>
                      <div className="flex gap-0.5">
                        <button onClick={() => openEdit(tx)} className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDelete(tx.id)} className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-display">{editingTx ? "Editar Lançamento" : "Novo Lançamento"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="grid grid-cols-2 gap-2">
                <Button type="button" variant={formType === "expense" ? "default" : "outline"}
                  className={formType === "expense" ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : ""}
                  onClick={() => setFormType("expense")}>Despesa</Button>
                <Button type="button" variant={formType === "income" ? "default" : "outline"}
                  className={formType === "income" ? "gradient-primary text-primary-foreground" : ""}
                  onClick={() => setFormType("income")}>Receita</Button>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Descrição</Label>
                <Input value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Ex: Supermercado" className="h-10" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Categoria</Label>
                  <Input value={formCategory} onChange={(e) => setFormCategory(e.target.value)} placeholder="Ex: Alimentação" className="h-10" />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Valor (R$)</Label>
                  <Input type="number" value={formAmount} onChange={(e) => setFormAmount(e.target.value)} placeholder="0,00" className="h-10" />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Data</Label>
                <Input type="date" value={formDate} onChange={(e) => setFormDate(e.target.value)} className="h-10" />
              </div>
              <Button onClick={handleSave} className="w-full h-11 gradient-primary text-primary-foreground font-semibold shadow-glow">
                <Check className="w-4 h-4 mr-2" />{editingTx ? "Salvar alterações" : "Criar lançamento"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>
    </AppLayout>
  );
};

export default Transactions;
