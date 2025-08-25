import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const AchievementBadges = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const achievements = [
    {
      id: 1,
      title: 'First Video Upload',
      description: 'Upload your first product review video',
      category: 'content',
      icon: 'Video',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      earned: true,
      earnedDate: new Date('2025-01-15'),
      reward: 100,
      rarity: 'common'
    },
    {
      id: 2,
      title: 'Week Warrior',
      description: 'Maintain a 7-day login streak',
      category: 'engagement',
      icon: 'Calendar',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20',
      earned: true,
      earnedDate: new Date('2025-01-20'),
      reward: 150,
      rarity: 'common'
    },
    {
      id: 3,
      title: 'Social Butterfly',
      description: 'Get 100 likes on your content',
      category: 'social',
      icon: 'Heart',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20',
      earned: true,
      earnedDate: new Date('2025-01-22'),
      reward: 200,
      rarity: 'uncommon'
    },
    {
      id: 4,
      title: 'Referral Master',
      description: 'Successfully refer 10 active users',
      category: 'referral',
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      earned: false,
      progress: 7,
      target: 10,
      reward: 500,
      rarity: 'rare'
    },
    {
      id: 5,
      title: 'Content Creator',
      description: 'Upload 25 high-quality videos',
      category: 'content',
      icon: 'VideoIcon',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      earned: false,
      progress: 12,
      target: 25,
      reward: 750,
      rarity: 'rare'
    },
    {
      id: 6,
      title: 'Shopping Guru',
      description: 'Make 50 purchases through the platform',
      category: 'shopping',
      icon: 'ShoppingBag',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      earned: false,
      progress: 23,
      target: 50,
      reward: 400,
      rarity: 'uncommon'
    },
    {
      id: 7,
      title: 'Community Champion',
      description: 'Help 100 community members with comments',
      category: 'social',
      icon: 'MessageCircle',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20',
      earned: false,
      progress: 45,
      target: 100,
      reward: 600,
      rarity: 'rare'
    },
    {
      id: 8,
      title: 'XY Coin Millionaire',
      description: 'Accumulate 1,000,000 XY Coins',
      category: 'earning',
      icon: 'Coins',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20',
      earned: false,
      progress: 2847,
      target: 1000000,
      reward: 10000,
      rarity: 'legendary'
    },
    {
      id: 9,
      title: 'Photography Pro',
      description: 'Submit 100 featured product photos',
      category: 'content',
      icon: 'Camera',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      earned: false,
      progress: 34,
      target: 100,
      reward: 800,
      rarity: 'rare'
    },
    {
      id: 10,
      title: 'Platform Pioneer',
      description: 'Be among the first 1000 users',
      category: 'special',
      icon: 'Award',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      earned: true,
      earnedDate: new Date('2025-01-10'),
      reward: 1000,
      rarity: 'legendary'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Badges', icon: 'Award' },
    { id: 'content', name: 'Content', icon: 'Video' },
    { id: 'social', name: 'Social', icon: 'Heart' },
    { id: 'referral', name: 'Referral', icon: 'Users' },
    { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag' },
    { id: 'earning', name: 'Earning', icon: 'Coins' },
    { id: 'engagement', name: 'Engagement', icon: 'Activity' },
    { id: 'special', name: 'Special', icon: 'Star' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === selectedCategory);

  const earnedCount = achievements?.filter(a => a?.earned)?.length;
  const totalRewards = achievements?.filter(a => a?.earned)?.reduce((sum, a) => sum + a?.reward, 0);

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'uncommon': return 'text-green-600 bg-green-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getRarityGlow = (rarity) => {
    switch (rarity) {
      case 'rare': return 'shadow-lg shadow-blue-500/25';
      case 'epic': return 'shadow-lg shadow-purple-500/25';
      case 'legendary': return 'shadow-lg shadow-yellow-500/25';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Achievement Stats */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Achievement Badges</h2>
            <p className="text-sm text-muted-foreground">Track your progress and unlock rewards</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{earnedCount}</div>
              <div className="text-xs text-muted-foreground">Earned</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{totalRewards?.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">XY Coins</div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Overall Progress</span>
            <span className="text-sm text-muted-foreground">
              {earnedCount}/{achievements?.length} ({Math.round((earnedCount / achievements?.length) * 100)}%)
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
              style={{ width: `${(earnedCount / achievements?.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
      {/* Category Filter */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCategory === category?.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              <Icon name={category?.icon} size={14} />
              <span className="hidden sm:inline">{category?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Achievement Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`relative bg-card rounded-xl p-6 border-2 transition-all duration-200 hover:scale-105 ${
              achievement?.earned 
                ? `${achievement?.borderColor} ${getRarityGlow(achievement?.rarity)}` 
                : 'border-border opacity-75'
            }`}
          >
            {/* Rarity Badge */}
            <div className={`absolute top-3 right-3 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement?.rarity)}`}>
              {achievement?.rarity}
            </div>

            {/* Achievement Icon */}
            <div className={`w-16 h-16 ${achievement?.bgColor} rounded-full flex items-center justify-center mb-4 mx-auto ${
              achievement?.earned ? getRarityGlow(achievement?.rarity) : ''
            }`}>
              <Icon 
                name={achievement?.icon} 
                size={32} 
                color={achievement?.earned ? achievement?.color?.replace('text-', 'var(--color-') : 'var(--color-muted-foreground)'} 
              />
            </div>

            {/* Achievement Info */}
            <div className="text-center mb-4">
              <h3 className={`font-semibold mb-2 ${achievement?.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                {achievement?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {achievement?.description}
              </p>
            </div>

            {/* Progress or Earned Status */}
            {achievement?.earned ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center space-x-2 p-2 bg-success/10 rounded-lg">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span className="text-sm font-medium text-success">Completed</span>
                </div>
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Earned on</div>
                  <div className="font-medium text-foreground">
                    {achievement?.earnedDate?.toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Coins" size={16} color="var(--color-accent)" />
                  <span className="font-bold text-accent">+{achievement?.reward} XY Coins</span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {achievement?.progress !== undefined && (
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">
                        {achievement?.progress}/{achievement?.target}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${achievement?.bgColor?.replace('/10', '')}`}
                        style={{ width: `${(achievement?.progress / achievement?.target) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">Reward</div>
                  <div className="flex items-center justify-center space-x-2">
                    <Icon name="Coins" size={16} color="var(--color-accent)" />
                    <span className="font-bold text-accent">+{achievement?.reward} XY Coins</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {filteredAchievements?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Award" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No achievements found</h3>
          <p className="text-muted-foreground">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default AchievementBadges;