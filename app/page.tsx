import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Calendar,
  Sparkles,
  Image,
  Clock,
  BarChart3,
  MessageCircle,
  ArrowRight,
  Check
} from 'lucide-react'

export default function LandingPage() {
  const features = [
    {
      icon: Calendar,
      title: '30-Day Content Calendar',
      description: 'Get a complete month of social media posts generated instantly for your business niche.'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Captions',
      description: 'Smart captions, hashtags, and CTAs tailored to your brand tone and audience.'
    },
    {
      icon: Image,
      title: 'Image Templates',
      description: 'Beautiful, customizable image templates designed specifically for your industry.'
    },
    {
      icon: Clock,
      title: 'Auto Scheduling',
      description: 'Schedule and auto-post directly to Instagram and Facebook with optimal timing.'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Reminders',
      description: 'Get reminders with ready-to-post content sent directly to your WhatsApp.'
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track performance and discover what content works best for your business.'
    }
  ]

  const niches = [
    'Salons & Spas',
    'Gyms & Fitness',
    'Cafés & Restaurants',
    'Tutoring Centers',
    'Bakeries',
    'Retail Shops',
    'Beauty Services',
    'Local Services'
  ]

  const pricing = [
    {
      name: 'Basic',
      price: '$9',
      description: 'Perfect for getting started',
      features: [
        '30-day content calendar',
        'AI-generated captions & hashtags',
        'Image templates',
        'WhatsApp reminders',
        'Manual posting'
      ]
    },
    {
      name: 'Pro',
      price: '$29',
      description: 'Best for busy business owners',
      features: [
        'Everything in Basic',
        'Auto-posting to Instagram & Facebook',
        'Advanced analytics',
        'Priority support',
        'Unlimited regenerations'
      ],
      popular: true
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Calendar className="h-8 w-8 text-purple-600" />
            <span className="text-2xl font-bold text-gray-900">ContentCal</span>
          </div>
          <div className="space-x-4">
            <Link href="/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Never Run Out of
            <span className="text-purple-600"> Social Media Content</span> Again
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI-powered content calendar that generates 30 days of posts, captions, and hashtags for your local business in seconds.
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/sign-up">
              <Button size="lg" className="text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Everything You Need to Succeed</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <feature.icon className="h-12 w-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Niches Section */}
      <section className="bg-purple-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Built for Local Businesses</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {niches.map((niche, index) => (
              <div key={index} className="bg-white p-4 rounded-lg text-center shadow-sm">
                <p className="font-medium text-gray-900">{niche}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Simple, Transparent Pricing</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricing.map((plan, index) => (
            <div
              key={index}
              className={`bg-white p-8 rounded-lg shadow-lg border-2 ${
                plan.popular ? 'border-purple-600' : 'border-gray-100'
              }`}
            >
              {plan.popular && (
                <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              )}
              <h3 className="text-2xl font-bold mt-4">{plan.name}</h3>
              <div className="mt-4 mb-2">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="text-gray-600">/month</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              <Link href="/sign-up">
                <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                  Get Started
                </Button>
              </Link>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Social Media?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Join hundreds of local businesses saving 10+ hours per week on content creation.
          </p>
          <Link href="/sign-up">
            <Button size="lg" variant="secondary" className="text-lg">
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Calendar className="h-6 w-6 text-purple-400" />
            <span className="text-xl font-bold text-white">ContentCal</span>
          </div>
          <p>&copy; 2024 ContentCal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
