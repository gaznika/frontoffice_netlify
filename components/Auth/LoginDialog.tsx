'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { authApi } from '@/lib/api'

interface LoginDialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: React.ReactNode
  onLoginSuccess?: (user: any) => void
}

export default function LoginDialog({ 
  open, 
  onOpenChange, 
  trigger, 
  onLoginSuccess 
}: LoginDialogProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  // Reset form when switching between login/register
  useEffect(() => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
      address: ''
    })
    setError('')
  }, [isLogin])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      if (isLogin) {
        // Login
        const response = await authApi.login(formData.email, formData.password)
        if (response.success) {
          localStorage.setItem('user', JSON.stringify(response.user))
          localStorage.setItem('token', response.token)
          onLoginSuccess?.(response.user)
          onOpenChange?.(false)
        } else {
          setError(response.message || 'Erreur de connexion')
        }
      } else {
        // Register
        if (formData.password !== formData.confirmPassword) {
          setError('Les mots de passe ne correspondent pas')
          return
        }

        const response = await authApi.register({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          address: formData.address
        })

        if (response.success) {
          localStorage.setItem('user', JSON.stringify(response.user))
          localStorage.setItem('token', response.token)
          onLoginSuccess?.(response.user)
          onOpenChange?.(false)
        } else {
          setError(response.message || 'Erreur lors de la création du compte')
        }
      }
    } catch (error) {
      setError('Une erreur est survenue. Veuillez réessayer.')
    } finally {
      setIsLoading(false)
    }
  }

  const isControlled = typeof open !== 'undefined'
  const isOpen = isControlled ? open : false
  
  // Block body scroll and interactions when modal is open
  useEffect(() => {
    if (isOpen) {
      // Store current scroll position
      const scrollY = window.scrollY
      
      // Apply styles to prevent scrolling
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.width = '100%'
      document.body.style.overflow = 'hidden'
      
      // Store scroll position for restoration
      document.body.setAttribute('data-scroll-y', scrollY.toString())
      
      // Prevent scroll with keyboard
      const preventScroll = (e: KeyboardEvent) => {
        if ([32, 33, 34, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
          e.preventDefault()
        }
      }
      
      // Prevent scroll with wheel
      const preventWheel = (e: WheelEvent) => {
        e.preventDefault()
      }
      
      // Add event listeners
      document.addEventListener('keydown', preventScroll, { passive: false })
      document.addEventListener('wheel', preventWheel, { passive: false })
      
      // Cleanup function
      return () => {
        document.removeEventListener('keydown', preventScroll)
        document.removeEventListener('wheel', preventWheel)
      }
    } else {
      // Restore scroll position
      const scrollY = document.body.getAttribute('data-scroll-y')
      if (scrollY) {
        document.body.style.position = ''
        document.body.style.top = ''
        document.body.style.width = ''
        document.body.style.overflow = ''
        window.scrollTo(0, parseInt(scrollY))
        document.body.removeAttribute('data-scroll-y')
      }
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.width = ''
      document.body.style.overflow = ''
      document.body.removeAttribute('data-scroll-y')
    }
  }, [isOpen])
  
  if (!isOpen) {
    return trigger ? <>{trigger}</> : null
  }
  
  return (
    <div 
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={() => onOpenChange?.(false)}
      data-modal="true"
    >
      <div 
        className="grid w-full max-w-md gap-4 border border-gray-200 bg-white p-6 shadow-lg duration-200 sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-center text-primary font-semibold flex-1">
              {isLogin ? 'S\'authentifier' : 'Créer un compte'}
            </DialogTitle>
            <button
              onClick={() => onOpenChange?.(false)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Prénom</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  required={!isLogin}
                />
              </div>
              <div>
                <Label htmlFor="lastName">Nom</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          {!isLogin && (
            <div>
              <Label htmlFor="phone">Téléphone</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <Label htmlFor="password">Mot de passe</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          {!isLogin && (
            <div>
              <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required={!isLogin}
              />
            </div>
          )}

          {!isLogin && (
            <div>
              <Label htmlFor="address">Adresse</Label>
              <Input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleInputChange}
                required={!isLogin}
              />
            </div>
          )}

          {error && (
            <div className="text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoading}
          >
            {isLoading ? 'Chargement...' : (isLogin ? 'Se connecter' : 'Créer un compte')}
          </Button>
        </form>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-primary hover:underline"
          >
            {isLogin ? 'Pas encore de compte ? Créer un compte' : 'Déjà un compte ? Se connecter'}
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-muted-foreground">Ou</span>
          </div>
        </div>

        <div className="space-y-2">
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => {
              // Google OAuth - à implémenter
              console.log('Google OAuth')
            }}
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path fill="#4285F4" d="M21.35 11.1h-9.18v2.98h5.26c-.23 1.38-1.58 4.04-5.26 4.04-3.17 0-5.76-2.62-5.76-5.85s2.59-5.85 5.76-5.85c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.99 3.8 15.01 3 12.17 3 6.99 3 2.79 7.03 2.79 12.27S6.99 21.54 12.17 21.54c5.18 0 8.59-3.64 8.59-8.77 0-.59-.07-1.04-.18-1.67z"/>
            </svg>
            Continuer avec Google
          </Button>
        </div>
      </div>
    </div>
  )
}