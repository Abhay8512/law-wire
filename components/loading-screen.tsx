"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"

interface LoadingScreenProps {
  onLoadingComplete?: () => void
}

export function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [animationStarted, setAnimationStarted] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Start the animation after a brief delay
    const startTimer = setTimeout(() => {
      setAnimationStarted(true)
    }, 800)

    // Calculate total animation time:
    // 800ms delay + (characters.length * 150ms) + 1000ms animation + 500ms buffer
    const totalAnimationTime = 800 +  1000 + 500

    // Call completion callback first, then start fade out
    const completeTimer = setTimeout(() => {
      if (onLoadingComplete) {
        onLoadingComplete()
      }
      setFadeOut(true)
    }, totalAnimationTime - 500) // Call callback 500ms before hiding

    // Hide loading screen after fade out completes
    const hideTimer = setTimeout(() => {
      setIsVisible(false)
    }, totalAnimationTime)

    return () => {
      clearTimeout(startTimer)
      clearTimeout(completeTimer)
      clearTimeout(hideTimer)
    }
  }, [onLoadingComplete])

  if (!isVisible) return null

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50 overflow-hidden transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
      {/* Background overlay to prevent interaction */}
      <div className="absolute inset-0 bg-white/90 backdrop-blur-sm" />

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#ff9295]/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-[#ffb3b6]/10 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center space-y-6 md:space-y-8 px-4">
        {/* Logo with subtle animation */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] rounded-full blur-xl opacity-30 animate-pulse" />
          <Image
            src="/lawwire-logo.png"
            alt="LawWire Logo"
            width={120}
            height={120}
            className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 animate-float drop-shadow-lg"
            priority
          />
        </div>

        {/* Brand name */}
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#ff9295] mb-2 drop-shadow-sm">
            Law Wire
          </h1>
          <p className="text-xs md:text-sm text-slate-600 tracking-wider font-medium">
            FOR THE PEOPLE
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex space-x-2 mt-6 md:mt-8">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="w-2 h-2 bg-[#ff9295] rounded-full animate-bounce shadow-sm"
              style={{
                animationDelay: `${index * 200}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
