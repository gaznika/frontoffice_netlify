import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, User, Phone, MapPin, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoginDialogProps {
  trigger?: React.ReactNode;
  onLoginSuccess?: (user: any) => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const LoginDialog = ({ trigger, onLoginSuccess, open, onOpenChange }: LoginDialogProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);
        onLoginSuccess?.(data.user);
      }
    } catch (error) {
      console.error("Auth error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      // Redirect to Google OAuth
      window.location.href = "/api/auth/google";
    } catch (error) {
      console.error("Google login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const isControlled = typeof open !== 'undefined';
  return (
    <Dialog {...(isControlled ? { open, onOpenChange } : {})}>
      {trigger && (
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-primary font-semibold">
            {isLogin ? "S'authentifier" : "Créer un compte"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary w-5 h-5" />
                    <Input
                      id="firstName"
                      placeholder="Prénom"
                      className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      required={!isLogin}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary w-4 h-4" />
                    <Input
                      id="lastName"
                      placeholder="Nom"
                      className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      required={!isLogin}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary w-5 h-5" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-accent w-5 h-5" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+213 XXX XXX XXX"
                      className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required={!isLogin}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-accent w-5 h-5" />
                    <Input
                      id="address"
                      placeholder="Votre adresse complète"
                      className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      required={!isLogin}
                    />
                  </div>
                </div>
              </>
            )}

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isLoading}
              variant="orange"
            >
              {isLoading ? "Chargement..." : (isLogin ? "S'authentifier" : "Créer le compte")}
            </Button>
          </form>

          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline"
            >
              {isLogin ? "Pas de compte ? S'inscrire" : "Déjà un compte ? S'authentifier"}
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Ou
              </span>
            </div>
          </div>
          
          <Button
            onClick={handleGoogleLogin}
            variant="outline"
            className="w-full"
            disabled={isLoading}
            aria-label="Continuer avec Google"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path fill="#4285F4" d="M21.35 11.1h-9.18v2.98h5.26c-.23 1.38-1.58 4.04-5.26 4.04-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.99 3.8 15.01 3 12.17 3 6.99 3 2.79 7.03 2.79 12.27S6.99 21.54 12.17 21.54c5.18 0 8.59-3.64 8.59-8.77 0-.59-.07-1.04-.18-1.67z"/>
              <path fill="#34A853" d="M3.64 7.9l2.45 1.79c.66-1.56 2.13-3.51 6.08-3.51 1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.99 3.8 15.01 3 12.17 3 7.92 3 4.22 5.42 3.64 7.9z" opacity=".9"/>
              <path fill="#FBBC05" d="M12.17 21.54c3.49 0 6.41-1.15 8.03-3.13l-2.75-2.24c-1.03 1.06-2.42 1.79-5.28 1.79-3.07 0-5.67-2.07-6.47-4.89H2.86v3.06c1.61 3.2 4.98 5.41 9.31 5.41z" opacity=".95"/>
              <path fill="#EA4335" d="M21.35 11.1h-9.18v2.98h5.26c-.26 1.38-1.58 4.04-5.26 4.04-3.07 0-5.67-2.07-6.47-4.89H2.86v3.06c1.61 3.2 4.98 5.41 9.31 5.41 5.18 0 8.59-3.64 8.59-8.77 0-.59-.07-1.04-.18-1.67z" opacity=".9"/>
            </svg>
            Continuer avec Google
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoginDialog;