import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Area, AreaChart
} from "recharts";
import AppLayout from "@/components/AppLayout";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const cashflowData = [
  { month: "Jan", entrada: 8500, saida: 5200, saldo: 3300 },
  { month: "Fev", entrada: 9200, saida: 6100, saldo: 3100 },
  { month: "Mar", entrada: 7800, saida: 4900, saldo: 2900 },
  { month: "Abr", entrada: 10500, saida: 7200, saldo: 3300 },
  { month: "Mai", entrada: 9800, saida: 5800, saldo: 4000 },
  { month: "Jun", entrada: 11200, saida: 6500, saldo: 4700 },
];

const dreData = [
  { label: "Receita Bruta", value: 11200 },
  { label: "(-) Impostos", value: -1120 },
  { label: "Receita Líquida", value: 10080 },
  { label: "(-) Despesas Fixas", value: -4200 },
  { label: "(-) Despesas Variáveis", value: -2300 },
  { label: "Resultado Operacional", value: 3580 },
  { label: "(-) Investimentos", value: -1000 },
  { label: "Resultado Final", value: 2580 },
];

const categoryExpenses = [
  { name: "Moradia", value: 2800, color: "hsl(160, 84%, 36%)" },
  { name: "Alimentação", value: 1500, color: "hsl(200, 85%, 48%)" },
  { name: "Transporte", value: 800, color: "hsl(262, 68%, 56%)" },
  { name: "Lazer", value: 600, color: "hsl(38, 92%, 52%)" },
  { name: "Saúde", value: 500, color: "hsl(340, 75%, 55%)" },
  { name: "Outros", value: 300, color: "hsl(222, 40%, 60%)" },
];

const tooltipStyle = {
  borderRadius: "0.5rem",
  border: "1px solid hsl(222, 14%, 89%)",
  fontSize: "0.8125rem",
  boxShadow: "0 4px 12px hsl(222 28% 12% / 0.06)",
};

const Reports = () => {
  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Análise</p>
          <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Relatórios</h1>
        </div>

        {/* Cash Flow */}
        <Card className="shadow-card border-border/60">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-display font-semibold">Fluxo de Caixa</CardTitle>
              <Badge variant="outline" className="text-[10px] font-medium">Últimos 6 meses</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={cashflowData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 14%, 89%)" strokeOpacity={0.6} vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="hsl(222, 10%, 46%)" tickLine={false} axisLine={false} />
                <YAxis fontSize={11} stroke="hsl(222, 10%, 46%)" tickFormatter={(v) => `${v / 1000}k`} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={tooltipStyle} />
                <Bar dataKey="entrada" fill="hsl(160, 84%, 36%)" radius={[5, 5, 0, 0]} name="Entradas" />
                <Bar dataKey="saida" fill="hsl(0, 72%, 51%)" radius={[5, 5, 0, 0]} name="Saídas" opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* DRE */}
          <Card className="shadow-card border-border/60">
            <CardHeader className="pb-2"><CardTitle className="text-sm font-display font-semibold">DRE Pessoal Simplificada</CardTitle></CardHeader>
            <CardContent className="pt-2">
              <div className="space-y-0">
                {dreData.map((item, i) => {
                  const isTotal = item.label.includes("Resultado") || item.label.includes("Receita Líquida");
                  return (
                    <div key={i} className={`flex justify-between py-2.5 text-sm ${isTotal ? "font-semibold border-t border-border/60 pt-3 mt-1" : ""}`}>
                      <span className={isTotal ? "text-foreground" : "text-muted-foreground"}>{item.label}</span>
                      <span className={`tabular-nums ${item.value >= 0 ? "text-primary" : "text-destructive"}`}>
                        {item.value < 0 ? "-" : ""}{formatCurrency(Math.abs(item.value))}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Category Breakdown */}
          <Card className="shadow-card border-border/60">
            <CardHeader className="pb-2"><CardTitle className="text-sm font-display font-semibold">Despesas por Categoria</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center pt-0">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categoryExpenses} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3} strokeWidth={0}>
                    {categoryExpenses.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 justify-center">
                {categoryExpenses.map((cat) => (
                  <div key={cat.name} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} /> {cat.name}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Evolution */}
        <Card className="shadow-card border-border/60">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-display font-semibold">Evolução do Saldo</CardTitle></CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={cashflowData}>
                <defs>
                  <linearGradient id="saldoGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(160, 84%, 36%)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="hsl(160, 84%, 36%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 14%, 89%)" strokeOpacity={0.6} vertical={false} />
                <XAxis dataKey="month" fontSize={11} stroke="hsl(222, 10%, 46%)" tickLine={false} axisLine={false} />
                <YAxis fontSize={11} stroke="hsl(222, 10%, 46%)" tickFormatter={(v) => `${v / 1000}k`} tickLine={false} axisLine={false} />
                <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="saldo" stroke="hsl(160, 84%, 36%)" strokeWidth={2.5} fill="url(#saldoGradient)" dot={{ r: 4, fill: "hsl(160, 84%, 36%)", strokeWidth: 2, stroke: "hsl(0, 0%, 100%)" }} name="Saldo" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>
    </AppLayout>
  );
};

export default Reports;
