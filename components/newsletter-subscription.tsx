"use client"

import React, { useState } from "react"
import { Zap, Check, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface NewsletterSubscriptionProps {
  className?: string
}

export function NewsletterSubscription({ className = "" }: NewsletterSubscriptionProps) {
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [smsConsent, setSmsConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; phone?: string }>({})

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string) => {
    if (!phone) return true // Phone is optional
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Validation
    const newErrors: { email?: string; phone?: string } = {}
    
    if (!email) {
      newErrors.email = "Email is required"
    } else if (!validateEmail(email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (phone && !validatePhone(phone)) {
      newErrors.phone = "Please enter a valid phone number"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsSubscribed(true)
      
      // Reset form after success
      setTimeout(() => {
        setIsSubscribed(false)
        setEmail("")
        setPhone("")
        setSmsConsent(false)
      }, 3000)
    } catch (error) {
      console.error("Subscription failed:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubscribed) {
    return (
      <div className={`bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl ${className}`}>
        <div className="text-center">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-white/10 rounded-full blur-xl"></div>
            <Check className="relative w-12 h-12 mx-auto animate-bounce" />
          </div>
          <h3 className="font-bold text-xl mb-2">Successfully Subscribed!</h3>
          <p className="text-green-100 text-sm leading-relaxed">
            Thank you for joining LawWire! You'll start receiving legal updates soon.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={`bg-gradient-to-br from-[#ff9295] to-[#ffb3b6] rounded-2xl p-6 text-white shadow-xl ${className}`}>
      <div className="text-center mb-6">
        <div className="relative">
          <div className="absolute inset-0 bg-white/10 rounded-full blur-xl"></div>
          <Zap className="relative w-10 h-10 mx-auto mb-3 animate-pulse" />
        </div>
        <h3 className="font-bold text-xl mb-2">Stay Ahead in Legal Updates!</h3>
        <p className="text-pink-100 text-sm leading-relaxed">
          Get breaking legal news, court updates & expert analysis delivered to your email and phone
        </p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-3">
          {/* Email Field */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Mail className="w-4 h-4 text-white/70" />
            </div>
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`bg-white/20 border-white/30 text-white placeholder-white/70 rounded-xl pl-10 pr-4 py-3 focus:bg-white/30 focus:border-white/50 transition-all duration-300 ${
                errors.email ? 'border-red-300 bg-red-100/20' : ''
              }`}
              required
            />
            {errors.email && (
              <p className="text-red-200 text-xs mt-1 ml-2">{errors.email}</p>
            )}
          </div>
          
          {/* Phone Field */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Phone className="w-4 h-4 text-white/70" />
            </div>
            <Input
              type="tel"
              placeholder="Enter your phone number (optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`bg-white/20 border-white/30 text-white placeholder-white/70 rounded-xl pl-10 pr-4 py-3 focus:bg-white/30 focus:border-white/50 transition-all duration-300 ${
                errors.phone ? 'border-red-300 bg-red-100/20' : ''
              }`}
            />
            {errors.phone && (
              <p className="text-red-200 text-xs mt-1 ml-2">{errors.phone}</p>
            )}
          </div>
        </div>

        {/* SMS Consent */}
        {phone && (
          <div className="flex items-start space-x-2 text-xs text-pink-100">
            <input 
              type="checkbox" 
              id="sms-consent" 
              checked={smsConsent}
              onChange={(e) => setSmsConsent(e.target.checked)}
              className="mt-1 rounded border-white/30 bg-white/20 text-[#ff9295] focus:ring-white/50"
            />
            <label htmlFor="sms-consent" className="leading-relaxed cursor-pointer">
              I agree to receive SMS updates and notifications about legal news and court proceedings
            </label>
          </div>
        )}

        <Button 
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-white text-[#ff9295] hover:bg-pink-50 rounded-xl font-semibold py-3 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 border-2 border-[#ff9295] border-t-transparent rounded-full animate-spin"></div>
              <span>Subscribing...</span>
            </div>
          ) : (
            "Subscribe to Updates"
          )}
        </Button>
      </form>

      <div className="mt-4 text-center">
        <p className="text-xs text-pink-100 mb-2">Join 50,000+ legal professionals</p>
        <div className="flex justify-center space-x-4 text-xs text-pink-100">
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Daily Updates</span>
          </span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Breaking News</span>
          </span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Expert Analysis</span>
          </span>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-xs text-pink-100 text-center leading-relaxed">
          We respect your privacy. Unsubscribe at any time. 
          <br />
          <span className="underline cursor-pointer hover:text-white transition-colors">
            View our Privacy Policy
          </span>
        </p>
      </div>
    </div>
  )
}
