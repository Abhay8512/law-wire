# Video Components Documentation

## Overview
The LawWire video components provide a comprehensive video viewing experience with YouTube integration, featuring both a full video section and a compact sidebar widget for legal content consumption.

## Components

### 1. VideoSection (`video-section.tsx`)
A comprehensive video library component with grid/list views, category filtering, and professional video cards.

### 2. VideoWidget (`video-widget.tsx`)
A compact sidebar widget displaying featured videos with thumbnails and quick access to video content.

## VideoSection Component

### Features
- **Grid/List View Toggle**: Switch between grid and list layouts
- **Category Filtering**: Filter videos by legal categories
- **Live Video Support**: Special badges and indicators for live streams
- **Professional Video Cards**: Detailed video information with thumbnails
- **YouTube Integration**: Direct links to YouTube videos
- **Responsive Design**: Optimized for all screen sizes

### Props Interface
```tsx
interface VideoSectionProps {
  className?: string
}
```

### Video Data Structure
```tsx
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
```

### Categories
- Supreme Court
- High Court
- Legal Analysis
- Breaking News
- Education
- Career Guide

### Sample Videos Included
1. **Supreme Court Live**: Constitutional bench hearing (Live)
2. **Criminal Laws 2024**: Expert analysis and breakdown
3. **Environmental Law**: High Court judgment explanation
4. **Career Guide**: Legal profession guidance
5. **Constitutional Law**: Educational masterclass
6. **Digital Privacy**: Breaking news coverage

## VideoWidget Component

### Features
- **Compact Design**: Optimized for sidebar placement
- **Featured Video**: Large thumbnail with play overlay
- **Video List**: Smaller thumbnails for additional videos
- **Live Indicators**: Real-time live stream badges
- **Quick Access**: Direct YouTube integration

### Props Interface
```tsx
interface VideoWidgetProps {
  title?: string
  videos?: VideoData[]
  className?: string
}
```

### Default Configuration
- Shows 3 videos by default
- First video as featured (larger thumbnail)
- Remaining videos in compact list format
- "View All Videos" link at bottom

## Visual Design

### VideoSection Design
- **Header**: Title with play icon and view mode toggles
- **Category Filters**: Horizontal scrollable filter buttons
- **Video Cards**: Professional cards with hover effects
- **Grid Layout**: 1-3 columns responsive grid
- **List Layout**: Horizontal cards with side-by-side content

### VideoWidget Design
- **Compact Header**: Title with video count indicator
- **Featured Video**: Large thumbnail (400x225 aspect ratio)
- **Video List**: Small thumbnails (120x68 aspect ratio)
- **Play Overlays**: Centered play buttons with hover effects

## Interactive Features

### Video Cards
- **Hover Effects**: Scale animations and overlay changes
- **Play Buttons**: Prominent play buttons with animations
- **Duration Badges**: Bottom-right duration display
- **Live Badges**: Animated live indicators
- **Category Tags**: Color-coded category badges

### User Interactions
- **Click to Play**: Opens YouTube in new tab
- **Category Filtering**: Instant filter application
- **View Mode Toggle**: Smooth transition between layouts
- **Hover Previews**: Enhanced visual feedback

## YouTube Integration

### Current Implementation
```tsx
const handleVideoClick = (video: Video) => {
  window.open(`https://www.youtube.com/watch?v=${video.youtubeId}`, '_blank')
}
```

### Future Enhancements
- **Embedded Player**: In-page video playback
- **Playlist Support**: Sequential video playback
- **Auto-play**: Continuous video experience
- **Video Analytics**: Track viewing metrics

## Dummy Content

### Video Thumbnails
Uses the existing 500x300 images from the public folder:
- `500x300_562461-know-the-law-sc.webp`
- `500x300_1313365-ncpcr.webp`
- `500x300_610847-gratuity.webp`
- `500x300_1706303-job-updates.webp`
- `500x300_617189-dewan-housing-finance-ltd.webp`
- `500x300_1131814-madhya-pradesh-high-court-gwalior-bench.webp`

### Sample Content
- **Legal Topics**: Constitutional law, criminal law, environmental law
- **Court Coverage**: Supreme Court, High Courts, tribunals
- **Educational Content**: Legal career guidance, masterclasses
- **Breaking News**: Real-time legal developments
- **Live Streams**: Court proceedings and expert discussions

## Integration Points

### Main Page Integration
```tsx
// Added after Expert Opinions section
<VideoSection className="mt-12 md:mt-16" />
```

### Sidebar Integration
```tsx
// Added before Newsletter Subscription
<VideoWidget title="Legal Video Updates" />
```

## Responsive Behavior

### Desktop (lg+)
- **VideoSection**: 3-column grid layout
- **VideoWidget**: Full-width sidebar component
- **Hover Effects**: Enhanced animations and overlays

### Tablet (md)
- **VideoSection**: 2-column grid layout
- **VideoWidget**: Maintains full functionality
- **Touch Optimization**: Larger touch targets

### Mobile (sm)
- **VideoSection**: Single column layout
- **VideoWidget**: Stacked layout with smaller thumbnails
- **Simplified UI**: Reduced complexity for mobile

## Performance Considerations

### Image Optimization
- **Next.js Image**: Automatic optimization and lazy loading
- **WebP Format**: Optimized image formats for faster loading
- **Responsive Images**: Multiple sizes for different viewports

### Smooth Animations
- **CSS Transforms**: Hardware-accelerated animations
- **Transition Timing**: Optimized duration and easing
- **Hover States**: Smooth interactive feedback

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels and descriptions
- **Focus Management**: Clear focus indicators
- **Alt Text**: Descriptive image alt attributes
- **Color Contrast**: WCAG compliant color schemes

## Future Enhancements

### Planned Features
1. **Video Search**: Search functionality within video library
2. **Bookmarks**: Save videos for later viewing
3. **Playlists**: Curated video collections
4. **Comments**: User engagement features
5. **Recommendations**: AI-powered video suggestions
6. **Offline Viewing**: Download for offline access

### API Integration
```tsx
// Future API structure
const fetchVideos = async (category?: string) => {
  const response = await fetch(`/api/videos?category=${category}`)
  return response.json()
}
```

### Analytics Integration
```tsx
// Track video interactions
const trackVideoView = (videoId: string) => {
  analytics.track('video_viewed', {
    video_id: videoId,
    source: 'lawwire_website'
  })
}
```

The video components provide a professional, engaging way for LawWire users to consume legal video content, with both comprehensive browsing and quick access options.
