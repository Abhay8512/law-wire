"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigationItems = [
  { label: "HOME", href: "/" },
  { label: "LATEST UPDATES", href: "/latest" },
  { label: "SUPREME COURT", href: "/supreme-court" },
  { label: "HIGH COURTS", href: "/high-courts" },
  { label: "NEWS", href: "/news" },
  { label: "TOP STORIES", href: "/top-stories" },
  { label: "VIDEOS", href: "/videos" },
  { label: "JOB UPDATES", href: "/jobs" },
  { label: "COLUMNS", href: "/columns" },
  { label: "WEEKLY SUMMARY", href: "/weekly" },
  { label: "FIND LAWYER", href: "/find-lawyer" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-slate-700 text-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8 py-3">
          {navigationItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="hover:text-gray-300 font-medium whitespace-nowrap transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between py-3">
            <span className="font-medium">Menu</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-300"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>

          {isOpen && (
            <div className="pb-4">
              <div className="grid grid-cols-2 gap-2">
                {navigationItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="block py-2 px-3 rounded hover:bg-slate-600 text-sm font-medium transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
