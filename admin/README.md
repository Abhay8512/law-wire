# Law Wire Admin Dashboard

A comprehensive content management system for the Law Wire legal news website.

## Features

- **Authentication**: Secure login with Firebase Auth and role-based access control
- **Content Management**: Create, edit, and manage articles, expert opinions, court cases, and blog posts
- **Rich Text Editor**: Advanced editor with formatting, images, and links
- **Media Management**: Upload and manage images and documents
- **Analytics Dashboard**: Content statistics and performance metrics
- **Real-time Updates**: Live content synchronization with the main website
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Backend**: Firebase (Firestore, Storage, Auth)
- **Editor**: TipTap rich text editor
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Firebase project with Firestore, Storage, and Authentication enabled

### Installation

1. Clone the repository and navigate to the admin folder:
   ```bash
   cd admin
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your Firebase configuration values in `.env.local`.

4. Start the development server:
   ```bash
   pnpm dev
   ```

The admin dashboard will be available at `http://localhost:3001`.

### Firebase Setup

1. Create a new Firebase project at https://console.firebase.google.com
2. Enable Authentication with Email/Password provider
3. Create a Firestore database
4. Enable Storage for file uploads
5. Add your domain to authorized domains in Authentication settings

### User Roles

- **Admin**: Full access to all features including user management and settings
- **Editor**: Can create, edit, and manage content
- **Viewer**: Read-only access to dashboard and analytics

### Initial Setup

1. Create your first admin user through Firebase Console Authentication
2. Add a user document in Firestore with role 'admin':
   ```json
   {
     "email": "admin@lawwire.com",
     "role": "admin",
     "displayName": "Admin User",
     "createdAt": "2025-01-17T00:00:00Z"
   }
   ```

## Project Structure

```
admin/
├── app/                    # Next.js App Router pages
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── articles/         # Article management
│   ├── dashboard/        # Dashboard components
│   ├── editor/           # Rich text editor
│   ├── layout/           # Layout components
│   └── ui/               # Reusable UI components
├── contexts/             # React contexts
├── lib/                  # Utilities and services
│   ├── firebase.ts       # Firebase configuration
│   ├── firebase-service.ts # Firebase operations
│   ├── auth.ts           # Authentication service
│   └── types.ts          # TypeScript types
└── public/               # Static assets
```

## Available Scripts

- `pnpm dev` - Start development server on port 3001
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Content Types

### Articles
- Title, slug, content, excerpt
- Author, category, tags
- Featured image, SEO settings
- Status: draft, published, archived

### Expert Opinions
- Author details and credentials
- Opinion content and analysis
- Category and tags

### Court Cases
- Case details and parties
- Judgment text and summary
- Court and judge information

### Blog Posts
- General blog content
- Author and category
- Publishing options

## Security

- Role-based access control
- Firebase Security Rules
- Input validation and sanitization
- Secure file uploads

## Deployment

1. Build the application:
   ```bash
   pnpm build
   ```

2. Deploy to your preferred hosting platform (Vercel, Netlify, etc.)

3. Set environment variables in your hosting platform

4. Update Firebase authorized domains

## Contributing

1. Follow the existing code style and patterns
2. Add proper TypeScript types
3. Include error handling
4. Test thoroughly before submitting

## Support

For issues and questions, please contact the development team or create an issue in the repository.
