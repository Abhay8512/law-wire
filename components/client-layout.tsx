"use client"

import React, { useState, useEffect } from "react"
import { LoadingScreen } from "./loading-screen"

interface ClientLayoutProps {
  children: React.ReactNode
}

export function ClientLayout({ children }: ClientLayoutProps) {
  const [isLoadingComplete, setIsLoadingComplete] = useState(false)

  useEffect(() => {
    // Fallback: ensure content shows after maximum time
    const fallbackTimer = setTimeout(() => {
      setIsLoadingComplete(true)
    }, 6000) // 6 seconds maximum

    return () => clearTimeout(fallbackTimer)
  }, [])

  const handleLoadingComplete = () => {
    setIsLoadingComplete(true)
  }

  return (
    <>
      {!isLoadingComplete && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
      <div
        className={`transition-opacity duration-500 ${
          isLoadingComplete ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {children}
      </div>
    </>
  )
}
