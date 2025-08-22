import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const platforms = [
  { id: 'instagram', name: 'Instagram', icon: '📷' },
  { id: 'tiktok', name: 'TikTok', icon: '🎵' },
  { id: 'twitter', name: 'Twitter', icon: '🐦' },
  { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
  { id: 'youtube', name: 'YouTube', icon: '📺' },
];

export const contentFormats = {
  instagram: ['Story', 'Reel', 'Carousel', 'Static Post'],
  tiktok: ['Video', 'Slideshow', 'Live'],
  twitter: ['Tweet', 'Thread', 'Twitter Space'],
  linkedin: ['Article', 'Post', 'Document'],
  youtube: ['Short', 'Video', 'Live Stream'],
};

export const trendingTopics = [
  { topic: 'AI and Machine Learning', category: 'Technology', velocity: 'High', platforms: ['linkedin', 'twitter'] },
  { topic: 'Sustainable Living Tips', category: 'Lifestyle', velocity: 'Medium', platforms: ['instagram', 'tiktok'] },
  { topic: 'Remote Work Productivity', category: 'Business', velocity: 'High', platforms: ['linkedin', 'twitter'] },
  { topic: 'Mindfulness and Mental Health', category: 'Wellness', velocity: 'Medium', platforms: ['instagram', 'youtube'] },
  { topic: 'Crypto Market Updates', category: 'Finance', velocity: 'High', platforms: ['twitter', 'youtube'] },
  { topic: 'Plant-Based Recipes', category: 'Food', velocity: 'Medium', platforms: ['instagram', 'tiktok'] },
  { topic: 'Digital Marketing Trends', category: 'Marketing', velocity: 'High', platforms: ['linkedin', 'twitter'] },
  { topic: 'Home Organization Hacks', category: 'Lifestyle', velocity: 'Low', platforms: ['instagram', 'tiktok'] },
];

export const hashtagSuggestions = {
  'AI and Machine Learning': ['#AI', '#MachineLearning', '#TechTrends', '#Innovation', '#DataScience'],
  'Sustainable Living Tips': ['#SustainableLiving', '#EcoFriendly', '#GreenLife', '#ZeroWaste', '#ClimateAction'],
  'Remote Work Productivity': ['#RemoteWork', '#WorkFromHome', '#Productivity', '#DigitalNomad', '#WorkLifeBalance'],
  'Mindfulness and Mental Health': ['#Mindfulness', '#MentalHealth', '#Wellness', '#SelfCare', '#Meditation'],
  'Crypto Market Updates': ['#Crypto', '#Bitcoin', '#Blockchain', '#CryptoNews', '#DeFi'],
  'Plant-Based Recipes': ['#PlantBased', '#Vegan', '#VeganRecipes', '#HealthyEating', '#PlantPowered'],
  'Digital Marketing Trends': ['#DigitalMarketing', '#MarketingTrends', '#SocialMediaMarketing', '#ContentMarketing', '#SEO'],
  'Home Organization Hacks': ['#HomeOrganization', '#OrganizingTips', '#HomeHacks', '#Declutter', '#OrganizedLife'],
};

export const optimalTimes = {
  instagram: { weekday: '6:00 AM, 12:00 PM, 7:00 PM', weekend: '10:00 AM, 1:00 PM, 4:00 PM' },
  tiktok: { weekday: '6:00 AM, 10:00 AM, 7:00 PM', weekend: '9:00 AM, 12:00 PM, 5:00 PM' },
  twitter: { weekday: '8:00 AM, 12:00 PM, 5:00 PM', weekend: '10:00 AM, 2:00 PM' },
  linkedin: { weekday: '8:00 AM, 12:00 PM, 5:00 PM', weekend: 'Lower engagement' },
  youtube: { weekday: '2:00 PM, 8:00 PM', weekend: '9:00 AM, 6:00 PM' },
};

export function generateContentIdea(topic, platform) {
  const formats = contentFormats[platform] || ['Post'];
  const suggestedFormat = formats[Math.floor(Math.random() * formats.length)];
  const hashtags = hashtagSuggestions[topic] || ['#Content', '#Social', '#Trending'];
  const timing = optimalTimes[platform] || { weekday: 'Variable', weekend: 'Variable' };
  
  return {
    ideaId: Date.now() + Math.random(),
    topic,
    platform,
    suggestedFormat,
    hashtags: hashtags.slice(0, 5),
    suggestedPostTime: timing,
    createdAt: new Date().toISOString(),
  };
}