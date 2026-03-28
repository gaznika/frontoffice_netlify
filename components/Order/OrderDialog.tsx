'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ShoppingCart, User, Phone, MapPin, CreditCard, X } from 'lucide-react'
import LoginDialog from '@/components/Auth/LoginDialog'

interface Product {
  id: string
  name: string
  price: number
  image: string
}

interface OrderDialogProps {
  trigger: React.ReactNode
  product: Product
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export default function OrderDialog({ trigger, product, open, onOpenChange }: OrderDialogProps) {
  const isControlled = typeof open !== 'undefined'
  const isOpen = isControlled ? open : false
  const [internalOpen, setInternalOpen] = useState(false)
  
  const actualIsOpen = isControlled ? isOpen : internalOpen
  const setActualIsOpen = isControlled ? onOpenChange : setInternalOpen
  
  // Block body scroll and interactions when modal is open
  useEffect(() => {
    if (actualIsOpen) {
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
  }, [actualIsOpen])
  
  const [user, setUser] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [bypassLogin, setBypassLogin] = useState(false)
  const [orderData, setOrderData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    notes: '',
    paymentMethod: 'orange_money'
  })

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const userData = JSON.parse(storedUser)
      setUser(userData)
      setOrderData(prev => ({
        ...prev,
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        phone: userData.phone || '',
        address: userData.address || ''
      }))
    }
  }, [])

  const handleLoginSuccess = (userData: any) => {
    setUser(userData)
    setOrderData({
      ...orderData,
      firstName: userData.firstName || '',
      lastName: userData.lastName || '',
      phone: userData.phone || '',
      address: userData.address || ''
    })
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const orderPayload = {
      product_id: product.id,
      quantity,
      total_amount: product.price * quantity,
      customer: {
        firstName: orderData.firstName,
        lastName: orderData.lastName,
        phone: orderData.phone,
        address: orderData.address,
        email: user?.email
      },
      payment_method: orderData.paymentMethod,
      notes: orderData.notes,
      currency: 'MGA'
    }

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      }
      const token = localStorage.getItem('token')
      if (token) headers['Authorization'] = `Bearer ${token}`

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers,
        body: JSON.stringify(orderPayload)
      })

      const data = await response.json()
      if (response.ok) {
        // Redirect to Orange Money payment
        window.location.href = data.payment_url
      }
    } catch (error) {
      console.error('Order error:', error)
      alert('Erreur lors de la commande')
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-MG', {
      style: 'currency',
      currency: 'MGA',
      minimumFractionDigits: 0
    }).format(price)
  }

  if (!actualIsOpen) {
    return trigger ? (
      <div onClick={() => setActualIsOpen?.(true)}>
        {trigger}
      </div>
    ) : null
  }

  return (
    <div 
      className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4"
      onClick={() => setActualIsOpen?.(false)}
      data-modal="order"
    >
      <div 
        className="grid w-full max-w-lg gap-4 border border-gray-200 bg-white p-6 shadow-lg duration-200 sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2 flex-1">
              <ShoppingCart className="w-5 h-5" />
              Commander {product.name}
            </DialogTitle>
            <button
              onClick={() => setActualIsOpen?.(false)}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        {(!user && !bypassLogin) ? (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-primary mb-2">
                Commander {product.name}
              </h3>
              <p className="text-gray-600 mb-4">
                Connectez-vous ou créez un compte pour passer votre commande
              </p>
            </div>
            
            <LoginDialog
              trigger={
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => window.location.href = '/LoginDialog'}
                >
                  Se connecter / S'inscrire
                </Button>
              }
              onLoginSuccess={handleLoginSuccess}
            />
            
            <Separator />
            
            <div className="space-y-2">
              <p className="text-sm text-center text-gray-500">
                Ou continuez sans compte pour tester le formulaire
              </p>
              <Button variant="outline" className="w-full" onClick={() => setBypassLogin(true)}>
                Tester sans compte (afficher le formulaire)
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="space-y-4">
            {/* Product Summary */}
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-14 h-14 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-gray-600">
                    {formatPrice(product.price)} / unité
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-3">
                <Label htmlFor="quantity">Quantité:</Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </Button>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-20 text-center"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
              
              <Separator className="my-3" />
              <div className="flex justify-between items-center font-bold text-lg">
                <span>Total:</span>
                <span className="text-primary">
                  {formatPrice(product.price * quantity)}
                </span>
              </div>
            </div>

            {/* Customer Information */}
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <User className="w-4 h-4" />
                Informations de livraison
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="firstName">Prénom *</Label>
                  <Input
                    id="firstName"
                    value={orderData.firstName}
                    onChange={(e) => setOrderData({...orderData, firstName: e.target.value})}
                    required
                    className="rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="lastName">Nom *</Label>
                  <Input
                    id="lastName"
                    value={orderData.lastName}
                    onChange={(e) => setOrderData({...orderData, lastName: e.target.value})}
                    required
                    className="rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Téléphone *</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-accent w-5 h-5" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+261 XXX XXX XXX"
                    className="pl-10 rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                    value={orderData.phone}
                    onChange={(e) => setOrderData({...orderData, phone: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address">Adresse de livraison *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-accent w-5 h-5" />
                  <Textarea
                    id="address"
                    placeholder="Votre adresse complète avec détails"
                    className="pl-10 min-h-[80px] rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                    value={orderData.address}
                    onChange={(e) => setOrderData({...orderData, address: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes">Notes de commande (optionnel)</Label>
                <Textarea
                  id="notes"
                  placeholder="Instructions spéciales, heure de livraison préférée..."
                  className="rounded-lg ring-1 ring-border focus:ring-2 focus:ring-primary"
                  value={orderData.notes}
                  onChange={(e) => setOrderData({...orderData, notes: e.target.value})}
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Mode de paiement
              </h3>
              
              <Select 
                value={orderData.paymentMethod} 
                onValueChange={(value) => setOrderData({...orderData, paymentMethod: value})}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="orange_money">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-orange-500 rounded"></div>
                      Orange Money
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-2.5">
                <p className="text-sm text-orange-800">
                  💳 Vous serez redirigé vers Orange Money pour finaliser le paiement de {formatPrice(product.price * quantity)}
                </p>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              variant="primary"
            >
              Finaliser la commande
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}
