import React from 'react';
import Icon from '../../../components/AppIcon';

const CommunityStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Active Creators',
      value: stats?.activeCreators,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: stats?.creatorsChange,
      changeType: 'increase'
    },
    {
      label: 'Content Published',
      value: stats?.contentPublished,
      icon: 'FileText',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      change: stats?.contentChange,
      changeType: 'increase'
    },
    {
      label: 'XY Coins Earned',
      value: stats?.coinsEarned,
      icon: 'Coins',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      change: stats?.coinsChange,
      changeType: 'increase'
    },
    {
      label: 'Community Engagement',
      value: `${stats?.engagementRate}%`,
      icon: 'Heart',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: stats?.engagementChange,
      changeType: 'increase'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statItems?.map((item, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 ${item?.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            {item?.change && (
              <div className={`flex items-center space-x-1 text-xs font-medium ${
                item?.changeType === 'increase' ? 'text-success' : 'text-error'
              }`}>
                <Icon 
                  name={item?.changeType === 'increase' ? "ArrowUp" : "ArrowDown"} 
                  size={12} 
                />
                <span>{item?.change}%</span>
              </div>
            )}
          </div>
          
          <div>
            <p className="text-2xl font-bold text-foreground mb-1">
              {typeof item?.value === 'number' ? item?.value?.toLocaleString() : item?.value}
            </p>
            <p className="text-sm text-muted-foreground">{item?.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommunityStats;