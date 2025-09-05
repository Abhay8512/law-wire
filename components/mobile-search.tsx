"use client"

import { useState } from "react"
import { Search, X, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function MobileSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const recentSearches = ["Supreme Court judgments", "High Court orders", "Criminal law updates", "Corporate law news"]

  const popularTopics = ["Article 370", "Digital India Act", "Environmental Law", "Patent Law", "Criminal Procedure"]

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        variant="ghost"
        size="sm"
        className="md:hidden fixed top-4 right-16 z-50 bg-white shadow-lg rounded-full"
      >
        <Search className="w-5 h-5" />
      </Button>
    )
  }

  return (
    <div className="md:hidden fixed inset-0 z-50 bg-white">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="flex-1 relative">
            <Input
              type="search"
              placeholder="Search legal updates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-3 border-2 border-slate-200 focus:border-blue-500 rounded-xl text-base"
              autoFocus
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>
          <Button onClick={() => setIsOpen(false)} variant="ghost" size="sm" className="p-2">
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-3 mb-6">
          <Button variant="outline" size="sm" className="rounded-full">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" size="sm" className="rounded-full">
            Date
          </Button>
          <Button variant="outline" size="sm" className="rounded-full">
            Court
          </Button>
        </div>

        {/* Recent Searches */}
        {!searchQuery && (
          <div className="mb-8">
            <h3 className="font-semibold text-slate-800 mb-3">Recent Searches</h3>
            <div className="space-y-2">
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => setSearchQuery(search)}
                  className="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-slate-50 transition-colors duration-200"
                >
                  <Search className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-700">{search}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Popular Topics */}
        {!searchQuery && (
          <div>
            <h3 className="font-semibold text-slate-800 mb-3">Popular Topics</h3>
            <div className="flex flex-wrap gap-2">
              {popularTopics.map((topic, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="cursor-pointer hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                  onClick={() => setSearchQuery(topic)}
                >
                  {topic}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Search Results */}
        {searchQuery && (
          <div>
            <h3 className="font-semibold text-slate-800 mb-3">Search Results</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="p-4 border border-slate-200 rounded-lg">
                  <h4 className="font-semibold text-slate-800 mb-2">Sample search result for "{searchQuery}"</h4>
                  <p className="text-slate-600 text-sm mb-2">
                    This is a sample search result description that would show relevant content...
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-slate-500">
                    <span>Supreme Court</span>
                    <span>•</span>
                    <span>2 hours ago</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
