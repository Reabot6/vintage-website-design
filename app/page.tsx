'use client'

import { useState } from 'react'
import { Hero } from '@/components/Hero'
import { Navigation } from '@/components/Navigation'
import { Gallery } from '@/components/Gallery'
import { VideoShowcase } from '@/components/VideoShowcase'
import { FeaturedSection } from '@/components/FeaturedSection'
import { Footer } from '@/components/Footer'
import { ValentineAnnouncement } from '@/components/ValentineAnnouncement'
import { InstagramStories } from '@/components/InstagramStories'
import { FounderSection } from '@/components/FounderSection'
import { ShoppingCart } from '@/components/ShoppingCart'
import { Checkout } from '@/components/Checkout'

interface CartItem {
  id: string
  title: string
  price: number
  quantity: number
}

export default function Home() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  const addToCart = (itemId: string, title: string, price: number) => {
    const existingItem = cartItems.find(item => item.id === itemId)
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCartItems([...cartItems, { id: itemId, title, price, quantity: 1 }])
    }
    setIsCartOpen(true)
  }

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
    } else {
      setCartItems(cartItems.map(item =>
        item.id === itemId ? { ...item, quantity } : item
      ))
    }
  }

  const removeItem = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId))
  }

  const handleCheckout = () => {
    setIsCartOpen(false)
    setIsCheckoutOpen(true)
  }

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="overflow-x-hidden bg-background">
      <Navigation cartCount={cartItems.length} onCartClick={() => setIsCartOpen(true)} />
      <ValentineAnnouncement />
      <Hero />
      <div id="stories" className="py-8">
        <InstagramStories />
      </div>
      <div id="founder">
        <FounderSection />
      </div>
      <FeaturedSection />
      <div id="gallery">
        <Gallery onAddToCart={addToCart} />
      </div>
      <div id="videos">
        <VideoShowcase />
      </div>
      <Footer />

      {/* Shopping Cart Sidebar */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />

      {/* Checkout Modal */}
      <Checkout
        isOpen={isCheckoutOpen}
        onBack={() => {
          setIsCheckoutOpen(false)
          setIsCartOpen(true)
        }}
        total={cartTotal}
      />
    </main>
  )
}
