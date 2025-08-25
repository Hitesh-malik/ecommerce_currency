import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CreatorSpotlight = ({ creators }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Creator Spotlight</h2>
        <Link to="/creators">
          <Button variant="ghost" size="sm">
            View All
            <Icon name="ArrowRight" size={16} className="ml-1" />
          </Button>
        </Link>
      </div>
      <div className="space-y-4">
        {creators?.map((creator, index) => (
          <div key={creator?.id} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
            {/* Rank Badge */}
            <div className="flex-shrink-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                index === 0 ? 'bg-accent text-accent-foreground' :
                index === 1 ? 'bg-muted-foreground text-white': 'bg-muted text-muted-foreground'
              }`}>
                {index + 1}
              </div>
            </div>

            {/* Creator Avatar */}
            <div className="relative flex-shrink-0">
              <Image 
                src={creator?.avatar} 
                alt={creator?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {creator?.isVerified && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                  <Icon name="Check" size={12} color="white" />
                </div>
              )}
              {creator?.isLive && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-error rounded-full animate-pulse"></div>
              )}
            </div>

            {/* Creator Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-foreground truncate">{creator?.name}</h3>
                {creator?.badge && (
                  <span className="achievement-badge">{creator?.badge}</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-1">{creator?.specialty}</p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="Users" size={12} />
                  <span>{creator?.followers}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Video" size={12} />
                  <span>{creator?.contentCount}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Coins" size={12} color="var(--color-accent)" />
                  <span className="text-accent font-medium">{creator?.totalEarned} XY</span>
                </span>
              </div>
            </div>

            {/* Growth Indicator */}
            <div className="flex-shrink-0 text-right">
              <div className={`flex items-center space-x-1 text-sm font-medium ${
                creator?.growth > 0 ? 'text-success' : 'text-error'
              }`}>
                <Icon name={creator?.growth > 0 ? "TrendingUp" : "TrendingDown"} size={14} />
                <span>{Math.abs(creator?.growth)}%</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">this week</p>
            </div>

            {/* Follow Button */}
            <div className="flex-shrink-0">
              <Button
                variant={creator?.isFollowing ? "outline" : "default"}
                size="sm"
                className="min-w-[80px]"
              >
                {creator?.isFollowing ? 'Following' : 'Follow'}
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Success Story Highlight */}
      <div className="mt-6 p-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg border border-accent/20">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
            <Icon name="Trophy" size={20} color="white" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-foreground mb-1">Success Story</h4>
            <p className="text-sm text-muted-foreground mb-2">
              "I started creating product reviews 6 months ago and have earned over 15,000 XY Coins while building a community of 50K+ followers!"
            </p>
            <div className="flex items-center space-x-2">
              <Image 
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face"
                alt="Sarah Chen"
                className="w-6 h-6 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-foreground">Sarah Chen</span>
              <span className="text-xs text-muted-foreground">• Top Creator</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorSpotlight;