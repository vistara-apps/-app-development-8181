import React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export function AppShell({ children, variant = 'default' }) {
  const isMinimal = variant === 'minimalNav';
  
  return (
    <div className="min-h-screen bg-bg">
      <header className={cn(
        'border-b border-gray-200 bg-surface/80 backdrop-blur-sm sticky top-0 z-40',
        isMinimal && 'border-none bg-transparent backdrop-blur-none'
      )}>
        <div className="container">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-accent" />
              <h1 className="text-2xl font-bold text-text-primary">TrendSpark</h1>
            </div>
            {!isMinimal && (
              <nav className="hidden md:flex items-center space-x-6">
                <a href="#features" className="text-text-secondary hover:text-text-primary transition-colors">
                  Features
                </a>
                <a href="#pricing" className="text-text-secondary hover:text-text-primary transition-colors">
                  Pricing
                </a>
              </nav>
            )}
          </div>
        </div>
      </header>
      
      <main className="container py-8">
        {children}
      </main>
      
      {!isMinimal && (
        <footer className="border-t border-gray-200 bg-surface mt-16">
          <div className="container py-8">
            <div className="text-center text-text-secondary">
              <p>&copy; 2024 TrendSpark. Ignite your social media with trending content.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}