"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles, Calendar as CalendarIcon, Loader2 } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'
import CalendarView from '@/components/calendar/calendar-view'

interface Post {
  id: string
  date: string
  caption: string
  hashtags: string[]
  imageUrl?: string
  postType: string
  status: string
}

export default function DashboardPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [posts, setPosts] = useState<Post[]>([])
  const [hasProfile, setHasProfile] = useState(false)

  useEffect(() => {
    checkProfile()
    fetchPosts()
  }, [])

  const checkProfile = async () => {
    try {
      const response = await fetch('/api/profile')
      if (response.ok) {
        const data = await response.json()
        setHasProfile(!!data.profile)
      } else {
        router.push('/onboarding')
      }
    } catch (error) {
      console.error('Error checking profile:', error)
    }
  }

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts')
      if (response.ok) {
        const data = await response.json()
        setPosts(data.posts || [])
      }
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateCalendar = async () => {
    setGenerating(true)
    try {
      const response = await fetch('/api/calendar/generate', {
        method: 'POST',
      })

      if (!response.ok) throw new Error('Failed to generate calendar')

      const data = await response.json()
      setPosts(data.posts)

      toast({
        title: "Calendar Generated!",
        description: `Created ${data.posts.length} posts for the next 30 days.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate calendar. Please try again.",
        variant: "destructive"
      })
    } finally {
      setGenerating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
      </div>
    )
  }

  if (!hasProfile) {
    return null
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Content Calendar</h1>
          <p className="text-gray-600 mt-1">Manage your social media posts for the next 30 days</p>
        </div>
        <Button
          onClick={handleGenerateCalendar}
          disabled={generating}
          size="lg"
        >
          {generating ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Generate Calendar
            </>
          )}
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Total Posts</CardDescription>
            <CardTitle className="text-3xl">{posts.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Scheduled</CardDescription>
            <CardTitle className="text-3xl">
              {posts.filter(p => p.status === 'SCHEDULED').length}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Posted</CardDescription>
            <CardTitle className="text-3xl">
              {posts.filter(p => p.status === 'POSTED').length}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Calendar View */}
      {posts.length > 0 ? (
        <CalendarView posts={posts} onPostUpdate={fetchPosts} />
      ) : (
        <Card className="py-16">
          <CardContent className="text-center">
            <CalendarIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Content Yet</h3>
            <p className="text-gray-600 mb-6">
              Generate your first 30-day content calendar with AI
            </p>
            <Button onClick={handleGenerateCalendar} disabled={generating} size="lg">
              {generating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Calendar
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
