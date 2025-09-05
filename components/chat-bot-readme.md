# ChatBot Component Documentation

## Overview
The ChatBot component is an intelligent assistant for the LawWire website that provides automated responses to user queries about legal information, website navigation, and general support.

## Features

### 🎯 **Core Functionality**
- **Fixed Positioning**: Bottom-right corner, responsive positioning
- **Smart Responses**: Keyword-based response system for legal queries
- **Chat Interface**: Full conversation history with typing indicators
- **Tooltip**: "Ask me anything" tooltip on first visit
- **Mobile Responsive**: Adapts to different screen sizes

### 🎨 **Visual Design**
- **Brand Colors**: Uses LawWire's pink theme (#ff9295)
- **Smooth Animations**: Slide-in chat window, typing indicators
- **Professional UI**: Clean chat interface with user/bot message distinction
- **Icons**: Bot and user icons for message identification

### 💬 **Response Categories**

#### 1. Greetings
- "Hello", "Hi", "Good morning", etc.
- Welcomes users and offers assistance

#### 2. Legal Information
- **Supreme Court**: Latest judgments, pending cases, verdicts
- **High Courts**: State-wise updates, court proceedings
- **Case Status**: How to track cases and find case information
- **Legal News**: Breaking news and legal developments
- **Bare Acts**: Indian legal statutes and amendments

#### 3. Website Navigation
- **Search Help**: How to use search functionality
- **Navigation**: Guide to website sections and features
- **Subscription**: Newsletter signup information

#### 4. LawWire Information
- **About**: Platform information and mission
- **Services**: Available features and offerings
- **Contact**: How to reach support

#### 5. Additional Support
- **Legal Advice Disclaimer**: Clarifies that LawWire provides information, not legal advice
- **Court Timings**: General court operating hours
- **Filing Information**: Guidance on legal document filing

## Technical Implementation

### State Management
```tsx
const [isOpen, setIsOpen] = useState(false)           // Chat window visibility
const [messages, setMessages] = useState<Message[]>([]) // Conversation history
const [inputValue, setInputValue] = useState("")      // Current input
const [isTyping, setIsTyping] = useState(false)       // Bot typing indicator
const [showTooltip, setShowTooltip] = useState(true)  // Initial tooltip
```

### Message Interface
```tsx
interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}
```

### Response System
- **Keyword Matching**: Uses `message.includes()` for pattern recognition
- **Regex Patterns**: For greeting detection
- **Fallback Response**: Default helpful message for unrecognized queries

### Animations
- **Chat Window**: Slide-in from bottom animation
- **Typing Indicator**: Bouncing dots animation
- **Tooltip**: Bounce animation for attention
- **Button Hover**: Scale and shadow effects

## Integration

### Layout Integration
```tsx
// In app/layout.tsx
<ClientLayout>
  {children}
  <FloatingActionButton />
  <ChatBot />
</ClientLayout>
```

### Positioning
- **Desktop**: `right-24` (96px from right) to avoid FloatingActionButton
- **Mobile**: `right-4` (16px from right) for better mobile experience
- **Z-Index**: `z-40` to appear above content but below modals

## Responsive Design

### Breakpoints
- **Mobile**: `w-72 h-80` (288px × 320px)
- **Small**: `w-80 h-96` (320px × 384px)
- **Medium+**: `w-96 h-96` (384px × 384px)

### Mobile Considerations
- Smaller chat window on mobile devices
- Touch-friendly button sizes
- Responsive text sizing
- Proper spacing from screen edges

## Usage Examples

### Basic Integration
```tsx
import { ChatBot } from "@/components/chat-bot"

export default function Layout() {
  return (
    <div>
      {/* Your content */}
      <ChatBot />
    </div>
  )
}
```

### Custom Styling
```tsx
<ChatBot className="custom-positioning" />
```

## Performance Considerations

- **Lazy Loading**: Chat window only renders when opened
- **Efficient State**: Minimal re-renders with proper state management
- **Smooth Animations**: CSS transforms for hardware acceleration
- **Auto-scroll**: Smooth scrolling to latest messages

## Future Enhancements

### Potential Improvements
1. **AI Integration**: Connect to actual AI service for more sophisticated responses
2. **Search Integration**: Link responses to actual website content
3. **User Sessions**: Remember conversation history across visits
4. **Analytics**: Track common queries for content improvement
5. **Multi-language**: Support for regional languages
6. **Voice Input**: Speech-to-text functionality
7. **File Sharing**: Allow users to share documents or screenshots

### API Integration Ready
The component is structured to easily integrate with external APIs:
```tsx
const getBotResponse = async (userMessage: string): Promise<string> => {
  // Replace with actual API call
  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message: userMessage })
  })
  return response.json()
}
```

## Accessibility

- **Keyboard Navigation**: Enter key to send messages
- **Screen Reader**: Proper ARIA labels and semantic HTML
- **Focus Management**: Proper focus handling in chat interface
- **Color Contrast**: Meets WCAG guidelines for text readability

The ChatBot component enhances user experience by providing instant assistance and guidance, making the LawWire platform more accessible and user-friendly.
