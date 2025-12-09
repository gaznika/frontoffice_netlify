'use client'

import { useState, useEffect } from 'react'
import { User, LogOut, Menu, X } from 'lucide-react'
import LoginDialog from '@/components/Auth/LoginDialog'

export default function Header() {
  const [user, setUser] = useState<any>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setUser(null)
  }

  const handleLoginSuccess = (userData: any) => {
    setUser(userData)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        
                    {/* Logo */}
                                      <div className="flex items-center space-x-2">
                    <div className="w-44 h-44 overflow-hidden flex items-center justify-center">
                      <img 
                        src="/images/logo.jpg" 
                        alt="GazNika Logo" 
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#solutions" className="text-gray-700 hover:text-primary transition-colors font-medium text-lg relative group">
            Solutions
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#produits" className="text-gray-700 hover:text-primary transition-colors font-medium text-lg relative group">
            Produits
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#equipe" className="text-gray-700 hover:text-primary transition-colors font-medium text-lg relative group">
            Équipe
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="text-gray-700 hover:text-primary transition-colors font-medium text-lg relative group">
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
        </nav>
        
        {/* Actions Desktop */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full border-2 border-primary hover:bg-primary/10 transition-all duration-300">
                <User className="w-5 h-5" />
                <span className="font-medium">{user.firstName || user.email}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium rounded-lg"
                >
                  <LogOut className="w-4 h-4 mr-2 inline" />
                  Se déconnecter
                </button>
              </div>
            </div>
          ) : (
            <button 
              className="btn btn-primary"
              onClick={() => setAuthOpen(true)}
            >
              Se connecter
            </button>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setMenuOpen(false)}>
          <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
              <div className="w-44 h-44 overflow-hidden flex items-center justify-center">
  <img src="/images/logo.jpg" alt="GazNika Logo" className="w-full h-full object-contain" />
</div>

                <button onClick={() => setMenuOpen(false)}>
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <nav className="space-y-4">
                <a href="#solutions" className="block text-lg text-gray-700 hover:text-primary py-2" onClick={() => setMenuOpen(false)}>Solutions</a>
                <a href="#produits" className="block text-lg text-gray-700 hover:text-primary py-2" onClick={() => setMenuOpen(false)}>Produits</a>
                <a href="#equipe" className="block text-lg text-gray-700 hover:text-primary py-2" onClick={() => setMenuOpen(false)}>Équipe</a>
                <a href="#contact" className="block text-lg text-gray-700 hover:text-primary py-2" onClick={() => setMenuOpen(false)}>Contact</a>
              </nav>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                {user ? (
                  <button 
                    className="w-full btn btn-outline justify-start" 
                    onClick={() => { handleLogout(); setMenuOpen(false); }}
                  >
                    <LogOut className="w-4 h-4 mr-2" /> 
                    Se déconnecter
                  </button>
                ) : (
                  <button 
                    className="w-full btn btn-primary" 
                    onClick={() => { setAuthOpen(true); setMenuOpen(false); }}
                  >
                    Se connecter
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Dialog */}
      <LoginDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        onLoginSuccess={(data) => { handleLoginSuccess(data); setAuthOpen(false); }}
      />
    </header>
  )
}

