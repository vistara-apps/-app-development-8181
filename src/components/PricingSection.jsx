import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';

export function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started with content creation',
      features: [
        '5 trending topics per day',
        'Basic format suggestions',
        '10 hashtag recommendations',
        'General posting times',
      ],
      limitations: [
        'Limited daily suggestions',
        'Basic analytics only',
      ],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$9.99',
      period: 'per month',
      description: 'Unlimited content optimization for serious creators',
      features: [
        'Unlimited trending topics',
        'Advanced format optimization',
        'Comprehensive hashtag strategy',
        'Audience-specific timing',
        'Content performance insights',
        'Platform-specific recommendations',
      ],
      cta: 'Start Pro Trial',
      popular: true,
    },
    {
      name: 'Creator',
      price: '$19.99',
      period: 'per month',
      description: 'Everything you need for teams and professional creators',
      features: [
        'Everything in Pro',
        'Team collaboration tools',
        'Brand voice consistency',
        'Competitor trend analysis',
        'Custom trend tracking',
        'Priority support',
        'Advanced analytics dashboard',
      ],
      cta: 'Start Creator Trial',
      popular: false,
    },
  ];
  
  return (
    <section id="pricing" className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-text-primary mb-4">
          Choose Your Spark
        </h2>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Start free and upgrade as you grow. All plans include our core features 
          to help you create trending content that resonates.
        </p>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <Card 
            key={plan.name}
            variant="default"
            className={`relative ${plan.popular ? 'border-accent shadow-lg scale-105' : ''}`}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <div className="bg-accent text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  Most Popular
                </div>
              </div>
            )}
            
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <div className="mt-4">
                <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                <span className="text-text-secondary">/{plan.period}</span>
              </div>
              <p className="text-text-secondary mt-2">{plan.description}</p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-text-primary">{feature}</span>
                  </li>
                ))}
                {plan.limitations?.map((limitation, limitIndex) => (
                  <li key={`limit-${limitIndex}`} className="flex items-start gap-3 opacity-60">
                    <div className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary text-sm">{limitation}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                className="w-full" 
                variant={plan.popular ? 'primary' : 'outline'}
              >
                {plan.cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}