import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import AppLayout from "@/components/AppLayout";

const SettingsPage = () => (
  <AppLayout>
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-2xl">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Sistema</p>
        <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Configurações</h1>
      </div>
      <Card className="shadow-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-display font-semibold">Notificações</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {[
            { id: "alerts", label: "Alertas de orçamento", desc: "Receba avisos ao atingir limites", on: true },
            { id: "reminders", label: "Lembretes de contas", desc: "Notificações de vencimento próximo", on: true },
            { id: "reports", label: "Relatório semanal por e-mail", desc: "Resumo financeiro toda segunda-feira", on: false },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <div>
                <Label htmlFor={item.id} className="text-sm font-medium">{item.label}</Label>
                <p className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
              <Switch id={item.id} defaultChecked={item.on} />
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="shadow-card border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-display font-semibold">Preferências</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Moeda</p>
              <p className="text-[11px] text-muted-foreground">Formato de exibição monetária</p>
            </div>
            <Badge variant="secondary" className="text-xs font-semibold">BRL (R$)</Badge>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Idioma</p>
              <p className="text-[11px] text-muted-foreground">Idioma da interface</p>
            </div>
            <Badge variant="secondary" className="text-xs font-semibold">Português (BR)</Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  </AppLayout>
);

export default SettingsPage;
