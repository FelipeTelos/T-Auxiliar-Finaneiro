import { motion } from "framer-motion";
import { MessageSquare, Brain, FileSpreadsheet, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AppLayout from "@/components/AppLayout";

const integrations = [
  { name: "WhatsApp", desc: "Envie mensagens como 'gastei 50 no mercado' e o sistema registra automaticamente.", icon: MessageSquare, status: "Em breve" },
  { name: "IA Financeira", desc: "Categorização automática, insights personalizados e previsões de gastos.", icon: Brain, status: "Em breve" },
  { name: "Importar Extrato", desc: "Importe extratos bancários em CSV ou OFX e reconcilie automaticamente.", icon: FileSpreadsheet, status: "Em breve" },
  { name: "Automações", desc: "Regras automáticas para categorizar lançamentos recorrentes.", icon: Zap, status: "Em breve" },
];

const Integrations = () => (
  <AppLayout>
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Automação</p>
        <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Integrações</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((item) => (
          <Card key={item.name} className="shadow-card border-border/60 opacity-80 hover:opacity-100 transition-opacity duration-300">
            <CardContent className="p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm font-display">{item.name}</h3>
                  <Badge variant="secondary" className="text-[10px] font-semibold px-2 py-0.5 rounded-full">{item.status}</Badge>
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  </AppLayout>
);

export default Integrations;
