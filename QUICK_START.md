# Law Wire Admin Dashboard - Quick Start Guide

Your Firebase configuration is already integrated! Follow these simple steps to get started.

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies

**Main Website:**
```bash
# In the root directory
npm install
# or
pnpm install
```

**Admin Dashboard:**
```bash
# Navigate to admin directory
cd admin
pnpm install
```

### Step 2: Start Both Applications

**Terminal 1 - Main Website:**
```bash
npm run dev
# Runs on http://localhost:3000
```

**Terminal 2 - Admin Dashboard:**
```bash
cd admin
pnpm dev
# Runs on http://localhost:3001
```

### Step 3: Create Your First Admin User

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your "law-wire" project
3. Go to **Authentication** → **Users**
4. Click **"Add user"**
5. Enter your email and password
6. Copy the **User UID** (you'll need this)

### Step 4: Set User Role in Database

1. In Firebase Console, go to **Firestore Database**
2. Click **"Start collection"**
3. Collection ID: `users`
4. Document ID: **Paste the User UID from step 3**
5. Add these fields:
   ```
   email: "your-email@example.com"
   role: "admin"
   displayName: "Your Name"
   createdAt: [Current timestamp]
   ```
6. Click **Save**

### Step 5: Login and Test

1. Go to `http://localhost:3001/login`
2. Login with your credentials
3. You should see the admin dashboard!

## 🎯 What's Already Configured

✅ **Firebase Project**: law-wire  
✅ **Authentication**: Email/Password enabled  
✅ **Firestore Database**: Ready for content  
✅ **Storage**: Ready for image uploads  
✅ **Security Rules**: Basic rules applied  

## 🔧 Firebase Services Status

Your Firebase project should have these services enabled:

- **Authentication** ✅ (Email/Password provider)
- **Firestore Database** ✅ (Start in test mode)
- **Storage** ✅ (Start in test mode)

If any service isn't enabled, enable it in the Firebase Console.

## 📝 Create Your First Article

1. In the admin dashboard, go to **Articles** → **New Article**
2. Fill in the details:
   - Title: "Welcome to Law Wire"
   - Content: Add some sample content
   - Category: "Legal News"
   - Status: "Published"
3. Click **Publish**
4. Check the main website at `http://localhost:3000` - your article should appear!

## 🎨 Customize Trending Topics

1. Go to **Dashboard** → **Trending Topics**
2. Add your trending legal topics
3. Click **Save Changes**
4. Check the homepage marquee for updates

## 🛠️ Troubleshooting

**Can't login?**
- Make sure you created the user in Firebase Authentication
- Verify the user document exists in Firestore with role "admin"

**No content showing?**
- Check that articles are published (not draft)
- Verify Firestore security rules allow reading published content

**Images not uploading?**
- Make sure Firebase Storage is enabled
- Check that storage security rules allow authenticated writes

## 🚀 Production Deployment

When ready for production:

1. **Build both applications:**
   ```bash
   npm run build
   cd admin && pnpm build
   ```

2. **Deploy to Vercel/Netlify**
3. **Update Firebase authorized domains**
4. **Tighten security rules**

## 📚 Full Documentation

For detailed setup and advanced features, see `SETUP_GUIDE.md`

---

**🎉 You're ready to go!** Your Law Wire admin system is fully configured and ready to manage content.
