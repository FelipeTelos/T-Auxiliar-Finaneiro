import { useState } from "react";
import { motion } from "framer-motion";
import { Save, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import AppLayout from "@/components/AppLayout";

const Profile = () => {
  const { toast } = useToast();
  const stored = JSON.parse(localStorage.getItem("finai-user") || '{"name":"Usuário","email":"usuario@email.com"}');
  const [name, setName] = useState(stored.name || "Usuário");
  const [email] = useState(stored.email || "usuario@email.com");

  return (
    <AppLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-2xl">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">Conta</p>
          <h1 className="text-2xl md:text-3xl font-bold font-display tracking-tight">Perfil</h1>
        </div>
        <Card className="shadow-card border-border/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-8">
              <Avatar className="w-16 h-16 shadow-md">
                <AvatarFallback className="text-lg gradient-primary text-primary-foreground font-display font-bold">
                  {name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold font-display text-lg tracking-tight">{name}</p>
                <p className="text-sm text-muted-foreground">{email}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <Shield className="w-3 h-3 text-primary" />
                  <span className="text-[11px] text-primary font-medium">Conta verificada</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nome completo</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} className="h-10" />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">E-mail</Label>
                <Input value={email} disabled className="h-10 opacity-60" />
              </div>
              <Button
                className="gradient-primary text-primary-foreground font-semibold shadow-glow"
                onClick={() => {
                  localStorage.setItem("finai-user", JSON.stringify({ name, email }));
                  toast({ title: "Perfil atualizado" });
                }}
              >
                <Save className="w-4 h-4 mr-2" />Salvar alterações
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </AppLayout>
  );
};

export default Profile;
