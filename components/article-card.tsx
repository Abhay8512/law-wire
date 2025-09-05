import Image from "next/image"
import Link from "next/link"

interface ArticleCardProps {
  title: string
  excerpt: string
  author: string
  publishedAt: string
  imageUrl: string
  category?: string
  href?: string
}

export function ArticleCard({ title, excerpt, author, publishedAt, imageUrl, category, href = "#" }: ArticleCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <Link href={href}>
        <div className="relative">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            width={400}
            height={200}
            className="w-full h-48 object-cover"
          />
          {category && (
            <div className="absolute top-4 right-4 bg-slate-600 text-white px-3 py-1 rounded text-sm">{category}</div>
          )}
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-3 leading-tight hover:text-slate-600 transition-colors">
            {title}
          </h2>

          <div className="flex items-center space-x-4 text-sm text-slate-600 mb-3">
            <span className="font-medium">{author}</span>
            <span>{publishedAt}</span>
          </div>

          <p className="text-slate-700 leading-relaxed">{excerpt}</p>
        </div>
      </Link>
    </article>
  )
}
