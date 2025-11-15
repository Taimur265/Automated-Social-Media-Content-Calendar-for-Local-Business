# Deployment Guide

Complete guide to deploying ContentCal to production.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations tested
- [ ] API keys verified
- [ ] Payment integration tested (if enabled)
- [ ] Error monitoring setup
- [ ] Analytics tracking configured

## Deployment Options

### Option 1: Vercel (Recommended for MVP)

#### Why Vercel?
- Built for Next.js
- Zero-config deployments
- Automatic HTTPS
- Global CDN
- Easy environment variables
- Built-in database options

#### Steps

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

Follow the prompts:
- Link to existing project? No
- Project name: content-calendar-saas
- Directory: ./
- Override settings? No

4. **Set Environment Variables**

In Vercel Dashboard:
```
Project Settings → Environment Variables
```

Add all variables from `.env.example`:
- DATABASE_URL
- NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
- CLERK_SECRET_KEY
- ANTHROPIC_API_KEY
- STRIPE_SECRET_KEY (if using)
- etc.

5. **Set up Database**

**Option A: Vercel Postgres**
```bash
# In Vercel dashboard
Storage → Create Database → Postgres
```

**Option B: External (Railway, Supabase, Neon)**
```bash
# Get connection string from provider
# Add to Vercel environment variables
```

6. **Run Migrations**
```bash
# After database is connected
npx prisma migrate deploy
```

7. **Deploy to Production**
```bash
vercel --prod
```

#### Post-Deployment
- Test all features
- Verify API endpoints
- Check authentication flow
- Test payment integration

---

### Option 2: Railway

#### Why Railway?
- Includes PostgreSQL
- Simple pricing
- Good for full-stack apps
- Easy environment variables

#### Steps

1. **Install Railway CLI**
```bash
npm i -g @railway/cli
```

2. **Login**
```bash
railway login
```

3. **Initialize Project**
```bash
railway init
```

4. **Add PostgreSQL**
```bash
railway add
# Select PostgreSQL
```

5. **Set Environment Variables**
```bash
railway variables set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=xxx
railway variables set CLERK_SECRET_KEY=xxx
railway variables set ANTHROPIC_API_KEY=xxx
# etc.
```

6. **Deploy**
```bash
railway up
```

7. **Run Migrations**
```bash
railway run npx prisma migrate deploy
```

---

### Option 3: Docker + Any Cloud Provider

#### Dockerfile
Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

RUN npx prisma generate
RUN npm run build

FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### Docker Compose (Local Testing)
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/contentcal
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=contentcal
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## Database Setup

### PostgreSQL Providers

#### Vercel Postgres
```bash
# In Vercel dashboard
Storage → Create → Postgres
# Automatic connection string
```

#### Railway
```bash
railway add postgresql
# Connection string in variables
```

#### Supabase
```bash
# supabase.com
# Create project
# Get connection string from project settings
# Use "Transaction" pooler for Prisma
```

#### Neon (Serverless)
```bash
# neon.tech
# Create project
# Get connection string
# Add ?sslmode=require
```

### Running Migrations

```bash
# Development
npx prisma migrate dev

# Production
npx prisma migrate deploy

# Generate Prisma Client
npx prisma generate
```

---

## Environment Variables

### Production Requirements

```env
# REQUIRED
DATABASE_URL=postgresql://...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
ANTHROPIC_API_KEY=sk-ant-...

# OPTIONAL (for full features)
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
WHATSAPP_API_TOKEN=...
META_APP_ID=...
META_APP_SECRET=...

# APP CONFIG
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production
```

### Security Notes
- Never commit `.env` to git
- Use different keys for dev/staging/prod
- Rotate API keys regularly
- Use environment-specific webhooks

---

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS:
   - Type: CNAME
   - Name: www
   - Value: cname.vercel-dns.com

### Clerk (Authentication)
1. Update allowed domains in Clerk dashboard
2. Add production URL to environment variables
3. Update redirect URLs

### Stripe (Webhooks)
1. Create production webhook endpoint
2. Add: `https://yourdomain.com/api/webhooks/stripe`
3. Copy webhook secret to environment variables

