import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Wallet, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight,
  Calendar, Bell, Target, DollarSign
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AppLayout from "@/components/AppLayout";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Area, AreaChart
} from "recharts";

const monthlyData = [
  { name: "Jan", receitas: 8500, despesas: 5200 },
  { name: "Fev", receitas: 9200, despesas: 6100 },
  { name: "Mar", receitas: 7800, despesas: 4900 },
  { name: "Abr", receitas: 10500, despesas: 7200 },
  { name: "Mai", receitas: 9800, despesas: 5800 },
  { name: "Jun", receitas: 11200, despesas: 6500 },
];

const categoryData = [
  { name: "Moradia", value: 2800, color: "hsl(160, 84%, 36%)" },
  { name: "Alimentação", value: 1500, color: "hsl(200, 85%, 48%)" },
  { name: "Transporte", value: 800, color: "hsl(262, 68%, 56%)" },
  { name: "Lazer", value: 600, color: "hsl(38, 92%, 52%)" },
  { name: "Outros", value: 800, color: "hsl(340, 75%, 55%)" },
];

const recentTransactions = [
  { id: 1, desc: "Salário", category: "Renda", amount: 8500, type: "income", date: "01/03/2026" },
  { id: 2, desc: "Aluguel", category: "Moradia", amount: -2800, type: "expense", date: "05/03/2026" },
  { id: 3, desc: "Supermercado", category: "Alimentação", amount: -450, type: "expense", date: "07/03/2026" },
  { id: 4, desc: "Freelance", category: "Renda", amount: 2200, type: "income", date: "10/03/2026" },
  { id: 5, desc: "Uber", category: "Transporte", amount: -85, type: "expense", date: "12/03/2026" },
];

const alerts = [
  { text: "Despesas com Alimentação atingiram 85% do limite", type: "warning" as const },
  { text: "Conta de luz vence em 3 dias", type: "reminder" as const },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

const stagger = {
  container: { show: { transition: { staggerChildren: 0.07 } } },
  item: { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0, 0, 0.2, 1] as const } } },
};

const Dashboard = () => {
  const stats = useMemo(() => [
    { label: "Saldo Atual", value: formatCurrency(24350), icon: Wallet, trend: "+12%", positive: true, accent: "primary" },
    { label: "Receitas do Mês", value: formatCurrency(11200), icon: TrendingUp, trend: "+8%", positive: true, accent: "primary" },
    { label: "Despesas do Mês", value: formatCurrency(6500), icon: TrendingDown, trend: "-3%", positive: true, accent: "destructive" },
    { label: "Saldo do Mês", value: formatCurrency(4700), icon: DollarSign, trend: "+22%", positive: true, accent: "primary" },
  ], []);

  return (
    <AppLayout>
      <motion.div variants={stagger.container} initial="hidden" animate="show" className="space-y-6">
        {/* Header */}
        <motion.div variants={stagger.item} className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Visão geral</p>
            <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Dashboard</h1>
          </div>
          <p className="text-xs text-muted-foreground">Atualizado em tempo real · Março 2026</p>
        </motion.div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <motion.div variants={stagger.item} className="flex flex-col sm:flex-row gap-3">
            {alerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-accent/50 border border-primary/10 text-sm shadow-xs"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Bell className="w-3 h-3 text-primary" />
                </div>
                <span className="text-accent-foreground text-[13px]">{alert.text}</span>
              </div>
            ))}
          </motion.div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={stagger.item}>
              <div className="stat-card">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.accent === "destructive" ? "bg-destructive/8" : "bg-accent"}`}>
                    <stat.icon className={`w-5 h-5 ${stat.accent === "destructive" ? "text-destructive" : "text-primary"}`} />
                  </div>
                  <Badge variant="secondary" className="text-[10px] font-semibold px-2 py-0.5 rounded-full">
                    {stat.positive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                    {stat.trend}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold font-display mt-1 tracking-tight">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <motion.div variants={stagger.item} className="lg:col-span-2">
            <Card className="shadow-card border-border/60">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-display font-semibold">Receitas x Despesas</CardTitle>
                  <Badge variant="outline" className="text-[10px] font-medium">Últimos 6 meses</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={monthlyData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 14%, 89%)" strokeOpacity={0.6} vertical={false} />
                    <XAxis dataKey="name" fontSize={11} stroke="hsl(222, 10%, 46%)" tickLine={false} axisLine={false} />
                    <YAxis fontSize={11} stroke="hsl(222, 10%, 46%)" tickFormatter={(v) => `${v / 1000}k`} tickLine={false} axisLine={false} />
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                      contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(222, 14%, 89%)", fontSize: "0.8125rem", boxShadow: "0 4px 12px hsl(222 28% 12% / 0.06)" }}
                    />
                    <Bar dataKey="receitas" fill="hsl(160, 84%, 36%)" radius={[5, 5, 0, 0]} name="Receitas" />
                    <Bar dataKey="despesas" fill="hsl(0, 72%, 51%)" radius={[5, 5, 0, 0]} name="Despesas" opacity={0.85} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={stagger.item}>
            <Card className="h-full shadow-card border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-display font-semibold">Despesas por Categoria</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center pt-0">
                <ResponsiveContainer width="100%" height={190}>
                  <PieChart>
                    <Pie data={categoryData} cx="50%" cy="50%" innerRadius={52} outerRadius={82} dataKey="value" paddingAngle={3} strokeWidth={0}>
                      {categoryData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(222, 14%, 89%)", fontSize: "0.8125rem" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 justify-center">
                  {categoryData.map((cat) => (
                    <div key={cat.name} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Recent Transactions */}
        <motion.div variants={stagger.item}>
          <Card className="shadow-card border-border/60">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-display font-semibold">Últimos Lançamentos</CardTitle>
              <a href="/transactions" className="text-xs text-primary font-medium hover:underline underline-offset-4">Ver todos →</a>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-0">
                {recentTransactions.map((tx, i) => (
                  <div key={tx.id} className={`flex items-center justify-between py-3.5 ${i < recentTransactions.length - 1 ? "border-b border-border/50" : ""}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${tx.type === "income" ? "bg-accent" : "bg-destructive/8"}`}>
                        {tx.type === "income" ? (
                          <ArrowUpRight className="w-4 h-4 text-primary" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 text-destructive" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{tx.desc}</p>
                        <p className="text-[11px] text-muted-foreground">{tx.category} · {tx.date}</p>
                      </div>
                    </div>
                    <span className={`text-sm font-semibold tabular-nums ${tx.type === "income" ? "text-primary" : "text-destructive"}`}>
                      {tx.type === "income" ? "+" : ""}{formatCurrency(Math.abs(tx.amount))}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </AppLayout>
  );
};

export default Dashboard;
