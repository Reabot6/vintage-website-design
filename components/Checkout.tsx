'use client'

import { useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { ScrollAnimation } from './ScrollAnimation'

interface CheckoutProps {
  isOpen: boolean
  onBack: () => void
  total: number
}

export function Checkout({ isOpen, onBack, total }: CheckoutProps) {
  const [step, setStep] = useState<'info' | 'shipping' | 'payment' | 'success'>('info')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleNext = () => {
    if (step === 'info') setStep('shipping')
    else if (step === 'shipping') setStep('payment')
    else if (step === 'payment') setStep('success')
  }

  const handleBack = () => {
    if (step === 'success') onBack()
    else if (step === 'payment') setStep('shipping')
    else if (step === 'shipping') setStep('info')
    else setStep('info')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl bg-background rounded-2xl shadow-2xl my-8">
        {/* Header */}
        <div className="border-b border-border p-6">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-4 font-bodoni font-semibold"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h2 className="text-3xl font-bodoni font-bold text-foreground">
            {step === 'info' && 'Shipping Information'}
            {step === 'shipping' && 'Shipping Address'}
            {step === 'payment' && 'Payment Details'}
            {step === 'success' && 'Order Confirmed'}
          </h2>
        </div>

        {/* Content */}
        <div className="p-8">
          {step === 'info' && (
            <ScrollAnimation animation="fadeInUp">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </form>
            </ScrollAnimation>
          )}

          {step === 'shipping' && (
            <ScrollAnimation animation="fadeInUp">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="123 Main St"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="NY"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="10001"
                  />
                </div>
              </form>
            </ScrollAnimation>
          )}

          {step === 'payment' && (
            <ScrollAnimation animation="fadeInUp">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                    Card Number
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="4242 4242 4242 4242"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      name="expiry"
                      value={formData.expiry}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bodoni font-semibold text-foreground mb-2">
                      CVV
                    </label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="123"
                    />
                  </div>
                </div>

                {/* Order summary */}
                <div className="mt-8 p-4 bg-muted/50 rounded-lg border border-border">
                  <div className="flex justify-between items-center">
                    <span className="font-bodoni font-semibold text-foreground">Total Amount:</span>
                    <span className="text-2xl font-bodoni font-bold text-primary">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </form>
            </ScrollAnimation>
          )}

          {step === 'success' && (
            <ScrollAnimation animation="scaleIn">
              <div className="text-center py-12">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center animate-pulse">
                    <Check size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bodoni font-bold text-foreground mb-3">
                  Order Confirmed!
                </h3>
                <p className="text-foreground/70 mb-4 font-lora">
                  Thank you for your purchase. Your treasures will be carefully packaged and shipped soon.
                </p>
                <div className="p-4 bg-muted/50 rounded-lg border border-border mb-6">
                  <p className="text-sm text-foreground/60">Order Total</p>
                  <p className="text-2xl font-bodoni font-bold text-primary">
                    ${total.toFixed(2)}
                  </p>
                </div>
                <p className="text-sm text-foreground/60">
                  A confirmation email has been sent. Check your inbox for tracking updates.
                </p>
              </div>
            </ScrollAnimation>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 flex gap-4">
          {step !== 'success' && (
            <>
              <button
                onClick={handleBack}
                className="flex-1 py-3 border-2 border-foreground text-foreground font-bodoni font-bold hover:bg-foreground hover:text-background transition-colors rounded-lg"
              >
                {step === 'info' ? 'Cancel' : 'Back'}
              </button>
              <button
                onClick={handleNext}
                className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bodoni font-bold hover:opacity-90 transition-opacity rounded-lg"
              >
                {step === 'payment' ? 'Complete Purchase' : 'Next'}
              </button>
            </>
          )}
          {step === 'success' && (
            <button
              onClick={onBack}
              className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-bodoni font-bold hover:opacity-90 transition-opacity rounded-lg"
            >
              Continue Shopping
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
