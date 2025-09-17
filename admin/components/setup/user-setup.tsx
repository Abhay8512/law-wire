'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { doc, setDoc, Timestamp } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { User } from '@/lib/types'
import { useToast } from '@/components/ui/use-toast'

export function UserSetup() {
  const [userData, setUserData] = useState({
    uid: '8tfjnTXevMaX0BCyOVF6dE0qd4u2', // Your user UID
    email: 'admin@lawwire.in',
    displayName: 'Admin User',
    role: 'admin' as User['role']
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const createUserDocument = async () => {
    if (!userData.uid || !userData.email) {
      toast({
        title: 'Validation Error',
        description: 'UID and email are required.',
        variant: 'destructive',
      })
      return
    }

    setLoading(true)

    try {
      const userDocData = {
        email: userData.email,
        role: userData.role,
        createdAt: Timestamp.now(),
        lastLogin: Timestamp.now(),
      }

      // Only add displayName if it's provided
      if (userData.displayName && userData.displayName.trim()) {
        userDocData.displayName = userData.displayName.trim()
      }

      await setDoc(doc(db, 'users', userData.uid), userDocData)

      toast({
        title: 'Success!',
        description: 'User document created successfully. You can now login.',
      })
    } catch (error: any) {
      console.error('Error creating user document:', error)
      toast({
        title: 'Error',
        description: error.message || 'Failed to create user document.',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Setup Admin User</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="uid">User UID</Label>
            <Input
              id="uid"
              value={userData.uid}
              onChange={(e) => setUserData(prev => ({ ...prev, uid: e.target.value }))}
              placeholder="Firebase Auth User UID"
            />
            <p className="text-xs text-gray-500 mt-1">
              Get this from Firebase Console → Authentication → Users
            </p>
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={userData.email}
              onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="admin@lawwire.in"
            />
          </div>

          <div>
            <Label htmlFor="displayName">Display Name (Optional)</Label>
            <Input
              id="displayName"
              value={userData.displayName}
              onChange={(e) => setUserData(prev => ({ ...prev, displayName: e.target.value }))}
              placeholder="Admin User"
            />
          </div>

          <div>
            <Label htmlFor="role">Role</Label>
            <Select
              value={userData.role}
              onValueChange={(value) => setUserData(prev => ({ ...prev, role: value as User['role'] }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={createUserDocument}
            disabled={loading}
            className="w-full bg-[#ff9295] hover:bg-[#ff7a7e]"
          >
            {loading ? 'Creating...' : 'Create User Document'}
          </Button>

          <div className="text-center text-sm text-gray-600">
            <p>After creating the user document, go to:</p>
            <p className="font-mono text-xs bg-gray-100 p-2 rounded mt-2">
              /login
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
