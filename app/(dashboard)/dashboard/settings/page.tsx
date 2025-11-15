"use client"

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/components/ui/use-toast'
import { Loader2, Crown } from 'lucide-react'

export default function SettingsPage() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<any>(null)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await fetch('/api/profile')
      if (response.ok) {
        const data = await response.json()
        setProfile(data.profile)
        setUser(data.user)
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and business profile</p>
      </div>

      {/* Subscription */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription Plan</CardTitle>
          <CardDescription>Manage your billing and subscription</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-semibold">
                  {user?.planType === 'PRO' ? 'Pro Plan' : user?.planType === 'BASIC' ? 'Basic Plan' : 'Free Plan'}
                </h3>
                {user?.planType === 'PRO' && (
                  <Badge className="bg-purple-600">
                    <Crown className="h-3 w-3 mr-1" />
                    PRO
                  </Badge>
                )}
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {user?.planType === 'PRO'
                  ? 'Auto-posting, analytics, and unlimited content'
                  : user?.planType === 'BASIC'
                  ? 'Content calendar and WhatsApp reminders'
                  : 'Limited features'}
              </p>
            </div>
            {user?.planType !== 'PRO' && (
              <Button>
                Upgrade to Pro
              </Button>
            )}
          </div>

          {user?.planType === 'FREE' && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <h4 className="font-semibold text-purple-900 mb-2">Upgrade to unlock:</h4>
              <ul className="space-y-1 text-sm text-purple-800">
                <li>• Auto-posting to Instagram & Facebook</li>
                <li>• Advanced analytics and insights</li>
                <li>• Unlimited content regeneration</li>
                <li>• Priority support</li>
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Business Profile */}
      {profile && (
        <Card>
          <CardHeader>
            <CardTitle>Business Profile</CardTitle>
            <CardDescription>Your business information for content generation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Business Name</Label>
                <Input value={profile.businessName} readOnly className="bg-gray-50" />
              </div>
              <div>
                <Label>Industry</Label>
                <Input value={profile.niche} readOnly className="bg-gray-50" />
              </div>
              <div>
                <Label>Location</Label>
                <Input value={profile.location} readOnly className="bg-gray-50" />
              </div>
              <div>
                <Label>Brand Tone</Label>
                <Input value={profile.brandTone} readOnly className="bg-gray-50" />
              </div>
            </div>
            <div>
              <Label>Services</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {(profile.services as string[]).map((service: string, index: number) => (
                  <Badge key={index} variant="secondary">{service}</Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Social Media Connections */}
      <Card>
        <CardHeader>
          <CardTitle>Social Media Connections</CardTitle>
          <CardDescription>Connect your social media accounts for auto-posting</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg" />
              <div>
                <p className="font-medium">Instagram</p>
                <p className="text-sm text-gray-500">Not connected</p>
              </div>
            </div>
            <Button variant="outline" disabled>Connect</Button>
          </div>
          <div className="flex items-center justify-between p-3 border rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg" />
              <div>
                <p className="font-medium">Facebook</p>
                <p className="text-sm text-gray-500">Not connected</p>
              </div>
            </div>
            <Button variant="outline" disabled>Connect</Button>
          </div>
          <p className="text-sm text-gray-500">
            Social media auto-posting requires a Pro subscription
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
