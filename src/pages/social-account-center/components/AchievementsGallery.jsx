import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const AchievementsGallery = ({ achievements }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: 'Award' },
    { id: 'earning', label: 'Earning', icon: 'Coins' },
    { id: 'creator', label: 'Creator', icon: 'Video' },
    { id: 'community', label: 'Community', icon: 'Users' },
    { id: 'shopping', label: 'Shopping', icon: 'ShoppingBag' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === selectedCategory);

  const getAchievementIcon = (type) => {
    const iconMap = {
      earning: 'Coins',
      creator: 'Video',
      community: 'Users',
      shopping: 'ShoppingBag',
      milestone: 'Target',
      badge: 'Award'
    };
    return iconMap?.[type] || 'Award';
  };

  const getAchievementColor = (rarity) => {
    const colorMap = {
      common: 'var(--color-muted-foreground)',
      rare: 'var(--color-primary)',
      epic: 'var(--color-secondary)',
      legendary: 'var(--color-accent)'
    };
    return colorMap?.[rarity] || 'var(--color-muted-foreground)';
  };

  const handleShare = (achievement) => {
    console.log('Share achievement:', achievement);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold text-foreground">Achievements</h2>
        <div className="text-sm text-muted-foreground">
          {achievements?.filter(a => a?.unlocked)?.length} of {achievements?.length} unlocked
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={category?.icon} size={14} />
            <span>{category?.label}</span>
          </button>
        ))}
      </div>
      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`relative p-4 rounded-xl border transition-all duration-200 hover:shadow-md ${
              achievement?.unlocked
                ? 'bg-card border-border hover:border-primary/50' :'bg-muted/30 border-muted opacity-60'
            }`}
          >
            {/* Achievement Icon */}
            <div className="flex items-center justify-between mb-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                achievement?.unlocked ? 'bg-primary/10' : 'bg-muted'
              }`}>
                <Icon 
                  name={getAchievementIcon(achievement?.type)} 
                  size={24} 
                  color={achievement?.unlocked ? getAchievementColor(achievement?.rarity) : 'var(--color-muted-foreground)'} 
                />
              </div>
              
              {achievement?.unlocked && (
                <button
                  onClick={() => handleShare(achievement)}
                  className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                >
                  <Icon name="Share" size={16} />
                </button>
              )}
            </div>

            {/* Achievement Info */}
            <div className="mb-3">
              <h3 className={`font-semibold mb-1 ${
                achievement?.unlocked ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {achievement?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {achievement?.description}
              </p>
            </div>

            {/* Progress or Unlock Date */}
            {achievement?.unlocked ? (
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Unlocked {achievement?.unlockedDate}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  achievement?.rarity === 'legendary' ? 'bg-accent/20 text-accent' :
                  achievement?.rarity === 'epic' ? 'bg-secondary/20 text-secondary' :
                  achievement?.rarity === 'rare'? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                }`}>
                  {achievement?.rarity}
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Progress</span>
                  <span>{achievement?.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${achievement?.progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Locked Overlay */}
            {!achievement?.unlocked && (
              <div className="absolute top-2 right-2">
                <Icon name="Lock" size={16} color="var(--color-muted-foreground)" />
              </div>
            )}
          </div>
        ))}
      </div>
      {filteredAchievements?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Award" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-muted-foreground">No achievements in this category</p>
        </div>
      )}
    </div>
  );
};

export default AchievementsGallery;