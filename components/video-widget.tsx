"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { Play, Clock, Users, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface VideoWidgetProps {
  title?: string
  videos?: {
    id: string
    title: string
    thumbnail: string
    duration: string
    views: string
    uploadDate: string
    isLive?: boolean
    youtubeId: string
  }[]
  className?: string
}

export function VideoWidget({ 
  title = "Featured Videos", 
  videos,
  className = "" 
}: VideoWidgetProps) {
  const defaultVideos = [
    {
      id: "1",
      title: "Supreme Court Live: Constitutional Bench Hearing",
      thumbnail: "/500x300_562461-know-the-law-sc.webp",
      duration: "2:45:30",
      views: "25.4K",
      uploadDate: "2 hours ago",
      isLive: true,
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "2",
      title: "New Criminal Laws 2024: Expert Analysis",
      thumbnail: "/500x300_1313365-ncpcr.webp",
      duration: "18:45",
      views: "12.8K",
      uploadDate: "1 day ago",
      youtubeId: "dQw4w9WgXcQ"
    },
    {
      id: "3",
      title: "High Court Environmental Law Judgment",
      thumbnail: "/500x300_610847-gratuity.webp",
      duration: "24:12",
      views: "8.9K",
      uploadDate: "3 days ago",
      youtubeId: "dQw4w9WgXcQ"
    }
  ]

  const displayVideos = videos || defaultVideos

  const handleVideoClick = (youtubeId: string) => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank')
  }

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-lg ${className}`}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-1 h-6 md:h-8 bg-gradient-to-b from-red-500 to-red-600 rounded-full"></div>
        <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
        <Play className="w-5 h-5 text-red-500" />
      </div>

      {/* Featured Video */}
      {displayVideos.length > 0 && (
        <div className="mb-6">
          <article 
            className="group cursor-pointer"
            onClick={() => handleVideoClick(displayVideos[0].youtubeId)}
          >
            <div className="relative overflow-hidden rounded-xl mb-3">
              <Image
                src={displayVideos[0].thumbnail}
                alt={displayVideos[0].title}
                width={400}
                height={225}
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                  <Play className="w-4 h-4 text-red-500 ml-0.5" />
                </div>
              </div>

              {/* Duration */}
              <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                {displayVideos[0].duration}
              </div>

              {/* Live Badge */}
              {displayVideos[0].isLive && (
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs animate-pulse">
                  🔴 LIVE
                </div>
              )}
            </div>

            <h4 className="font-bold text-slate-800 mb-2 leading-tight group-hover:text-red-500 transition-colors duration-300 text-sm">
              {displayVideos[0].title}
            </h4>
            
            <div className="flex items-center justify-between text-xs text-slate-500">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <Eye className="w-3 h-3" />
                  <span>{displayVideos[0].views}</span>
                </div>
                <span>{displayVideos[0].uploadDate}</span>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Video List */}
      {displayVideos.length > 1 && (
        <div className="space-y-4">
          {displayVideos.slice(1).map((video) => (
            <article 
              key={video.id}
              className="group cursor-pointer"
              onClick={() => handleVideoClick(video.youtubeId)}
            >
              <div className="flex space-x-3">
                <div className="relative overflow-hidden rounded-lg flex-shrink-0">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={120}
                    height={68}
                    className="w-20 h-12 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-6 h-6 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-all duration-300">
                      <Play className="w-2.5 h-2.5 text-red-500 ml-0.5" />
                    </div>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1 py-0.5 rounded text-xs">
                    {video.duration}
                  </div>

                  {/* Live Badge */}
                  {video.isLive && (
                    <div className="absolute top-1 left-1 bg-red-600 text-white px-1 py-0.5 rounded text-xs">
                      LIVE
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 text-sm mb-1 leading-tight group-hover:text-red-500 transition-colors duration-300 line-clamp-2">
                    {video.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{video.views}</span>
                      </div>
                      <span>{video.uploadDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* View All Link */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <Link 
          href="#videos"
          className="flex items-center justify-center space-x-2 text-red-500 hover:text-red-600 transition-colors duration-300 text-sm font-medium"
        >
          <Play className="w-4 h-4" />
          <span>View All Videos</span>
        </Link>
      </div>
    </div>
  )
}
