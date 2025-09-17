'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ImageUpload } from '@/components/media/image-upload'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/use-toast'
import { Copy, Download, Trash2 } from 'lucide-react'

export default function MediaPage() {
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  const { toast } = useToast()

  const handleImageUploaded = (url: string) => {
    if (url && !uploadedImages.includes(url)) {
      setUploadedImages(prev => [url, ...prev])
    }
  }

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url)
    toast({
      title: 'Copied to clipboard',
      description: 'Image URL has been copied to your clipboard.',
    })
  }

  const removeImage = (url: string) => {
    setUploadedImages(prev => prev.filter(img => img !== url))
    toast({
      title: 'Image removed',
      description: 'Image has been removed from the list.',
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Media Library</h1>
        <p className="text-gray-600">Upload and manage images for your content</p>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Upload New Image</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageUpload onImageUploaded={handleImageUploaded} />
        </CardContent>
      </Card>

      {/* Uploaded Images */}
      {uploadedImages.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {uploadedImages.map((url, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <img
                    src={url}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-32 object-cover rounded mb-3"
                  />
                  <div className="space-y-2">
                    <Input
                      value={url}
                      readOnly
                      className="text-xs"
                    />
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(url)}
                        className="flex-1"
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(url, '_blank')}
                      >
                        <Download className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeImage(url)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Usage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>How to Use</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-gray-600">
            <p>
              <strong>1. Upload Images:</strong> Drag and drop images or click to select files. 
              Supported formats: PNG, JPG, GIF (max 5MB).
            </p>
            <p>
              <strong>2. Copy URLs:</strong> Use the copy button to get the image URL for use in articles.
            </p>
            <p>
              <strong>3. In Articles:</strong> Paste the URL in the rich text editor's image tool or 
              use it as a featured image URL.
            </p>
            <p>
              <strong>4. Best Practices:</strong> Use descriptive filenames and optimize images 
              for web before uploading.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
