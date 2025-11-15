"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react'
import { useToast } from '@/components/ui/use-toast'

const NICHES = [
  { value: 'salon', label: 'Salon & Spa' },
  { value: 'gym', label: 'Gym & Fitness' },
  { value: 'cafe', label: 'Café & Restaurant' },
  { value: 'tutor', label: 'Tutoring Center' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'retail', label: 'Retail Shop' },
  { value: 'beauty', label: 'Beauty Services' },
  { value: 'local-service', label: 'Local Service' },
  { value: 'other', label: 'Other' },
]

const BRAND_TONES = [
  { value: 'FUN', label: 'Fun & Playful', description: 'Casual, energetic, and entertaining' },
  { value: 'PROFESSIONAL', label: 'Professional', description: 'Polished and business-focused' },
  { value: 'PREMIUM', label: 'Premium', description: 'Sophisticated and high-end' },
  { value: 'FRIENDLY', label: 'Friendly', description: 'Warm, approachable, and conversational' },
  { value: 'LUXURY', label: 'Luxury', description: 'Exclusive and aspirational' },
]

const COLOR_THEMES = [
  { name: 'Purple Dream', colors: { primary: '#9333EA', secondary: '#C084FC', accent: '#E9D5FF' } },
  { name: 'Ocean Blue', colors: { primary: '#0EA5E9', secondary: '#38BDF8', accent: '#BAE6FD' } },
  { name: 'Forest Green', colors: { primary: '#059669', secondary: '#34D399', accent: '#A7F3D0' } },
  { name: 'Sunset Orange', colors: { primary: '#EA580C', secondary: '#FB923C', accent: '#FED7AA' } },
  { name: 'Rose Pink', colors: { primary: '#E11D48', secondary: '#FB7185', accent: '#FECDD3' } },
  { name: 'Midnight Black', colors: { primary: '#1F2937', secondary: '#4B5563', accent: '#D1D5DB' } },
]

export default function OnboardingPage() {
  const router = useRouter()
  const { user } = useUser()
  const { toast } = useToast()

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    niche: '',
    businessName: '',
    location: '',
    services: '',
    brandTone: 'FRIENDLY',
    colorTheme: COLOR_THEMES[0].colors,
  })

  const handleNext = () => {
    if (step === 1 && (!formData.niche || !formData.businessName || !formData.location)) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      })
      return
    }
    if (step === 2 && !formData.services) {
      toast({
        title: "Missing Information",
        description: "Please add at least one service or product.",
        variant: "destructive"
      })
      return
    }
    setStep(step + 1)
  }

  const handleBack = () => {
    setStep(step - 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const servicesArray = formData.services.split(',').map(s => s.trim()).filter(Boolean)

      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          services: servicesArray,
        }),
      })

      if (!response.ok) throw new Error('Failed to save profile')

      toast({
        title: "Success!",
        description: "Your business profile has been created.",
      })

      router.push('/dashboard')
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create your profile. Please try again.",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="h-6 w-6 text-purple-600" />
            <CardTitle>Welcome to ContentCal</CardTitle>
          </div>
          <CardDescription>
            Let's set up your business profile to generate personalized content
          </CardDescription>
          <div className="flex items-center space-x-2 mt-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full ${
                  s <= step ? 'bg-purple-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </CardHeader>
        <CardContent>
          {/* Step 1: Business Basics */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="niche">Business Type *</Label>
                <Select value={formData.niche} onValueChange={(value) => setFormData({ ...formData, niche: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {NICHES.map((niche) => (
                      <SelectItem key={niche.value} value={niche.value}>
                        {niche.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="businessName">Business Name *</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                  placeholder="e.g., Glam Hair Studio"
                />
              </div>

              <div>
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., New York, NY"
                />
              </div>

              <Button onClick={handleNext} className="w-full">
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Step 2: Services */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="services">Services/Products *</Label>
                <Input
                  id="services"
                  value={formData.services}
                  onChange={(e) => setFormData({ ...formData, services: e.target.value })}
                  placeholder="e.g., Haircuts, Coloring, Styling (comma-separated)"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Enter your main services or products separated by commas
                </p>
              </div>

              <div className="flex space-x-2">
                <Button onClick={handleBack} variant="outline" className="flex-1">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleNext} className="flex-1">
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Brand Identity */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <Label>Brand Tone</Label>
                <div className="grid grid-cols-1 gap-3 mt-2">
                  {BRAND_TONES.map((tone) => (
                    <button
                      key={tone.value}
                      onClick={() => setFormData({ ...formData, brandTone: tone.value as any })}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.brandTone === tone.value
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium">{tone.label}</div>
                      <div className="text-sm text-gray-600">{tone.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>Color Theme</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {COLOR_THEMES.map((theme, index) => (
                    <button
                      key={index}
                      onClick={() => setFormData({ ...formData, colorTheme: theme.colors })}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.colorTheme === theme.colors
                          ? 'border-purple-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium mb-2">{theme.name}</div>
                      <div className="flex space-x-2">
                        <div
                          className="h-8 flex-1 rounded"
                          style={{ backgroundColor: theme.colors.primary }}
                        />
                        <div
                          className="h-8 flex-1 rounded"
                          style={{ backgroundColor: theme.colors.secondary }}
                        />
                        <div
                          className="h-8 flex-1 rounded"
                          style={{ backgroundColor: theme.colors.accent }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2">
                <Button onClick={handleBack} variant="outline" className="flex-1">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button onClick={handleSubmit} className="flex-1" disabled={loading}>
                  {loading ? 'Creating...' : 'Complete Setup'}
                  {!loading && <Sparkles className="ml-2 h-4 w-4" />}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
