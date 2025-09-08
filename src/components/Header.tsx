import { Button } from "@/components/ui/button";
import LoginDialog from "@/components/Auth/LoginDialog";
import { useState, useEffect } from "react";
import { User, LogOut, Menu } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const Header = () => {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Fermer le menu au scroll ou changement d'ancre/navigation
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    // Ferme au premier scroll
    window.addEventListener('scroll', close, { once: true });
    // Ferme si l'URL change (hashchange) ou navigation history
    window.addEventListener('hashchange', close, { once: true });
    window.addEventListener('popstate', close, { once: true });
    return () => {
      window.removeEventListener('scroll', close);
      window.removeEventListener('hashchange', close);
      window.removeEventListener('popstate', close);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  const handleLoginSuccess = (userData: any) => {
    setUser(userData);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border">
      <div className="container mx-auto px-4 h-28 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-20 h-20 overflow-hidden rounded-lg flex items-center justify-center bg-white">
            <img src="/images/logo.jpg" alt="GazNika Logo" className="w-full h-full object-contain" />
          </div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-10">
          <a href="#solutions" className="text-foreground hover:text-primary transition-colors font-medium text-lg relative group">
            Solutions
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#produits" className="text-foreground hover:text-primary transition-colors font-medium text-lg relative group">
            Produits
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#equipe" className="text-foreground hover:text-primary transition-colors font-medium text-lg relative group">
            Équipe
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium text-lg relative group">
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        </nav>
        
        {/* Right side actions (desktop) */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 px-4 py-2 rounded-full border-2 hover:bg-primary/10 transition-all duration-300">
                  <User className="w-5 h-5" />
                  <span className="font-medium">{user.firstName || user.email}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl shadow-lg p-1 border-2">
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 rounded-lg hover:bg-red-50 transition-colors font-medium">
                  <LogOut className="w-4 h-4 mr-2" />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="eco" size="lg" className="font-semibold px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300" onClick={() => setAuthOpen(true)}>
              Se connecter
            </Button>
          )}
        </div>

        {/* Mobile: hamburger to open sliding menu */}
        <div className="md:hidden">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Ouvrir le menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 sm:w-96 bg-white">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <div className="w-20 h-20 overflow-hidden rounded-lg flex items-center justify-center bg-white">
                    <img src="/images/logo.jpg" alt="GazNika Logo" className="w-full h-full object-contain" />
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <a href="#solutions" className="block text-lg text-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>Solutions</a>
                <a href="#produits" className="block text-lg text-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>Produits</a>
                <a href="#equipe" className="block text-lg text-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>Équipe</a>
                <a href="#contact" className="block text-lg text-foreground hover:text-primary" onClick={() => setMenuOpen(false)}>Contact</a>
                <Separator className="my-2" />
                <div>
                  {user ? (
                    <Button variant="outline" className="w-full justify-start" onClick={() => { handleLogout(); setMenuOpen(false); }}>
                      <LogOut className="w-4 h-4 mr-2" /> Se déconnecter
                    </Button>
                  ) : (
                    <Button variant="eco" className="w-full" onClick={() => { setAuthOpen(true); setMenuOpen(false); }}>
                      Se connecter
                    </Button>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        {/* Global controlled Login dialog */}
        <LoginDialog
          open={authOpen}
          onOpenChange={setAuthOpen}
          onLoginSuccess={(data) => { handleLoginSuccess(data); setAuthOpen(false); }}
        />
      </div>
    </header>
  );
};

export default Header;