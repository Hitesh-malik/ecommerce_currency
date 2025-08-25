import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ActivityTimeline = ({ activities }) => {
  const [filter, setFilter] = useState('all');

  const filterOptions = [
    { value: 'all', label: 'All Activity', icon: 'Activity' },
    { value: 'purchases', label: 'Purchases', icon: 'ShoppingBag' },
    { value: 'content', label: 'Content', icon: 'Video' },
    { value: 'earnings', label: 'Earnings', icon: 'Coins' },
    { value: 'social', label: 'Social', icon: 'Users' }
  ];

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities?.filter(activity => activity?.type === filter);

  const getActivityIcon = (type) => {
    const iconMap = {
      purchase: 'ShoppingBag',
      content: 'Video',
      earning: 'Coins',
      social: 'Users',
      achievement: 'Award'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      purchase: 'var(--color-primary)',
      content: 'var(--color-secondary)',
      earning: 'var(--color-accent)',
      social: 'var(--color-success)',
      achievement: 'var(--color-warning)'
    };
    return colorMap?.[type] || 'var(--color-muted-foreground)';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return `${Math.floor(diffInHours / 168)}w ago`;
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold text-foreground">Activity Timeline</h2>
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map((option) => (
            <button
              key={option?.value}
              onClick={() => setFilter(option?.value)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === option?.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={option?.icon} size={14} />
              <span className="hidden sm:inline">{option?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Timeline */}
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {filteredActivities?.map((activity, index) => (
          <div key={activity?.id} className="flex gap-4 p-4 hover:bg-muted/50 rounded-lg transition-colors">
            {/* Timeline Icon */}
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <Icon 
                  name={getActivityIcon(activity?.type)} 
                  size={16} 
                  color={getActivityColor(activity?.type)} 
                />
              </div>
              {index < filteredActivities?.length - 1 && (
                <div className="w-px h-8 bg-border ml-5 mt-2"></div>
              )}
            </div>

            {/* Activity Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground mb-1">
                    {activity?.title}
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    {activity?.description}
                  </p>
                  
                  {/* Activity Details */}
                  {activity?.details && (
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      {activity?.details?.amount && (
                        <span className="flex items-center gap-1">
                          <Icon name="DollarSign" size={12} />
                          {activity?.details?.amount}
                        </span>
                      )}
                      {activity?.details?.views && (
                        <span className="flex items-center gap-1">
                          <Icon name="Eye" size={12} />
                          {activity?.details?.views} views
                        </span>
                      )}
                      {activity?.details?.likes && (
                        <span className="flex items-center gap-1">
                          <Icon name="Heart" size={12} />
                          {activity?.details?.likes} likes
                        </span>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="text-xs text-muted-foreground whitespace-nowrap">
                  {formatTimeAgo(activity?.timestamp)}
                </div>
              </div>

              {/* Activity Image/Thumbnail */}
              {activity?.thumbnail && (
                <div className="mt-3">
                  <Image
                    src={activity?.thumbnail}
                    alt={activity?.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {filteredActivities?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Activity" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-muted-foreground">No activities found for this filter</p>
        </div>
      )}
    </div>
  );
};

export default ActivityTimeline;