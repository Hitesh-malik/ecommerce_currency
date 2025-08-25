import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ContentCard = ({ content, onLike, onShare, onEarn }) => {
  const [isLiked, setIsLiked] = useState(content?.isLiked || false);
  const [likes, setLikes] = useState(content?.likes || 0);

  const handleLike = () => {
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    setLikes(prev => newLiked ? prev + 1 : prev - 1);
    onLike?.(content?.id, newLiked);
  };

  const handleEarn = () => {
    onEarn?.(content?.id, content?.earnAmount);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300">
      {/* Content Header */}
      <div className="relative">
        {content?.type === 'video' ? (
          <div className="relative aspect-video bg-muted">
            <Image 
              src={content?.thumbnail} 
              alt={content?.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                <Icon name="Play" size={24} className="text-primary ml-1" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs font-mono">
              {formatDuration(content?.duration)}
            </div>
            {content?.isNew && (
              <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                New
              </div>
            )}
          </div>
        ) : (
          <div className="relative aspect-[16/9] bg-muted">
            <Image 
              src={content?.featuredImage} 
              alt={content?.title}
              className="w-full h-full object-cover"
            />
            {content?.category && (
              <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
                {content?.category}
              </div>
            )}
          </div>
        )}
      </div>
      {/* Content Body */}
      <div className="p-4">
        {/* Creator Info */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="relative">
            <Image 
              src={content?.creator?.avatar} 
              alt={content?.creator?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            {content?.creator?.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center">
                <Icon name="Check" size={10} color="white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-foreground truncate">{content?.creator?.name}</p>
            <p className="text-xs text-muted-foreground">{content?.creator?.followers} followers</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">{content?.timeAgo}</p>
          </div>
        </div>

        {/* Content Title & Description */}
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 leading-tight">
          {content?.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {content?.description}
        </p>

        {/* Tags */}
        {content?.tags && content?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {content?.tags?.slice(0, 3)?.map((tag, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
              >
                #{tag}
              </span>
            ))}
            {content?.tags?.length > 3 && (
              <span className="text-xs text-muted-foreground">+{content?.tags?.length - 3} more</span>
            )}
          </div>
        )}

        {/* Earning Potential */}
        <div className="flex items-center justify-between p-2 bg-accent/10 rounded-lg mb-3">
          <div className="flex items-center space-x-2">
            <Icon name="Coins" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium text-accent">Earn up to</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-sm font-bold text-accent">
              {content?.earnAmount} XY
            </span>
            <Button
              variant="ghost"
              size="xs"
              onClick={handleEarn}
              className="text-accent hover:bg-accent/20"
            >
              Earn Now
            </Button>
          </div>
        </div>

        {/* Engagement Stats */}
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Icon name="Eye" size={14} />
              <span>{content?.views?.toLocaleString()}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="MessageCircle" size={14} />
              <span>{content?.comments}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Share2" size={14} />
              <span>{content?.shares}</span>
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="TrendingUp" size={14} />
            <span className="text-success font-medium">+{content?.engagement}%</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`${isLiked ? 'text-error' : 'text-muted-foreground'} hover:text-error`}
            >
              <Icon name={isLiked ? "Heart" : "Heart"} size={16} className={isLiked ? "fill-current" : ""} />
              <span className="ml-1">{likes}</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onShare?.(content?.id)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="Share2" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
            >
              <Icon name="Bookmark" size={16} />
            </Button>
          </div>
          <Link to={`/content/${content?.id}`}>
            <Button variant="outline" size="sm">
              View Full
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ContentCard;