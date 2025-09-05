# LawWire Components

## New Components Added

### 1. LoadingScreen (`loading-screen.tsx`)

A full-screen loading animation component with the following features:

- **Central Logo**: Uses the existing `lawwire-logo.png`
- **Animated Tagline**: "For the People" with character-by-character falling animation
- **Responsive Design**: Works on all screen sizes
- **Smooth Transitions**: Fade in/out effects
- **Brand Consistency**: Uses LawWire's pink color scheme (#ff9295)

**Props:**
- `onLoadingComplete?: () => void` - Callback when animation completes

**Usage:**
```tsx
<LoadingScreen onLoadingComplete={() => setShowContent(true)} />
```

### 2. ClientLayout (`client-layout.tsx`)

A client-side wrapper that manages the loading state and content visibility.

**Features:**
- Manages loading screen visibility
- Handles smooth transition to main content
- Prevents content flash during initial load

**Props:**
- `children: React.ReactNode` - The main app content

### 3. InfiniteScrollMarquee (`infinite-scroll-marquee.tsx`)

A horizontal scrolling marquee component for trending topics.

**Features:**
- Infinite horizontal scrolling
- Pause on hover
- Smooth animations
- Gradient fade effects on edges
- No horizontal scrollbar issues

## Animation Details

### Character Fall Animation

The loading screen implements a sophisticated character-by-character falling animation:

1. **Initial State**: Characters start above the viewport (`translateY(-100vh)`)
2. **Fall Effect**: Each character falls with a slight rotation
3. **Bounce**: Characters bounce slightly when landing
4. **Settle**: Characters settle into final position
5. **Timing**: 150ms delay between each character

### CSS Keyframes

```css
@keyframes character-fall {
  0% {
    transform: translateY(-100vh) rotate(0deg);
    opacity: 0;
  }
  70% {
    transform: translateY(10px) rotate(5deg);
    opacity: 1;
  }
  85% {
    transform: translateY(-5px) rotate(-2deg);
    opacity: 1;
  }
  100% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
}
```

## Integration

The components are integrated into the main layout:

1. **Layout.tsx**: Wraps content with `ClientLayout`
2. **Global CSS**: Contains animation keyframes
3. **Tailwind Config**: Includes custom animations

## Performance Considerations

- Uses CSS transforms for hardware acceleration
- Minimal JavaScript for state management
- Optimized animation timing
- Prevents layout shifts during loading
- No impact on main content rendering
