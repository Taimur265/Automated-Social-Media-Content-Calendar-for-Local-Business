"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, TrendingUp, Heart, MessageCircle } from 'lucide-react'

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Track your social media performance</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center">
              <Heart className="h-4 w-4 mr-1" />
              Total Engagement
            </CardDescription>
            <CardTitle className="text-3xl">1,234</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-600">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center">
              <TrendingUp className="h-4 w-4 mr-1" />
              Reach
            </CardDescription>
            <CardTitle className="text-3xl">5,678</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-600">+18% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center">
              <MessageCircle className="h-4 w-4 mr-1" />
              Comments
            </CardDescription>
            <CardTitle className="text-3xl">89</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-600">+5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription className="flex items-center">
              <BarChart3 className="h-4 w-4 mr-1" />
              Best Post
            </CardDescription>
            <CardTitle className="text-lg">Hair Care Tip #5</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">342 likes</p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
          <CardDescription>AI-powered recommendations for better engagement</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-l-4 border-purple-600 pl-4 py-2">
            <h4 className="font-semibold">Best Time to Post</h4>
            <p className="text-sm text-gray-600">Your audience is most active on Tuesdays and Thursdays between 6-8 PM</p>
          </div>
          <div className="border-l-4 border-blue-600 pl-4 py-2">
            <h4 className="font-semibold">Top Performing Content</h4>
            <p className="text-sm text-gray-600">Educational posts get 3x more engagement than promotional content</p>
          </div>
          <div className="border-l-4 border-green-600 pl-4 py-2">
            <h4 className="font-semibold">Hashtag Recommendation</h4>
            <p className="text-sm text-gray-600">Using 15-20 hashtags increases reach by 40%</p>
          </div>
        </CardContent>
      </Card>

      {/* Content Type Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Content Type Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { type: 'Educational', engagement: 85, color: 'bg-purple-600' },
              { type: 'Behind the Scenes', engagement: 72, color: 'bg-blue-600' },
              { type: 'Testimonials', engagement: 68, color: 'bg-green-600' },
              { type: 'Promotional', engagement: 45, color: 'bg-orange-600' },
            ].map((item) => (
              <div key={item.type}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.type}</span>
                  <span className="font-semibold">{item.engagement}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{ width: `${item.engagement}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
