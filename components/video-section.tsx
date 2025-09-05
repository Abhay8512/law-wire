"use client"

import React, { useState } from "react"
import Image from "next/image"
import { Play, Clock, Users, Eye, Calendar, Filter, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Video {
  id: string
  title: string
  description: string
  thumbnail: string
  duration: string
  views: string
  uploadDate: string
  category: string
  isLive?: boolean
  channelName: string
  youtubeId: string
}

interface VideoSectionProps {
  className?: string
}

export function VideoSection({ className = "" }: VideoSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const videos: Video[] = [
    {
      id: "1",
      title: "Supreme Court Live: Article 370 Constitutional Bench Hearing",
      description: "Live coverage of the Supreme Court's constitutional bench hearing on Article 370 case with expert legal analysis and real-time updates.",
      thumbnail: "/500x300_562461-know-the-law-sc.webp",
      duration: "2:45:30",
      views: "25.4K",
      uploadDate: "2 hours ago",
      category: "Supreme Court",
      isLive: true,
      channelName: "LawWire Live",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "2",
      title: "New Criminal Laws 2024: Complete Analysis by Legal Experts",
      description: "Comprehensive breakdown of the new criminal laws implemented in 2024, featuring insights from senior advocates and legal scholars.",
      thumbnail: "/500x300_1313365-ncpcr.webp",
      duration: "18:45",
      views: "12.8K",
      uploadDate: "1 day ago",
      category: "Legal Analysis",
      channelName: "LawWire Experts",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "3",
      title: "High Court Judgment Explained: Environmental Law Landmark Case",
      description: "Detailed analysis of the recent High Court judgment on environmental protection and its implications for future cases.",
      thumbnail: "/500x300_610847-gratuity.webp",
      duration: "24:12",
      views: "8.9K",
      uploadDate: "3 days ago",
      category: "High Court",
      channelName: "LawWire Analysis",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "4",
      title: "Legal Career Guide: From Law School to Supreme Court Practice",
      description: "Career guidance for aspiring lawyers featuring successful advocates sharing their journey and tips for legal practice.",
      thumbnail: "/500x300_1706303-job-updates.webp",
      duration: "32:18",
      views: "15.2K",
      uploadDate: "5 days ago",
      category: "Career Guide",
      channelName: "LawWire Careers",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "5",
      title: "Constitutional Law Masterclass: Fundamental Rights Deep Dive",
      description: "Educational series on constitutional law covering fundamental rights, their interpretation, and landmark judgments.",
      thumbnail: "/500x300_617189-dewan-housing-finance-ltd.webp",
      duration: "45:30",
      views: "22.1K",
      uploadDate: "1 week ago",
      category: "Education",
      channelName: "LawWire Academy",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "6",
      title: "Breaking: Supreme Court Verdict on Digital Privacy Rights",
      description: "Breaking news coverage and immediate analysis of the Supreme Court's landmark verdict on digital privacy and data protection.",
      thumbnail: "/500x300_1131814-madhya-pradesh-high-court-gwalior-bench.webp",
      duration: "15:42",
      views: "31.7K",
      uploadDate: "2 weeks ago",
      category: "Breaking News",
      channelName: "LawWire News",
      youtubeId: "dQw4w9WgXcQ"
    }
  ]

  const categories = ["All", "Supreme Court", "High Court", "Legal Analysis", "Breaking News", "Education", "Career Guide"]

  const filteredVideos = selectedCategory === "All" 
    ? videos 
    : videos.filter(video => video.category === selectedCategory)

  const handleVideoClick = (video: Video) => {
    // In a real implementation, this would open a video player or navigate to YouTube
    window.open(`https://www.youtube.com/watch?v=${video.youtubeId}`, '_blank')
  }

  const formatViews = (views: string) => {
    return views.includes('K') ? views : `${views} views`
  }

  return (
    <section className={`py-8 md:py-12 ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-1 h-8 bg-gradient-to-b from-[#ff9295] to-[#ffb3b6] rounded-full"></div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">Legal Video Library</h2>
              <Play className="w-6 h-6 text-[#ff9295]" />
            </div>
            <p className="text-slate-600">Watch expert analysis, live court proceedings, and educational content</p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className={viewMode === "grid" ? "bg-[#ff9295] hover:bg-[#ff7a7e]" : "border-[#ff9295] text-[#ff9295] hover:bg-pink-50"}
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className={viewMode === "list" ? "bg-[#ff9295] hover:bg-[#ff7a7e]" : "border-[#ff9295] text-[#ff9295] hover:bg-pink-50"}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex items-center space-x-2 mb-8 overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-slate-500 flex-shrink-0" />
          <div className="flex space-x-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap ${
                  selectedCategory === category
                    ? "bg-[#ff9295] hover:bg-[#ff7a7e] text-white"
                    : "border-[#ff9295] text-[#ff9295] hover:bg-pink-50"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Videos Grid/List */}
        <div className={`${
          viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "space-y-6"
        }`}>
          {filteredVideos.map((video) => (
            <article
              key={video.id}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
                viewMode === "list" ? "flex flex-col md:flex-row" : ""
              }`}
              onClick={() => handleVideoClick(video)}
            >
              {/* Thumbnail */}
              <div className={`relative overflow-hidden ${
                viewMode === "list" ? "md:w-80 md:flex-shrink-0" : ""
              }`}>
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  width={400}
                  height={225}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    viewMode === "list" ? "h-48 md:h-full" : "h-48"
                  }`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                    <Play className="w-6 h-6 text-[#ff9295] ml-1" />
                  </div>
                </div>

                {/* Duration */}
                <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium">
                  {video.duration}
                </div>

                {/* Live Badge */}
                {video.isLive && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium animate-pulse">
                    🔴 LIVE
                  </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-2 right-2">
                  <Badge className="bg-[#ff9295] text-white text-xs">
                    {video.category}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className={`p-4 md:p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                <h3 className="font-bold text-slate-800 mb-2 leading-tight group-hover:text-[#ff9295] transition-colors duration-300 text-sm md:text-base line-clamp-2">
                  {video.title}
                </h3>
                
                <p className="text-slate-600 text-sm mb-4 leading-relaxed line-clamp-2">
                  {video.description}
                </p>

                {/* Video Meta */}
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-medium text-[#ff9295]">{video.channelName}</span>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>{formatViews(video.views)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{video.uploadDate}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <Button
                  size="sm"
                  className="w-full bg-[#ff9295] hover:bg-[#ff7a7e] text-white rounded-lg text-sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleVideoClick(video)
                  }}
                >
                  <Play className="w-4 h-4 mr-2" />
                  Watch Now
                </Button>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-8">
          <Button
            variant="outline"
            className="border-[#ff9295] text-[#ff9295] hover:bg-pink-50 px-8 py-2"
          >
            Load More Videos
          </Button>
        </div>
      </div>
    </section>
  )
}
