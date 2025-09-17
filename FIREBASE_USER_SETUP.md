# Quick Fix for User Login Issue

## Problem
The login is failing because the user document doesn't exist in Firestore with the proper role.

## Solution Options

### Option 1: Use the Setup Page (Recommended)

1. Start the admin dashboard:
   ```bash
   cd admin
   pnpm dev
   ```

2. Go to: `http://localhost:3001/setup`

3. The form should be pre-filled with your user details:
   - **UID**: `8tfjnTXevMaX0BCyOVF6dE0qd4u2`
   - **Email**: `admin@lawwire.in`
   - **Display Name**: `Admin User`
   - **Role**: `admin`

4. Click **"Create User Document"**

5. After success, go to: `http://localhost:3001/login`

6. Login with:
   - **Email**: `admin@lawwire.in`
   - **Password**: `abhay@123`

### Option 2: Manual Firestore Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your "law-wire" project
3. Go to **Firestore Database**
4. Click **"Start collection"** (if no collections exist)
5. Collection ID: `users`
6. Document ID: `8tfjnTXevMaX0BCyOVF6dE0qd4u2`
7. Add these fields:
   ```
   email: "admin@lawwire.in"
   role: "admin"
   displayName: "Admin User"
   createdAt: [Current timestamp]
   lastLogin: [Current timestamp]
   ```
8. Click **Save**

### Option 3: Get Your Actual User UID

If the UID `8tfjnTXevMaX0BCyOVF6dE0qd4u2` is not correct:

1. Go to Firebase Console → Authentication → Users
2. Find your user `admin@lawwire.in`
3. Copy the **User UID**
4. Use that UID in Option 1 or Option 2

## After Setup

Once the user document is created, you should be able to:

1. Login at `http://localhost:3001/login`
2. Access the admin dashboard
3. Create articles and manage content
4. See content appear on the main website at `http://localhost:3000`

## Verification

To verify the setup worked:

1. Login to admin dashboard
2. Go to Dashboard - you should see your user info
3. Create a test article
4. Check the main website to see if it appears

## Need Help?

If you're still having issues:

1. Check the browser console for error messages
2. Verify the user exists in Firebase Authentication
3. Verify the user document exists in Firestore
4. Make sure the UID matches between Authentication and Firestore
