import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ActivityItem } from '@/lib/types'
import { formatRelativeTime } from '@/lib/utils'
import { FileText, Users, Gavel, BookOpen, Plus, Edit, Trash2 } from 'lucide-react'

interface RecentActivityProps {
  activities: ActivityItem[]
}

const typeIcons = {
  article: FileText,
  opinion: Users,
  case: Gavel,
  blog: BookOpen,
}

const actionIcons = {
  created: Plus,
  updated: Edit,
  published: FileText,
  deleted: Trash2,
}

const actionColors = {
  created: 'text-green-600',
  updated: 'text-blue-600',
  published: 'text-purple-600',
  deleted: 'text-red-600',
}

export function RecentActivity({ activities }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">
              No recent activity
            </p>
          ) : (
            activities.map((activity) => {
              const TypeIcon = typeIcons[activity.type]
              const ActionIcon = actionIcons[activity.action]
              const actionColor = actionColors[activity.action]

              return (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <TypeIcon className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <ActionIcon className={`w-3 h-3 ${actionColor}`} />
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.author}</span>
                        <span className="text-gray-600"> {activity.action} </span>
                        <span className="font-medium">{activity.title}</span>
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatRelativeTime(activity.timestamp)}
                    </p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
