import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Video, BookOpen, TrendingUp } from "lucide-react"

export function VideoSection() {
  const videos = [
    {
      title: "Supreme Court Live: Article 370 Hearing Day 5",
      duration: "2:45:30",
      views: "15K",
      time: "Live Now",
      thumbnail: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Legal Expert Explains New Criminal Laws",
      duration: "12:45",
      views: "8.2K",
      time: "3 hours ago",
      thumbnail: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "High Court Judgment Analysis",
      duration: "18:20",
      views: "5.1K",
      time: "1 day ago",
      thumbnail: "/placeholder.svg?height=200&width=300",
    },
  ]

  return (
    <section className="bg-white rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Video className="w-6 h-6 text-red-600" />
          <h2 className="text-2xl font-bold text-slate-800">Legal Videos</h2>
          <Badge className="bg-red-100 text-red-700">LIVE</Badge>
        </div>
        <Button variant="outline" className="rounded-xl">
          View All
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {videos.map((video, index) => (
          <div key={index} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl mb-3">
              <Image
                src={video.thumbnail || "/placeholder.svg"}
                alt={video.title}
                width={300}
                height={200}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                {video.duration}
              </div>
              {video.time === "Live Now" && (
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs animate-pulse">
                  LIVE
                </div>
              )}
            </div>
            <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
              {video.title}
            </h3>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <Users className="w-4 h-4" />
              <span>{video.views} views</span>
              <span>•</span>
              <span>{video.time}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function WeeklyDigest() {
  const digestItems = [
    {
      title: "Top 10 Supreme Court Judgments This Week",
      description: "A comprehensive roundup of the most significant Supreme Court decisions",
      readTime: "15 min read",
      category: "Weekly Roundup",
    },
    {
      title: "High Court Highlights: Environmental Law Updates",
      description: "Key environmental law developments across various High Courts",
      readTime: "12 min read",
      category: "Environmental Law",
    },
    {
      title: "Corporate Law Changes: What Businesses Need to Know",
      description: "Recent amendments and their impact on corporate governance",
      readTime: "10 min read",
      category: "Corporate Law",
    },
  ]

  return (
    <section className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6">
      <div className="flex items-center space-x-3 mb-6">
        <BookOpen className="w-6 h-6 text-indigo-600" />
        <h2 className="text-2xl font-bold text-slate-800">Weekly Digest</h2>
        <Badge className="bg-indigo-100 text-indigo-700">Updated</Badge>
      </div>

      <div className="space-y-4">
        {digestItems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-5 hover:shadow-md transition-shadow duration-300 group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <Badge variant="secondary" className="bg-indigo-100 text-indigo-700 text-xs">
                {item.category}
              </Badge>
              <span className="text-xs text-slate-500">{item.readTime}</span>
            </div>
            <h3 className="font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
              {item.title}
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function LegalUpdatesCarousel() {
  const updates = [
    {
      title: "New IT Rules 2024 Notified",
      court: "Ministry of Electronics",
      time: "30 mins ago",
      type: "Notification",
      urgent: true,
    },
    {
      title: "Supreme Court Stays Implementation",
      court: "Supreme Court",
      time: "1 hour ago",
      type: "Order",
      urgent: true,
    },
    {
      title: "High Court Seeks Response",
      court: "Delhi High Court",
      time: "2 hours ago",
      type: "Notice",
      urgent: false,
    },
    {
      title: "Environmental Clearance Guidelines",
      court: "NGT",
      time: "3 hours ago",
      type: "Guidelines",
      urgent: false,
    },
  ]

  return (
    <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 flex-shrink-0">
            <TrendingUp className="w-5 h-5 animate-bounce" />
            <span className="font-bold">BREAKING:</span>
          </div>
          <div className="flex space-x-8 overflow-x-auto">
            {updates.map((update, index) => (
              <div key={index} className="flex items-center space-x-3 whitespace-nowrap">
                <div className="flex items-center space-x-2">
                  {update.urgent && <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>}
                  <span className="font-medium">{update.title}</span>
                </div>
                <Badge className="bg-white/20 text-white text-xs">{update.type}</Badge>
                <span className="text-red-100 text-sm">•</span>
                <span className="text-red-100 text-sm">{update.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
