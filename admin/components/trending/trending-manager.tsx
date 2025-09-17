'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FirebaseService } from '@/lib/firebase-service'
import { TrendingTopic } from '@/lib/types'
import { useToast } from '@/components/ui/use-toast'
import { Plus, X, GripVertical, Save } from 'lucide-react'

export function TrendingManager() {
  const [topics, setTopics] = useState<Omit<TrendingTopic, 'id' | 'createdAt' | 'updatedAt'>[]>([
    { title: '', url: '', order: 0, active: true }
  ])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadTrendingTopics()
  }, [])

  const loadTrendingTopics = async () => {
    try {
      setLoading(true)
      const fetchedTopics = await FirebaseService.getTrendingTopics()
      if (fetchedTopics.length > 0) {
        setTopics(fetchedTopics.map(topic => ({
          title: topic.title,
          url: topic.url || '',
          order: topic.order,
          active: topic.active
        })))
      }
    } catch (error) {
      console.error('Error loading trending topics:', error)
    } finally {
      setLoading(false)
    }
  }

  const addTopic = () => {
    setTopics(prev => [
      ...prev,
      { title: '', url: '', order: prev.length, active: true }
    ])
  }

  const removeTopic = (index: number) => {
    setTopics(prev => prev.filter((_, i) => i !== index))
  }

  const updateTopic = (index: number, field: string, value: any) => {
    setTopics(prev => prev.map((topic, i) => 
      i === index ? { ...topic, [field]: value } : topic
    ))
  }

  const moveTopic = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === topics.length - 1)
    ) {
      return
    }

    const newTopics = [...topics]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    
    // Swap topics
    const temp = newTopics[index]
    newTopics[index] = newTopics[targetIndex]
    newTopics[targetIndex] = temp
    
    // Update order values
    newTopics.forEach((topic, i) => {
      topic.order = i
    })
    
    setTopics(newTopics)
  }

  const saveTrendingTopics = async () => {
    try {
      setSaving(true)
      
      // Filter out empty topics and update order
      const validTopics = topics
        .filter(topic => topic.title.trim() !== '')
        .map((topic, index) => ({
          ...topic,
          order: index
        }))

      await FirebaseService.updateTrendingTopics(validTopics)
      
      toast({
        title: 'Trending topics updated',
        description: 'Your changes have been saved successfully.',
      })
    } catch (error: any) {
      toast({
        title: 'Error saving topics',
        description: error.message || 'Failed to save trending topics.',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse" />
        <div className="h-64 bg-gray-200 rounded animate-pulse" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Trending Topics</h1>
          <p className="text-gray-600">Manage the trending topics marquee on the homepage</p>
        </div>
        <Button
          onClick={saveTrendingTopics}
          disabled={saving}
          className="bg-[#ff9295] hover:bg-[#ff7a7e]"
        >
          {saving ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Saving...</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </div>
          )}
        </Button>
      </div>

      {/* Topics Manager */}
      <Card>
        <CardHeader>
          <CardTitle>Trending Topics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {topics.map((topic, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
              <div className="flex flex-col space-y-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => moveTopic(index, 'up')}
                  disabled={index === 0}
                  className="h-6 w-6 p-0"
                >
                  ↑
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => moveTopic(index, 'down')}
                  disabled={index === topics.length - 1}
                  className="h-6 w-6 p-0"
                >
                  ↓
                </Button>
              </div>
              
              <GripVertical className="w-4 h-4 text-gray-400" />
              
              <div className="flex-1 space-y-2">
                <Input
                  placeholder="Topic title (required)"
                  value={topic.title}
                  onChange={(e) => updateTopic(index, 'title', e.target.value)}
                />
                <Input
                  placeholder="URL (optional)"
                  value={topic.url}
                  onChange={(e) => updateTopic(index, 'url', e.target.value)}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <label className="flex items-center space-x-2 text-sm">
                  <input
                    type="checkbox"
                    checked={topic.active}
                    onChange={(e) => updateTopic(index, 'active', e.target.checked)}
                    className="rounded"
                  />
                  <span>Active</span>
                </label>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeTopic(index)}
                  className="text-red-600 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
          
          <Button
            variant="outline"
            onClick={addTopic}
            className="w-full"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Topic
          </Button>
        </CardContent>
      </Card>

      {/* Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center space-x-4 text-sm">
              <span className="font-semibold text-gray-800">Trending:</span>
              <div className="flex space-x-6">
                {topics
                  .filter(topic => topic.active && topic.title.trim())
                  .map((topic, index) => (
                    <span key={index} className="text-gray-600">
                      {topic.title}
                    </span>
                  ))}
              </div>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            This is how the trending topics will appear on the homepage marquee.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
