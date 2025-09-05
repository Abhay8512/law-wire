import Image from "next/image"
import Link from "next/link"

interface SidebarStoryProps {
  title: string
  timeAgo: string
  imageUrl: string
  href?: string
  featured?: boolean
}

export function SidebarStory({ title, timeAgo, imageUrl, href = "#", featured = false }: SidebarStoryProps) {
  if (featured) {
    return (
      <article className="bg-white rounded-lg shadow-sm overflow-hidden">
        <Link href={href}>
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            width={400}
            height={200}
            className="w-full h-32 object-cover"
          />
          <div className="p-4">
            <h3 className="font-bold text-slate-800 mb-2 text-sm leading-tight hover:text-slate-600 transition-colors">
              {title}
            </h3>
            <span className="text-xs text-slate-500">{timeAgo}</span>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className="bg-white rounded-lg shadow-sm p-4">
      <Link href={href}>
        <div className="flex space-x-3">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            width={80}
            height={60}
            className="w-16 h-12 object-cover rounded flex-shrink-0"
          />
          <div className="flex-1">
            <h3 className="font-bold text-slate-800 text-sm mb-1 leading-tight hover:text-slate-600 transition-colors">
              {title}
            </h3>
            <span className="text-xs text-slate-500">{timeAgo}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
