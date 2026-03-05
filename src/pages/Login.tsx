import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff, TrendingUp, Shield, Zap, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem("finai-auth", "true");
      localStorage.setItem("finai-user", JSON.stringify({ email, name: "Usuário" }));
      toast({ title: "Login realizado com sucesso!" });
      navigate("/dashboard");
      setIsLoading(false);
    }, 800);
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      toast({ title: "E-mail enviado", description: "Verifique sua caixa de entrada para redefinir sua senha." });
      setIsForgotPassword(false);
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Premium Branding */}
      <div className="hidden lg:flex lg:w-[55%] gradient-sidebar relative overflow-hidden items-center justify-center p-16">
        {/* Ambient light effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-info/5 blur-[100px]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, hsl(0 0% 100%) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        <div className="relative z-10 max-w-lg">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-3 mb-12">
              <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center shadow-glow-strong">
                <TrendingUp className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold font-display text-sidebar-accent-foreground tracking-tight">FinAI</h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-sidebar-foreground/50 font-medium">Smart Finance</p>
              </div>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold font-display text-sidebar-accent-foreground mb-5 leading-[1.1]">
              Controle financeiro<br />
              <span className="text-gradient">inteligente</span>
            </h2>
            <p className="text-sidebar-foreground text-lg leading-relaxed mb-12 max-w-md">
              Automatize sua vida financeira com IA. Menos tempo registrando, mais tempo vivendo.
            </p>

            <div className="space-y-5">
              {[
                { icon: Zap, title: "Automação via WhatsApp", desc: "Lançamentos por mensagem natural" },
                { icon: Shield, title: "Segurança total", desc: "Dados protegidos com criptografia" },
                { icon: BarChart3, title: "Insights em tempo real", desc: "Relatórios e análises inteligentes" },
              ].map((feat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-sidebar-accent border border-sidebar-border flex items-center justify-center flex-shrink-0">
                    <feat.icon className="w-[18px] h-[18px] text-sidebar-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-sidebar-accent-foreground">{feat.title}</p>
                    <p className="text-xs text-sidebar-foreground/70">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[400px]"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight">FinAI</h1>
              <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground font-medium">Smart Finance</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold font-display mb-1.5 tracking-tight">
            {isForgotPassword ? "Recuperar senha" : "Bem-vindo de volta"}
          </h2>
          <p className="text-muted-foreground text-sm mb-8">
            {isForgotPassword
              ? "Informe seu e-mail para receber o link de recuperação"
              : "Acesse seu painel financeiro inteligente"}
          </p>

          {isForgotPassword ? (
            <form onSubmit={handleForgotPassword} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="reset-email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">E-mail</Label>
                <Input id="reset-email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11" />
              </div>
              <Button type="submit" className="w-full h-11 gradient-primary text-primary-foreground font-semibold shadow-glow" disabled={isLoading}>
                {isLoading ? "Enviando..." : "Enviar link de recuperação"}
              </Button>
              <button type="button" onClick={() => setIsForgotPassword(false)} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors">
                Voltar ao login
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">E-mail</Label>
                <Input id="email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Senha</Label>
                <div className="relative">
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required className="h-11 pr-10" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex justify-end">
                <button type="button" onClick={() => setIsForgotPassword(true)} className="text-xs text-primary font-medium hover:underline">
                  Esqueci minha senha
                </button>
              </div>
              <Button type="submit" className="w-full h-11 gradient-primary text-primary-foreground font-semibold shadow-glow group" disabled={isLoading}>
                {isLoading ? "Entrando..." : (
                  <>Entrar <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" /></>
                )}
              </Button>
            </form>
          )}

          <p className="text-center text-[11px] text-muted-foreground/60 mt-8">
            Protegido com criptografia de ponta a ponta
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
