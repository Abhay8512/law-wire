'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useAuth } from '@/contexts/auth-context'
import {
  LayoutDashboard,
  FileText,
  Users,
  Gavel,
  BookOpen,
  TrendingUp,
  Link as LinkIcon,
  Mail,
  Image,
  Settings,
  BarChart3,
  Shield,
} from 'lucide-react'

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    requiredRole: 'viewer' as const,
  },
  {
    name: 'Articles',
    href: '/dashboard/articles',
    icon: FileText,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Expert Opinions',
    href: '/dashboard/opinions',
    icon: Users,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Court Cases',
    href: '/dashboard/cases',
    icon: Gavel,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Blog Posts',
    href: '/dashboard/blogs',
    icon: BookOpen,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Trending Topics',
    href: '/dashboard/trending',
    icon: TrendingUp,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Quick Links',
    href: '/dashboard/links',
    icon: LinkIcon,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Newsletter',
    href: '/dashboard/newsletter',
    icon: Mail,
    requiredRole: 'admin' as const,
  },
  {
    name: 'Media Library',
    href: '/dashboard/media',
    icon: Image,
    requiredRole: 'editor' as const,
  },
  {
    name: 'Analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
    requiredRole: 'viewer' as const,
  },
  {
    name: 'User Management',
    href: '/dashboard/users',
    icon: Shield,
    requiredRole: 'admin' as const,
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
    requiredRole: 'admin' as const,
  },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()
  const { hasPermission } = useAuth()

  const filteredNavigation = navigation.filter(item => 
    hasPermission(item.requiredRole)
  )

  return (
    <div className={cn('flex flex-col h-full bg-white border-r border-gray-200', className)}>
      {/* Logo */}
      <div className="flex items-center px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-[#ff9295] to-[#ffb3b6] rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Law Wire</h1>
            <p className="text-xs text-gray-500">Admin Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        {filteredNavigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          const Icon = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200',
                isActive
                  ? 'bg-[#ff9295] text-white shadow-sm'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          © 2025 Law Wire Admin
        </div>
      </div>
    </div>
  )
}
