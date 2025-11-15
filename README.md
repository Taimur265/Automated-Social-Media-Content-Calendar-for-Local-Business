# ContentCal - Automated Social Media Content Calendar SaaS

![ContentCal](https://img.shields.io/badge/Status-MVP-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748)

A powerful SaaS platform that automatically generates 30-day social media content calendars for local businesses using AI. Built with Next.js 14, TypeScript, Prisma, and Claude AI.

## 🌟 Features

### Core Features
- **AI-Powered Content Generation**: Generate 30 days of social media posts instantly using Claude AI
- **Smart Onboarding**: Personalized setup wizard that captures business niche, tone, and branding
- **Interactive Calendar**: Beautiful calendar view to manage and preview all your posts
- **Post Editor**: Edit captions, hashtags, and schedule posts with ease
- **Multi-Platform Support**: Support for Instagram and Facebook (extensible)
- **Analytics Dashboard**: Track performance and get AI-powered insights
- **Subscription Management**: Built-in support for tiered pricing (Free, Basic, Pro)

### Advanced Features (Planned)
- Auto-posting to Instagram & Facebook via Meta Graph API
- WhatsApp reminders via WhatsApp Cloud API
- Image template generation
- Advanced analytics with engagement tracking
- Custom brand voice training
- Multi-location support for franchises

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14 (App Router), React, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: Clerk
- **AI**: Anthropic Claude API (Sonnet 3.5)
- **Payments**: Stripe (ready for integration)
- **UI Components**: Radix UI + Custom components

### Project Structure
```
.
├── app/                          # Next.js 14 App Router
│   ├── (dashboard)/             # Dashboard routes
│   │   ├── dashboard/           # Main dashboard
│   │   │   ├── analytics/       # Analytics page
│   │   │   └── settings/        # Settings page
│   │   ├── onboarding/          # Onboarding wizard
│   │   └── layout.tsx           # Dashboard layout
│   ├── api/                     # API routes
│   │   ├── calendar/            # Calendar generation
│   │   ├── onboarding/          # User onboarding
│   │   ├── posts/               # Post management
│   │   └── profile/             # User profile
│   ├── sign-in/                 # Authentication
│   ├── sign-up/
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   └── globals.css              # Global styles
├── components/
│   ├── calendar/                # Calendar components
│   │   ├── calendar-view.tsx    # Calendar grid
│   │   └── post-editor.tsx      # Post editing modal
│   ├── providers/               # Context providers
│   └── ui/                      # Reusable UI components
├── lib/
│   ├── ai/                      # AI service layer
│   │   └── content-generator.ts # Claude AI integration
│   ├── prisma.ts                # Prisma client
│   └── utils.ts                 # Utility functions
├── prisma/
│   └── schema.prisma            # Database schema
└── ...config files
```

## 📦 Database Schema

### Key Models
- **User**: Authentication and subscription data
- **BusinessProfile**: Business information (niche, tone, services)
- **Post**: Social media posts with AI-generated content
- **Schedule**: Scheduling and auto-posting metadata
- **Analytics**: Post performance metrics
- **Subscription**: Stripe subscription management
- **ContentTemplate**: Reusable content templates by niche

See `prisma/schema.prisma` for complete schema.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database
- Clerk account (for authentication)
- Anthropic API key (for Claude AI)
- Stripe account (optional, for payments)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Automated-Social-Media-Content-Calendar-for-Local-Business
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env` and fill in your credentials:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/social_calendar_db"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Anthropic Claude API
ANTHROPIC_API_KEY=sk-ant-xxxxx

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_test_xxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Set up the database**
```bash
npx prisma generate
npx prisma db push
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open your browser**
Navigate to `http://localhost:3000`

## 🔑 API Keys Setup

### Clerk (Authentication)
1. Go to [clerk.com](https://clerk.com) and create an account
2. Create a new application
3. Copy the publishable key and secret key
4. Add to `.env` file
5. Configure redirect URLs in Clerk dashboard

### Anthropic Claude
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Add to `.env` as `ANTHROPIC_API_KEY`
4. Note: Claude API requires credits/billing setup

### Stripe (Optional for MVP)
1. Go to [stripe.com](https://stripe.com)
2. Get your test API keys
3. Add to `.env` file
4. Set up webhook endpoint for subscription events

## 🎯 Usage Flow

### For Users
1. **Sign Up**: Create an account via Clerk authentication
2. **Onboarding**: Complete 3-step wizard:
   - Business basics (type, name, location)
   - Services/products
   - Brand identity (tone, colors)
3. **Generate Calendar**: Click "Generate Calendar" to create 30 days of content
4. **Edit Posts**: Click any post to edit caption, hashtags, or schedule
5. **Track Analytics**: View performance insights (Pro plan)
6. **Upgrade**: Subscribe to unlock auto-posting and advanced features

### For Developers
1. **Add new niche templates**: Edit `lib/ai/content-generator.ts`
2. **Customize prompts**: Modify AI prompts in content generator
3. **Add integrations**: Extend API routes for new platforms
4. **Customize UI**: Modify components in `components/` directory

## 🎨 Customization

### Adding New Business Niches
Edit `NICHE_TEMPLATES` in `lib/ai/content-generator.ts`:

```typescript
bakery: {
  categories: ['Daily Bakes', 'Recipe Secrets', ...],
  hashtags: ['#bakery', '#baking', ...]
}
```

### Modifying Brand Tones
Update `BRAND_TONES` in `app/(dashboard)/onboarding/page.tsx`

### Changing Color Themes
Update `COLOR_THEMES` in onboarding component

## 📊 Business Model

### Pricing Tiers
- **Free**: Basic access, limited to 10 posts
- **Basic ($9/mo)**: 30-day calendar, WhatsApp reminders, manual posting
- **Pro ($29/mo)**: Everything + auto-posting, analytics, unlimited regeneration

### Revenue Streams
1. Monthly subscriptions (SaaS model)
2. Add-on services (custom branding, extra niches)
3. White-label licensing
4. Enterprise multi-location plans

## 🚢 Deployment

### Recommended Platforms
- **Vercel** (Next.js optimized, easiest)
- **Railway** (includes PostgreSQL)
- **Render**
- **AWS/GCP/Azure** (for scale)

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Database Hosting
- **Vercel Postgres** (easiest for Vercel deploys)
- **Railway PostgreSQL**
- **Supabase**
- **Neon** (serverless Postgres)

## 🔧 Development

### Run Tests (when added)
```bash
npm test
```

### Build for Production
```bash
npm run build
npm start
```

### Database Migrations
```bash
# Create migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Reset database (dev only)
npx prisma migrate reset
```

## 🗺️ Roadmap

### Phase 1 (MVP) ✅
- [x] Authentication with Clerk
- [x] Onboarding wizard
- [x] AI content generation
- [x] Calendar view
- [x] Post editor
- [x] Analytics dashboard (UI)
- [x] Settings page

### Phase 2 (Next Steps)
- [ ] Stripe subscription integration
- [ ] WhatsApp reminder integration
- [ ] Meta Graph API integration (auto-posting)
- [ ] Real analytics tracking
- [ ] Image template generation
- [ ] Multi-language support

### Phase 3 (Future)
- [ ] Mobile app (React Native)
- [ ] Video content generation
- [ ] TikTok integration
- [ ] LinkedIn support
- [ ] Team collaboration features
- [ ] Content approval workflows

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is proprietary. All rights reserved.

## 🆘 Support

For issues or questions:
- Open an issue on GitHub
- Contact: your-email@example.com

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- AI powered by [Anthropic Claude](https://anthropic.com)
- UI components inspired by [shadcn/ui](https://ui.shadcn.com)
- Authentication by [Clerk](https://clerk.com)

---

**Built with ❤️ for local businesses everywhere**