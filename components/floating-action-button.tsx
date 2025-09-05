"use client"

import { useState } from "react"
import { MessageCircle, Phone, Mail, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    { icon: MessageCircle, label: "Chat", color: "bg-green-500 hover:bg-green-600" },
    { icon: Phone, label: "Call", color: "bg-blue-500 hover:bg-blue-600" },
    { icon: Mail, label: "Email", color: "bg-purple-500 hover:bg-purple-600" },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div
        className={`flex flex-col-reverse items-end space-y-reverse space-y-3 transition-all duration-300 ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      >
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <Button
              key={action.label}
              size="sm"
              className={`${action.color} text-white rounded-full w-12 h-12 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <Icon className="w-5 h-5" />
            </Button>
          )
        })}
      </div>

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 mt-3"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>
    </div>
  )
}
