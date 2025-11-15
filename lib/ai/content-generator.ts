import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface BusinessProfile {
  niche: string;
  businessName: string;
  location: string;
  services: string[];
  brandTone: string;
  colorTheme: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export interface GeneratedPost {
  date: Date;
  postType: string;
  caption: string;
  hashtags: string[];
  imagePrompt: string;
}

const NICHE_TEMPLATES = {
  salon: {
    categories: ['Hair Care Tips', 'Before/After', 'Product Highlights', 'Styling Tutorials', 'Seasonal Trends', 'Client Testimonials', 'Behind the Scenes', 'Special Offers'],
    hashtags: ['#hairsalon', '#hairstylist', '#hairgoals', '#salonlife', '#hairtransformation', '#beautysalon', '#haircare', '#hairstyles']
  },
  gym: {
    categories: ['Workout Tips', 'Nutrition Advice', 'Member Spotlights', 'Fitness Challenges', 'Motivation Quotes', 'Exercise Form', 'Gym Updates', 'Success Stories'],
    hashtags: ['#fitness', '#gym', '#workout', '#fitnessmotivation', '#gymlife', '#fitnessgoals', '#healthylifestyle', '#fitfam']
  },
  cafe: {
    categories: ['Daily Specials', 'Coffee Facts', 'Food Photos', 'Behind the Bar', 'Customer Favorites', 'New Menu Items', 'Local Events', 'Seasonal Drinks'],
    hashtags: ['#coffeeshop', '#cafe', '#coffee', '#coffeelover', '#foodie', '#caffeineaddict', '#coffeelife', '#coffeetime']
  },
  tutor: {
    categories: ['Study Tips', 'Subject Insights', 'Success Stories', 'Exam Preparation', 'Learning Resources', 'Parent Tips', 'Educational Facts', 'Student Achievements'],
    hashtags: ['#tutoring', '#education', '#learning', '#studytips', '#tutor', '#students', '#homework', '#academicsupport']
  },
  bakery: {
    categories: ['Daily Bakes', 'Recipe Secrets', 'Customer Favorites', 'Behind the Oven', 'Seasonal Treats', 'Custom Orders', 'Baking Tips', 'New Creations'],
    hashtags: ['#bakery', '#baking', '#freshbaked', '#homemade', '#bakerylife', '#pastry', '#dessert', '#breadlover']
  },
  retail: {
    categories: ['New Arrivals', 'Product Highlights', 'Style Tips', 'Customer Reviews', 'Behind the Shop', 'Special Offers', 'Trending Items', 'Local Pride'],
    hashtags: ['#shoplocal', '#retail', '#shopping', '#boutique', '#newstock', '#supportlocal', '#retailtherapy', '#smallbusiness']
  },
  beauty: {
    categories: ['Beauty Tips', 'Product Reviews', 'Before/After', 'Seasonal Looks', 'Client Transformations', 'Service Highlights', 'Skincare Routines', 'Special Offers'],
    hashtags: ['#beauty', '#beautysalon', '#makeup', '#skincare', '#beautytips', '#glowup', '#beautyservices', '#selfcare']
  },
  'local-service': {
    categories: ['Service Tips', 'Project Showcases', 'Customer Testimonials', 'How-To Guides', 'Behind the Scenes', 'Seasonal Advice', 'Special Offers', 'Community Impact'],
    hashtags: ['#localservice', '#supportlocal', '#smallbusiness', '#community', '#localexperts', '#qualityservice', '#professionalservice', '#localbusiness']
  }
};

export async function generate30DayCalendar(profile: BusinessProfile): Promise<GeneratedPost[]> {
  const nicheData = NICHE_TEMPLATES[profile.niche as keyof typeof NICHE_TEMPLATES] || NICHE_TEMPLATES['local-service'];

  const prompt = `You are a professional social media content strategist creating a 30-day content calendar for a local business.

Business Details:
- Type: ${profile.niche}
- Name: ${profile.businessName}
- Location: ${profile.location}
- Services: ${profile.services.join(', ')}
- Brand Tone: ${profile.brandTone}

Create exactly 30 social media posts for the next 30 days. Mix different content types: promotional, educational, community-focused, testimonials, engagement posts, behind-the-scenes, and seasonal content.

For each post, provide:
1. Post type (from these categories: ${nicheData.categories.join(', ')})
2. Caption (50-150 words, matching the ${profile.brandTone} tone)
3. 10 relevant hashtags (mix of niche-specific and trending)
4. Image prompt (brief description for AI image generation)

Format your response as a JSON array with exactly 30 posts. Each post should have this structure:
{
  "day": 1,
  "postType": "category name",
  "caption": "engaging caption with call-to-action",
  "hashtags": ["hashtag1", "hashtag2", ...],
  "imagePrompt": "description for image generation"
}

Make the content diverse, engaging, and aligned with the business's services. Include seasonal events, local community focus, and varied posting strategies to maximize engagement.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 16000,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    // Extract JSON from the response
    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON from Claude response');
    }

    const posts = JSON.parse(jsonMatch[0]);

    // Convert to GeneratedPost format with dates
    const startDate = new Date();
    return posts.map((post: any, index: number) => {
      const postDate = new Date(startDate);
      postDate.setDate(postDate.getDate() + index);

      return {
        date: postDate,
        postType: post.postType,
        caption: post.caption,
        hashtags: post.hashtags,
        imagePrompt: post.imagePrompt
      };
    });
  } catch (error) {
    console.error('Error generating content calendar:', error);
    throw new Error('Failed to generate content calendar');
  }
}

export async function regenerateCaption(
  originalCaption: string,
  postType: string,
  brandTone: string,
  businessName: string
): Promise<string> {
  const prompt = `Rewrite this social media caption for ${businessName} with a ${brandTone} brand tone.

Original caption: ${originalCaption}
Post type: ${postType}

Create a fresh, engaging caption (50-150 words) that maintains the core message but uses different wording and style. Include a clear call-to-action.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    return content.text.trim();
  } catch (error) {
    console.error('Error regenerating caption:', error);
    throw new Error('Failed to regenerate caption');
  }
}

export async function generateHashtags(
  caption: string,
  niche: string,
  count: number = 30
): Promise<string[]> {
  const nicheData = NICHE_TEMPLATES[niche as keyof typeof NICHE_TEMPLATES] || NICHE_TEMPLATES['local-service'];

  const prompt = `Generate ${count} relevant, trending hashtags for this social media post in the ${niche} industry.

Caption: ${caption}

Base hashtags to consider: ${nicheData.hashtags.join(', ')}

Return only the hashtags as a JSON array, each starting with #. Mix popular hashtags with niche-specific ones for maximum reach.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [{
        role: 'user',
        content: prompt
      }]
    });

    const content = message.content[0];
    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Claude');
    }

    const jsonMatch = content.text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      // Fallback to niche hashtags
      return nicheData.hashtags.slice(0, count);
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Error generating hashtags:', error);
    const nicheData = NICHE_TEMPLATES[niche as keyof typeof NICHE_TEMPLATES] || NICHE_TEMPLATES['local-service'];
    return nicheData.hashtags.slice(0, count);
  }
}
