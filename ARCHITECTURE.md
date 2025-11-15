# System Architecture

## Overview
ContentCal is a full-stack SaaS application built on Next.js 14 with the App Router, designed to scale from MVP to enterprise.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend Layer                       │
│  ┌────────────┬─────────────┬──────────────┬──────────────┐ │
│  │  Landing   │ Onboarding  │  Dashboard   │   Settings   │ │
│  │    Page    │   Wizard    │   Calendar   │   Analytics  │ │
│  └────────────┴─────────────┴──────────────┴──────────────┘ │
│                    Next.js 14 App Router                     │
└──────────────────────────┬──────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Layer (Next.js)                     │
│  ┌────────────┬─────────────┬──────────────┬──────────────┐ │
│  │ /onboard   │ /calendar   │   /posts     │  /profile    │ │
│  │            │ /generate   │   /[id]      │              │ │
│  └────────────┴─────────────┴──────────────┴──────────────┘ │
└──────────────────────────┬──────────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          ▼               ▼               ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Database   │  │   AI Layer   │  │  External    │
│  PostgreSQL  │  │   Claude AI  │  │   Services   │
│    Prisma    │  │   Content    │  │  Clerk Auth  │
│              │  │  Generator   │  │    Stripe    │
└──────────────┘  └──────────────┘  └──────────────┘
```

## Data Flow

### 1. User Onboarding Flow
```
User Registration (Clerk)
       ↓
Onboarding Wizard
       ↓
Business Profile Creation
       ↓
Database (User + BusinessProfile)
       ↓
Redirect to Dashboard
```

### 2. Content Generation Flow
```
User clicks "Generate Calendar"
       ↓
API: /api/calendar/generate
       ↓
Fetch Business Profile from DB
       ↓
AI Service: Claude API
  - Build prompt with business data
  - Request 30 posts
  - Parse JSON response
       ↓
Save 30 Posts to Database
       ↓
Return to Frontend
       ↓
Display in Calendar View
```

### 3. Post Editing Flow
```
User clicks Post in Calendar
       ↓
Open Post Editor Modal
       ↓
User edits caption/hashtags
       ↓
API: PATCH /api/posts/[postId]
       ↓
Update Database
       ↓
Refresh Calendar View
```

## Database Schema Design

### Relationships
```
User (1) ──────── (1) BusinessProfile
  │
  └──── (Many) Posts
         │
         └──── (Many) Schedules
         │
         └──── (1) Analytics
  │
  └──── (Many) Subscriptions
```

### Key Decisions
1. **Soft Deletes**: Posts marked as deleted, not removed (for audit)
2. **JSON Fields**: Services and color theme stored as JSON for flexibility
3. **Enums**: PostType, Status, Platform for type safety
4. **Indexes**: On frequently queried fields (userId, date, status)

## AI Integration Architecture

### Content Generation Strategy
```typescript
// Niche-specific templates
NICHE_TEMPLATES = {
  salon: { categories, hashtags },
  gym: { categories, hashtags },
  ...
}

// Prompt Engineering
1. Business context injection
2. Tone matching
3. Service-specific content
4. Seasonal awareness
5. JSON output formatting
```

### Prompt Structure
```
System Context
  ↓
Business Details (niche, name, services, tone)
  ↓
Task Definition (30 posts, varied types)
  ↓
Output Format (JSON schema)
  ↓
Quality Requirements (engagement, CTA)
```

## Security Architecture

### Authentication
- Clerk handles all auth flows
- Middleware protects dashboard routes
- API routes verify Clerk session
- No passwords stored in our DB

### Authorization
```typescript
// Every API route:
1. Get userId from Clerk
2. Fetch user from DB
3. Verify resource ownership
4. Proceed with operation
```

### Data Protection
- Environment variables for secrets
- HTTPS only in production
- CORS properly configured
- SQL injection prevented by Prisma
- XSS protection via React

## Performance Optimization

### Frontend
- Server-side rendering for landing page (SEO)
- Client components for interactive features
- React Query for API state management
- Lazy loading for heavy components
- Image optimization via Next.js

### Backend
- Database connection pooling (Prisma)
- API route caching (where appropriate)
- Optimistic updates on frontend
- Background jobs for heavy operations

### Database
- Indexes on common queries
- Pagination for large datasets
- Efficient relations with Prisma includes
- Connection pooling

## Scalability Considerations

### Horizontal Scaling
- Stateless API routes (scales with Vercel)
- Database connection pooling
- External services (Clerk, Claude) scale independently

### Vertical Scaling
- Database can scale up (PostgreSQL)
- Background job processing (future: Bull/Redis)
- CDN for static assets

### Future Enhancements
1. **Caching Layer**: Redis for frequently accessed data
2. **Message Queue**: For scheduled posts and webhooks
3. **CDN**: For generated images
4. **Database Sharding**: For multi-tenant scaling

## External Integrations

### Current
- **Clerk**: Authentication
- **Anthropic**: AI content generation
- **Stripe**: Payment processing (ready)

### Planned
- **Meta Graph API**: Instagram/Facebook posting
- **WhatsApp Cloud API**: Reminders
- **SendGrid**: Email notifications
- **AWS S3**: Image storage

## Deployment Architecture

### Recommended Setup
```
Vercel (Frontend + API)
    ↓
Vercel Postgres / Railway DB
    ↓
Clerk (Auth)
    ↓
Anthropic (AI)
    ↓
Stripe (Payments)
```

### Environment Strategy
- **Development**: Local DB, test API keys
- **Staging**: Separate DB, test payment mode
- **Production**: Production DB, live payment mode

## Monitoring & Observability

### Logging Strategy
```typescript
// API routes log:
- Request/response
- Errors with context
- AI API usage
- Database queries (Prisma logs)
```

### Metrics to Track
- API response times
- AI generation success rate
- Database query performance
- User conversion funnel
- Subscription churn

### Error Handling
- Try-catch in all API routes
- User-friendly error messages
- Detailed logging for debugging
- Retry logic for external APIs

## Testing Strategy

### Unit Tests
- Utility functions
- AI prompt generators
- Data transformations

### Integration Tests
- API routes
- Database operations
- AI service integration

### E2E Tests
- Onboarding flow
- Calendar generation
- Post editing
- Subscription flow

## Future Technical Improvements

1. **Background Jobs**: BullMQ + Redis for scheduling
2. **Real-time Updates**: WebSockets for live analytics
3. **Image Generation**: DALL-E or Midjourney integration
4. **Multi-tenancy**: Workspace/team features
5. **API Rate Limiting**: Protect against abuse
6. **Advanced Analytics**: Time-series data with TimescaleDB
7. **Content Versioning**: Track all post edits
8. **A/B Testing**: Test different content strategies

---

This architecture is designed to support the MVP while being flexible enough to scale to thousands of users without major rewrites.
