import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { TrendingTopics } from './components/TrendingTopics';
import { ContentOptimizer } from './components/ContentOptimizer';
import { PricingSection } from './components/PricingSection';
import { Sparkles, TrendingUp, Target, Hash, Clock } from 'lucide-react';
import { Card, CardContent } from './components/ui/Card';

function App() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  
  const features = [
    {
      icon: TrendingUp,
      title: 'Trending Topic Ideation',
      description: 'Never run out of content ideas with AI-powered trend analysis across all major platforms.',
    },
    {
      icon: Target,
      title: 'Post Format Optimization',
      description: 'Get recommendations for the best content format to maximize engagement on each platform.',
    },
    {
      icon: Hash,
      title: 'Smart Hashtag Strategy',
      description: 'Discover the perfect mix of trending and niche hashtags to expand your reach.',
    },
    {
      icon: Clock,
      title: 'Optimal Posting Times',
      description: 'Know exactly when to post for maximum visibility and audience engagement.',
    },
  ];
  
  return (
    <AppShell>
      {/* Hero Section */}
      <section className="text-center py-16 max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <Sparkles className="h-16 w-16 text-accent" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
          Ignite Your Social Media
        </h1>
        <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
          Transform your content strategy with AI-powered insights. 
          Get trending topics, optimal formats, smart hashtags, and perfect timing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#optimizer" 
            className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-block"
          >
            Start Creating
          </a>
          <a 
            href="#features" 
            className="border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-lg font-medium transition-colors inline-block"
          >
            Learn More
          </a>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Everything You Need to Spark Success
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Our comprehensive suite of tools helps you create content that resonates, 
            engages, and grows your audience across all platforms.
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <feature.icon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      
      {/* Main App Section */}
      <section id="optimizer" className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Start Creating Viral Content
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Choose from trending topics or enter your own ideas. 
            Get instant optimization recommendations tailored to your platform and audience.
          </p>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-2">
          <TrendingTopics onTopicSelect={setSelectedTopic} />
          <ContentOptimizer selectedTopic={selectedTopic} />
        </div>
        
        {selectedTopic && (
          <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-lg">
            <p className="text-center text-accent font-medium">
              ✨ Selected: "{selectedTopic.topic}" - Now optimize it for your platform!
            </p>
          </div>
        )}
      </section>
      
      {/* Pricing Section */}
      <PricingSection />
      
      {/* CTA Section */}
      <section className="py-16 text-center bg-primary/5 rounded-2xl">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
            Ready to Spark Your Success?
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            Join thousands of creators who are already using TrendSpark 
            to boost their social media engagement and grow their audience.
          </p>
          <a 
            href="#optimizer" 
            className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-lg font-medium transition-colors inline-block"
          >
            Get Started Free
          </a>
        </div>
      </section>
    </AppShell>
  );
}

export default App;