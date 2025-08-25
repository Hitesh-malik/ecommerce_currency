import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingTopics = ({ topics, onTopicClick }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-foreground">Trending Topics</h2>
        <Icon name="TrendingUp" size={20} className="text-accent" />
      </div>
      <div className="space-y-3">
        {topics?.map((topic, index) => (
          <div 
            key={topic?.id}
            className="flex items-center justify-between p-3 bg-muted/30 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors"
            onClick={() => onTopicClick?.(topic)}
          >
            <div className="flex items-center space-x-3">
              {/* Trend Position */}
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                index < 3 ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {index + 1}
              </div>

              {/* Topic Info */}
              <div>
                <h3 className="font-medium text-foreground">#{topic?.hashtag}</h3>
                <p className="text-xs text-muted-foreground">{topic?.category}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="text-right">
              <div className="flex items-center space-x-1 text-sm font-medium text-foreground">
                <Icon name="MessageSquare" size={14} />
                <span>{topic?.posts?.toLocaleString()}</span>
              </div>
              <div className={`flex items-center space-x-1 text-xs ${
                topic?.growth > 0 ? 'text-success' : 'text-error'
              }`}>
                <Icon name={topic?.growth > 0 ? "ArrowUp" : "ArrowDown"} size={12} />
                <span>{Math.abs(topic?.growth)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Trending Challenges */}
      <div className="mt-6 pt-4 border-t border-border">
        <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
          <Icon name="Target" size={16} className="text-primary" />
          <span>Weekly Challenges</span>
        </h3>
        
        <div className="space-y-2">
          <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-primary">#ProductReviewChallenge</h4>
              <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                2 days left
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              Create a detailed product review and earn bonus XY Coins!
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="Users" size={12} />
                  <span>1,247 participants</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Coins" size={12} color="var(--color-accent)" />
                  <span className="text-accent">500 XY reward</span>
                </span>
              </div>
              <Button variant="outline" size="xs">
                Join Challenge
              </Button>
            </div>
          </div>

          <div className="p-3 bg-secondary/10 border border-secondary/20 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-medium text-secondary">#CreatorCollabWeek</h4>
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                5 days left
              </span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              Collaborate with other creators for exclusive rewards!
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="Users" size={12} />
                  <span>892 participants</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Coins" size={12} color="var(--color-accent)" />
                  <span className="text-accent">750 XY reward</span>
                </span>
              </div>
              <Button variant="outline" size="xs">
                Join Challenge
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingTopics;