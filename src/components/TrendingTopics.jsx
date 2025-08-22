import React, { useState } from 'react';
import { RefreshCw, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/Select';
import { Tag } from './ui/Tag';
import { trendingTopics, platforms } from '../lib/utils';

export function TrendingTopics({ onTopicSelect }) {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [refreshKey, setRefreshKey] = useState(0);
  
  const filteredTopics = selectedPlatform === 'all' 
    ? trendingTopics 
    : trendingTopics.filter(topic => topic.platforms.includes(selectedPlatform));
  
  const handleSpark = () => {
    setRefreshKey(prev => prev + 1);
  };
  
  const getVelocityVariant = (velocity) => {
    switch (velocity) {
      case 'High': return 'trending';
      case 'Medium': return 'default';
      case 'Low': return 'niche';
      default: return 'default';
    }
  };
  
  const getSelectedPlatformName = () => {
    if (selectedPlatform === 'all') return 'All Platforms';
    const platform = platforms.find(p => p.id === selectedPlatform);
    return platform ? `${platform.icon} ${platform.name}` : 'Select platform';
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-accent" />
            Trending Topics
          </CardTitle>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleSpark}
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Spark
          </Button>
        </div>
        
        <div className="flex gap-4 pt-2">
          <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
            <SelectTrigger className="w-48">
              <SelectValue>{getSelectedPlatformName()}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              {platforms.map((platform) => (
                <SelectItem key={platform.id} value={platform.id}>
                  {platform.icon} {platform.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="grid gap-4" key={refreshKey}>
          {filteredTopics.map((topic, index) => (
            <div 
              key={`${topic.topic}-${index}-${refreshKey}`}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary/50 transition-colors cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => onTopicSelect(topic)}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-text-primary">{topic.topic}</h4>
                <Tag variant={getVelocityVariant(topic.velocity)}>
                  {topic.velocity}
                </Tag>
              </div>
              
              <p className="text-sm text-text-secondary mb-2">Category: {topic.category}</p>
              
              <div className="flex gap-2 flex-wrap">
                {topic.platforms.map((platformId) => {
                  const platform = platforms.find(p => p.id === platformId);
                  return platform ? (
                    <span key={platformId} className="text-xs bg-gray-100 px-2 py-1 rounded">
                      {platform.icon} {platform.name}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}