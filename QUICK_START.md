# Quick Start Guide

Get ContentCal running locally in 10 minutes.

## Prerequisites

Make sure you have:
- Node.js 18+ installed
- PostgreSQL running locally (or use a cloud database)
- A code editor (VS Code recommended)

## Step-by-Step Setup

### 1. Clone & Install (2 min)

```bash
# Clone the repository
git clone <repository-url>
cd Automated-Social-Media-Content-Calendar-for-Local-Business

# Install dependencies
npm install
```

### 2. Set Up Database (2 min)

**Option A: Local PostgreSQL**
```bash
# Create database
createdb social_calendar_db

# Connection string will be:
# postgresql://localhost:5432/social_calendar_db
```

**Option B: Cloud Database (Recommended for Quick Start)**

Use [Neon](https://neon.tech) (Free tier, no credit card):
1. Sign up at neon.tech
2. Create a project
3. Copy the connection string

### 3. Get API Keys (4 min)

**Clerk (Authentication) - Required**
1. Go to [clerk.com](https://clerk.com)
2. Sign up and create a new application
3. Go to API Keys
4. Copy both keys

**Anthropic Claude - Required**
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up (requires phone verification)
3. Add credits ($5 minimum)
4. Create an API key

### 4. Configure Environment (1 min)

```bash
# Copy example env file
cp .env.example .env
```

Edit `.env` and add your keys:
```env
# Database
DATABASE_URL="postgresql://localhost:5432/social_calendar_db"

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_xxxxx"
CLERK_SECRET_KEY="sk_test_xxxxx"

# Claude
ANTHROPIC_API_KEY="sk-ant-xxxxx"

# URLs (keep these as is for local dev)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Set Up Prisma (1 min)

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push
```

### 6. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## First Steps After Launch

### 1. Create an Account
- Click "Sign Up"
- Enter email and password
- Verify email (check spam folder)

### 2. Complete Onboarding
- **Step 1**: Select business type (e.g., "Salon & Spa")
- **Step 2**: Enter business details
  - Business name: "Glam Hair Studio"
  - Location: "New York, NY"
- **Step 3**: Add services
  - "Haircuts, Coloring, Styling"
- **Step 4**: Choose brand tone
  - Select "Friendly"
- **Step 5**: Pick color theme
  - Choose any theme you like

### 3. Generate Your First Calendar
- Click "Generate Calendar" button
- Wait 10-15 seconds (AI is working!)
- See 30 days of posts appear in calendar

### 4. Edit a Post
- Click any post in the calendar
- Edit caption or hashtags
- Click "Save Changes"
- Click "Copy All" to copy to clipboard

## Troubleshooting

### Database Connection Error
```
Error: Can't reach database server
```
**Fix**:
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in `.env`
- Try: `npx prisma db push` again

### Clerk Authentication Not Working
```
Clerk: Missing publishable key
```
**Fix**:
- Verify keys are in `.env`
- Restart dev server: `npm run dev`
- Clear browser cache

### AI Generation Fails
```
Error: Failed to generate calendar
```
**Fix**:
- Check ANTHROPIC_API_KEY in `.env`
- Verify you have credits in Anthropic account
- Check console for detailed error

### Port 3000 Already in Use
```
Error: Port 3000 is already in use
```
**Fix**:
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

## What to Do Next

### Explore Features
- ✅ Try the analytics page
- ✅ Visit settings to see business profile
- ✅ Edit multiple posts
- ✅ Test the copy functionality

### Customize for Your Business
1. **Add More Niches**: Edit `lib/ai/content-generator.ts`
2. **Change Branding**: Update colors in `app/globals.css`
3. **Modify Prompts**: Improve AI output in `lib/ai/content-generator.ts`

### Deploy to Production
See [DEPLOYMENT.md](./DEPLOYMENT.md) for full deployment guide.

Quick deploy to Vercel:
```bash
npm i -g vercel
vercel
```

## Development Tips

### View Database
```bash
# Open Prisma Studio (GUI for database)
npx prisma studio
```

### Reset Database
```bash
# Clear all data and reset schema
npx prisma migrate reset
```

### Format Code
```bash
# Format all files
npm run format
```

### Build for Production
```bash
# Test production build locally
npm run build
npm start
```

## Getting Help

### Check Documentation
- [README.md](./README.md) - Full documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy guide

### Common Issues
1. **Slow AI generation**: Normal for first request (cold start)
2. **Database connection timeout**: Increase timeout in DATABASE_URL
3. **Clerk redirect loop**: Clear cookies and try again

### Resources
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Clerk Docs](https://clerk.com/docs)
- [Anthropic Docs](https://docs.anthropic.com)

---

**You're ready to build! 🚀**

Start customizing and making it your own. Good luck!
