import React, { useState } from 'react';
import { Zap, Clock, Hash, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/Select';
import { Tag } from './ui/Tag';
import { generateContentIdea, platforms } from '../lib/utils';

export function ContentOptimizer({ selectedTopic }) {
  const [customTopic, setCustomTopic] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');
  const [contentIdea, setContentIdea] = useState(null);
  
  const currentTopic = selectedTopic?.topic || customTopic;
  
  const handleOptimize = () => {
    if (!currentTopic || !selectedPlatform) return;
    
    const idea = generateContentIdea(currentTopic, selectedPlatform);
    setContentIdea(idea);
  };
  
  const formatRationale = (format, platform) => {
    const rationales = {
      'Story': 'Stories offer high engagement with temporary, intimate content that encourages immediate interaction.',
      'Reel': 'Reels leverage the algorithm for maximum reach and are perfect for entertaining, bite-sized content.',
      'Carousel': 'Carousels provide space for detailed information while maintaining visual appeal and swipe engagement.',
      'Static Post': 'Static posts work well for thought leadership and detailed captions with strong visuals.',
      'Video': 'Videos are the most engaging format, perfect for storytelling and demonstrating concepts.',
      'Tweet': 'Tweets are ideal for quick thoughts, news, and starting conversations.',
      'Thread': 'Threads allow for detailed explanations while maintaining Twitter\'s conversational nature.',
      'Article': 'Articles establish thought leadership and provide comprehensive value to professional networks.',
    };
    
    return rationales[format] || 'This format is optimized for your content type and platform.';
  };
  
  const getSelectedPlatformName = () => {
    if (!selectedPlatform) return 'Select platform';
    const platform = platforms.find(p => p.id === selectedPlatform);
    return platform ? `${platform.icon} ${platform.name}` : 'Select platform';
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-accent" />
          Content Optimizer
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium mb-2 block">Topic</label>
            <Input
              placeholder="Enter your content topic..."
              value={selectedTopic?.topic || customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              disabled={!!selectedTopic}
            />
            {selectedTopic && (
              <p className="text-xs text-text-secondary mt-1">
                Using selected trending topic
              </p>
            )}
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Platform</label>
            <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
              <SelectTrigger>
                <SelectValue>{getSelectedPlatformName()}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                {platforms.map((platform) => (
                  <SelectItem key={platform.id} value={platform.id}>
                    {platform.icon} {platform.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <Button 
          onClick={handleOptimize}
          disabled={!currentTopic || !selectedPlatform}
          className="w-full"
        >
          Optimize Content
        </Button>
        
        {contentIdea && (
          <div className="space-y-6 animate-fade-in">
            {/* Format Recommendation */}
            <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-4 w-4 text-accent" />
                <h4 className="font-medium">Recommended Format</h4>
              </div>
              <p className="text-lg font-semibold text-accent mb-2">
                {contentIdea.suggestedFormat}
              </p>
              <p className="text-sm text-text-secondary">
                {formatRationale(contentIdea.suggestedFormat, selectedPlatform)}
              </p>
            </div>
            
            {/* Hashtag Strategy */}
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Hash className="h-4 w-4 text-primary" />
                <h4 className="font-medium">Hashtag Strategy</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {contentIdea.hashtags.map((hashtag, index) => (
                  <Tag 
                    key={index} 
                    variant={index < 2 ? 'trending' : 'niche'}
                  >
                    {hashtag}
                  </Tag>
                ))}
              </div>
              <p className="text-xs text-text-secondary mt-2">
                Mix of high-reach and niche hashtags for optimal discovery
              </p>
            </div>
            
            {/* Optimal Timing */}
            <div className="p-4 bg-surface border border-gray-200 rounded-lg">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-text-secondary" />
                <h4 className="font-medium">Optimal Posting Times</h4>
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium mb-1">Weekdays</p>
                  <p className="text-sm text-text-secondary">
                    {contentIdea.suggestedPostTime.weekday}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium mb-1">Weekends</p>
                  <p className="text-sm text-text-secondary">
                    {contentIdea.suggestedPostTime.weekend}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}