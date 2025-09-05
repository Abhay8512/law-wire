"use client"

import React, { useState, useEffect, useRef } from "react"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

interface ChatBotProps {
  className?: string
}

export function ChatBot({ className = "" }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showTooltip, setShowTooltip] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Hide tooltip after 5 seconds or when chat is opened
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Initial welcome message when chat is first opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: "Hello! I'm LawWire's assistant. I can help you with legal information, court updates, and navigating our website. How can I assist you today?",
        isBot: true,
        timestamp: new Date(),
      }
      setMessages([welcomeMessage])
    }
  }, [isOpen, messages.length])

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase().trim()

    // Greetings
    if (message.match(/^(hello|hi|hey|good morning|good afternoon|good evening|greetings)/)) {
      return "Hello! Welcome to LawWire. I'm here to help you with legal news, court information, and website navigation. What would you like to know?"
    }

    // Popular Legal Questions
    if (message.includes("case status") || message.includes("track case")) {
      return "To check case status, you can visit our Case Analysis section or use the search feature. For specific case tracking, you'll need the case number and court details."
    }

    if (message.includes("supreme court") || message.includes("sc")) {
      return "Our Supreme Court section covers the latest judgments, pending cases, and important verdicts. You can find breaking news and detailed analysis of SC decisions."
    }

    if (message.includes("high court") || message.includes("hc")) {
      return "We cover all major High Courts across India. Check our High Court section for state-wise legal updates, judgments, and court proceedings."
    }

    if (message.includes("legal news") || message.includes("latest news")) {
      return "Stay updated with our Latest Updates section featuring breaking legal news, court verdicts, and important legal developments across India."
    }

    if (message.includes("bare acts") || message.includes("acts") || message.includes("laws")) {
      return "Our Bare Acts section provides access to Indian legal statutes, amendments, and legislative updates. You can search for specific acts or browse by category."
    }

    // Website FAQs
    if (message.includes("how to use") || message.includes("navigate") || message.includes("website help")) {
      return "LawWire is easy to navigate! Use the top menu for different sections like Blogs, Case Analysis, and Legal News. The search bar helps you find specific content quickly."
    }

    if (message.includes("search") || message.includes("find")) {
      return "Use the search bar at the top of the page to find specific legal topics, case names, or court information. You can also browse our categorized sections."
    }

    if (message.includes("subscription") || message.includes("newsletter")) {
      return "Subscribe to our newsletter for daily legal updates! You'll find the subscription form in our sidebar. Join 50,000+ legal professionals staying informed."
    }

    // LawWire Information
    if (message.includes("about lawwire") || message.includes("about") || message.includes("what is lawwire")) {
      return "LawWire is your premier destination for legal news reimagined. We provide comprehensive coverage of Indian courts, legal analysis, and judicial insights for legal professionals and citizens."
    }

    if (message.includes("contact") || message.includes("reach") || message.includes("support")) {
      return "You can reach us through our contact page or follow us on social media. We're committed to providing accurate and timely legal information."
    }

    if (message.includes("services") || message.includes("features")) {
      return "LawWire offers: Daily legal news, Supreme Court & High Court updates, Case analysis, Expert opinions, Bare Acts database, and Breaking legal news alerts."
    }

    // Additional helpful responses
    if (message.includes("lawyer") || message.includes("advocate")) {
      return "While LawWire provides legal news and information, we don't offer legal advice. For legal representation, please consult with a qualified lawyer or advocate."
    }

    if (message.includes("court timings") || message.includes("court hours")) {
      return "Court timings vary by jurisdiction. Generally, most courts operate from 10:30 AM to 4:30 PM on working days. Check our Court Locator for specific court information."
    }

    if (message.includes("filing") || message.includes("petition")) {
      return "For court filings and petitions, you'll need to follow specific procedures for each court. Our Legal Forms section provides guidance on common legal documents."
    }

    if (message.includes("thank") || message.includes("thanks")) {
      return "You're welcome! I'm here to help with any legal information or website navigation questions. Feel free to ask anything else!"
    }

    // Default response
    return "I understand you're looking for information. Could you please be more specific? I can help with legal news, court information, case details, or website navigation. Try asking about Supreme Court updates, legal news, or how to use our website."
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        isBot: true,
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000 + Math.random() * 1000) // 1-2 second delay
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage()
    }
  }

  const toggleChat = () => {
    setIsOpen(!isOpen)
    setShowTooltip(false)
  }

  return (
    <div className={`fixed bottom-6 right-6 z-40 ${className}`}>
      {/* Tooltip */}
      {showTooltip && !isOpen && (
        <div className="absolute bottom-16 right-0 mb-2 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg shadow-lg animate-bounce">
          Ask me anything
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-800"></div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-72 sm:w-80 md:w-96 h-80 sm:h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col animate-in slide-in-from-bottom-2 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] text-white rounded-t-lg">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold">LawWire Assistant</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleChat}
              className="text-white hover:bg-white/20 p-1 h-auto"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.isBot
                      ? "bg-gray-100 text-gray-800"
                      : "bg-[#ff9295] text-white"
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.isBot && <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    {!message.isBot && <User className="w-4 h-4 mt-0.5 flex-shrink-0" />}
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Bot className="w-4 h-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 border-gray-300 focus:border-[#ff9295] focus:ring-[#ff9295]"
              />
              <Button
                onClick={handleSendMessage}
                className="bg-[#ff9295] hover:bg-[#ff7a7e] text-white px-3"
                disabled={!inputValue.trim()}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Bot Button */}
      <Button
        onClick={toggleChat}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] hover:from-[#ff7a7e] hover:to-[#ff9295] text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>
    </div>
  )
}
