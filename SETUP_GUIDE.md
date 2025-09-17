# Law Wire Admin Dashboard - Complete Setup Guide

This guide will walk you through setting up the complete Law Wire admin dashboard system with Firebase integration.

## 🏗️ System Architecture

The system consists of two main components:
1. **Main Website** (`/`) - The public Law Wire website that displays content
2. **Admin Dashboard** (`/admin/`) - The content management system for administrators

Both applications share the same Firebase database for real-time content synchronization.

## 📋 Prerequisites

- Node.js 18+ and npm/pnpm/yarn
- Firebase account (free tier is sufficient for development)
- Basic knowledge of Next.js and React

## 🚀 Step 1: Firebase Setup

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a project"
3. Enter project name: `law-wire` (or your preferred name)
4. Enable Google Analytics (optional)
5. Create project

### 1.2 Enable Required Services

#### Authentication
1. Go to Authentication → Sign-in method
2. Enable "Email/Password" provider
3. Add authorized domains if deploying to production

#### Firestore Database
1. Go to Firestore Database
2. Click "Create database"
3. Choose "Start in test mode" (we'll add security rules later)
4. Select a location close to your users

#### Storage
1. Go to Storage
2. Click "Get started"
3. Choose "Start in test mode"
4. Use the same location as Firestore

### 1.3 Get Configuration Keys

1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" → Web app
4. Register app with name "Law Wire"
5. Copy the configuration object

## 🔧 Step 2: Main Website Setup

### 2.1 Install Dependencies

```bash
# In the root directory (main website)
npm install firebase
# or
pnpm add firebase
```

### 2.2 Environment Configuration

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Fill in your Firebase configuration in `.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 2.3 Start Development Server

```bash
npm run dev
# or
pnpm dev
```

The main website will be available at `http://localhost:3000`

## 🛠️ Step 3: Admin Dashboard Setup

### 3.1 Install Dependencies

```bash
# Navigate to admin directory
cd admin

# Install dependencies
pnpm install
```

### 3.2 Environment Configuration

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Use the same Firebase configuration as the main website:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3.3 Start Admin Dashboard

```bash
pnpm dev
```

The admin dashboard will be available at `http://localhost:3001`

## 👤 Step 4: Create Admin User

### 4.1 Create User in Firebase Console

1. Go to Firebase Console → Authentication → Users
2. Click "Add user"
3. Enter email: `admin@lawwire.com` (or your preferred email)
4. Enter a secure password
5. Click "Add user"

### 4.2 Add User Role in Firestore

1. Go to Firestore Database
2. Click "Start collection"
3. Collection ID: `users`
4. Document ID: Use the UID from the user you just created
5. Add fields:
```json
{
  "email": "admin@lawwire.com",
  "role": "admin",
  "displayName": "Admin User",
  "createdAt": "2025-01-17T00:00:00Z"
}
```

## 🔐 Step 5: Security Rules

### 5.1 Firestore Security Rules

Go to Firestore → Rules and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read their own user document
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Only authenticated users can read published content
    match /articles/{document} {
      allow read: if resource.data.status == 'published';
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'editor'];
    }
    
    match /expertOpinions/{document} {
      allow read: if resource.data.status == 'published';
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'editor'];
    }
    
    match /courtCases/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'editor'];
    }
    
    match /trendingTopics/{document} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'editor'];
    }
    
    match /activities/{document} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 5.2 Storage Security Rules

Go to Storage → Rules and replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /images/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 🧪 Step 6: Testing the System

### 6.1 Test Admin Login

1. Go to `http://localhost:3001/login`
2. Login with your admin credentials
3. You should see the dashboard

### 6.2 Create Test Content

1. Go to Articles → New Article
2. Create a test article with:
   - Title: "Test Article"
   - Content: Some sample content
   - Category: Legal News
   - Status: Published
3. Save the article

### 6.3 Verify Main Website

1. Go to `http://localhost:3000`
2. You should see your test article appear on the homepage
3. Test the trending topics by going to Dashboard → Trending Topics

## 🚀 Step 7: Production Deployment

### 7.1 Build Applications

```bash
# Build main website
npm run build

# Build admin dashboard
cd admin
pnpm build
```

### 7.2 Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy both applications
5. Update Firebase authorized domains

### 7.3 Update Firebase Settings

1. Add your production domains to Firebase Authentication
2. Update CORS settings if needed
3. Review and tighten security rules for production

## 🔧 Step 8: Additional Configuration

### 8.1 Email Templates (Optional)

Configure Firebase Authentication email templates:
1. Go to Authentication → Templates
2. Customize password reset and verification emails

### 8.2 Analytics (Optional)

Add Google Analytics to track content performance:
1. Enable Analytics in Firebase
2. Add tracking code to both applications

### 8.3 Backup Strategy

Set up automated Firestore backups:
1. Go to Firestore → Backups
2. Schedule regular backups

## 🆘 Troubleshooting

### Common Issues

1. **Firebase connection errors**: Check environment variables
2. **Permission denied**: Verify Firestore security rules
3. **Images not loading**: Check Storage security rules
4. **Login issues**: Verify user exists and has correct role

### Getting Help

1. Check the console for error messages
2. Verify Firebase configuration
3. Test with Firebase emulator for development
4. Check network connectivity and CORS settings

## 🎉 You're Done!

Your Law Wire admin dashboard system is now fully set up and ready to use. You can:

- Create and manage articles, expert opinions, and court cases
- Upload and manage media files
- Control trending topics on the homepage
- Monitor content analytics
- Manage user permissions

The system provides real-time synchronization between the admin dashboard and the main website, ensuring content appears immediately after publishing.