---

## Monitoring & Logging

### Error Tracking
Consider adding:
- **Sentry**: Error monitoring
- **LogRocket**: Session replay
- **Datadog**: Full observability

### Example: Sentry Setup
```bash
npm install @sentry/nextjs
```

```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
})
```

### Vercel Analytics
Built-in:
- Automatic page views
- Core Web Vitals
- Real user monitoring

---

## Performance Optimization

### Before Launch
1. **Enable compression**
   - Next.js handles this automatically

2. **Image optimization**
   - Use Next.js Image component
   - Already configured in project

3. **Database indexes**
   - Already in Prisma schema
   - Verify with: `EXPLAIN ANALYZE` queries

4. **API route caching**
   ```typescript
   export const revalidate = 3600 // Cache for 1 hour
   ```

5. **Bundle size analysis**
   ```bash
   npm run build
   # Check .next/analyze
   ```

---

## Security Hardening

### Pre-Launch Security Checklist

- [ ] HTTPS only (automatic with Vercel)
- [ ] Environment variables secured
- [ ] API rate limiting (consider Upstash)
- [ ] CORS properly configured
- [ ] SQL injection protection (Prisma handles)
- [ ] XSS protection (React handles)
- [ ] CSRF tokens (Next.js handles)
- [ ] Secure headers configured

### Content Security Policy
Add to `next.config.js`:

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
]

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}
```

---

## Backup Strategy

### Database Backups

**Vercel Postgres**: Automatic daily backups

**Railway**: Point-in-time recovery

**Manual Backup**:
```bash
# Export
pg_dump $DATABASE_URL > backup.sql

# Import
psql $DATABASE_URL < backup.sql
```

### Code Backups
- Git repository (already set up)
- Regular commits
- Tagged releases

---

## Rollback Procedure

### Vercel
```bash
# List deployments
vercel ls

# Rollback to specific deployment
vercel rollback [deployment-url]
```

### Database
```bash
# Rollback migration
npx prisma migrate resolve --rolled-back [migration-name]
```

---

## Launch Checklist

### Pre-Launch
- [ ] All features tested in staging
- [ ] Load testing completed
- [ ] Error monitoring active
- [ ] Database backed up
- [ ] DNS configured
- [ ] SSL certificate active
- [ ] Analytics tracking live
- [ ] Support email configured

### Launch Day
- [ ] Deploy to production
- [ ] Verify all features work
- [ ] Test payment flow end-to-end
- [ ] Monitor error logs
- [ ] Monitor performance metrics
- [ ] Test on multiple devices/browsers

### Post-Launch
- [ ] Monitor uptime (24 hours)
- [ ] Check error rates
- [ ] Verify analytics data
- [ ] Respond to user feedback
- [ ] Plan first updates

---

## Scaling Considerations

### Database
- Start with smallest tier
- Monitor query performance
- Add indexes as needed
- Consider read replicas at scale

### API Routes
- Implement caching
- Use edge functions (Vercel)
- Add rate limiting
- Consider CDN for static assets

### AI API (Claude)
- Monitor usage and costs
- Implement request queuing
- Cache common responses
- Set usage limits per user

---

## Cost Estimates

### Hobby/MVP (0-100 users)
- Vercel: $0 (Hobby tier)
- Database: $5-10/mo (Neon/Railway)
- Clerk: $0 (up to 5k MAU)
- Claude API: ~$20-50/mo
- **Total: ~$25-60/mo**

### Growth (100-1000 users)
- Vercel: $20/mo (Pro)
- Database: $25/mo
- Clerk: $25/mo
- Claude API: ~$100-200/mo
- Stripe fees: ~3% of revenue
- **Total: ~$170-270/mo + transaction fees**

---

## Support & Maintenance

### Regular Tasks
- Weekly: Check error logs
- Weekly: Review analytics
- Monthly: Update dependencies
- Monthly: Database optimization
- Quarterly: Security audit

### Updates
```bash
# Update dependencies
npm update

# Check for security issues
npm audit

# Fix issues
npm audit fix
```

---

**Deployment complete! Your SaaS is live!** 🚀
