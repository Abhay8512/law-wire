"use client"

import React from "react"
import Link from "next/link"

interface InfiniteScrollMarqueeProps {
  items: string[]
  speed?: number
  className?: string
}

export function InfiniteScrollMarquee({
  items,
  speed = 50,
  className = ""
}: InfiniteScrollMarqueeProps) {
  // Create hashtag versions of the items
  const hashtags = items.map(item => `#${item.replace(/\s+/g, "")}`)

  // Duplicate the items to create seamless loop
  const duplicatedItems = [...hashtags, ...hashtags]

  return (
    <div className={`relative overflow-hidden group w-full ${className}`}>
      <div
        className="flex space-x-6 animate-marquee group-hover:[animation-play-state:paused] w-max"
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {duplicatedItems.map((hashtag, index) => (
          <Link
            key={`${hashtag}-${index}`}
            href="#"
            className="text-sm text-[#ff9295] hover:text-[#ff7a7e] whitespace-nowrap transition-all duration-300 flex-shrink-0 hover:scale-105 transform hover:font-semibold inline-block"
          >
            {hashtag}
          </Link>
        ))}
      </div>

      {/* Gradient fade effects on edges for smooth visual transition */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none z-10"></div>
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none z-10"></div>
    </div>
  )
}
