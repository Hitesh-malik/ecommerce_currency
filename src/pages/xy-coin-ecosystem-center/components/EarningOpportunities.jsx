import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EarningOpportunities = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const opportunities = [
    {
      id: 1,
      title: "Upload Product Review Video",
      description: "Create authentic video reviews for products you\'ve purchased",
      category: "content",
      earnings: "50-200",
      timeInvestment: "15-30 min",
      difficulty: "Easy",
      icon: "Video",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      requirements: ["Product purchase", "2+ min video"],
      trending: true
    },
    {
      id: 2,
      title: "Daily Check-in Streak",
      description: "Visit the platform daily and maintain your streak",
      category: "daily",
      earnings: "5-25",
      timeInvestment: "1 min",
      difficulty: "Easy",
      icon: "Calendar",
      color: "text-success",
      bgColor: "bg-success/10",
      requirements: ["Daily login"],
      streak: 7
    },
    {
      id: 3,
      title: "Refer New Users",
      description: "Invite friends and earn when they make their first purchase",
      category: "referral",
      earnings: "100-500",
      timeInvestment: "5 min",
      difficulty: "Medium",
      icon: "Users",
      color: "text-primary",
      bgColor: "bg-primary/10",
      requirements: ["Valid referral", "Friend\'s purchase"],
      commission: "10%"
    },
    {
      id: 4,
      title: "Community Engagement",
      description: "Like, comment, and share content from other creators",
      category: "social",
      earnings: "2-10",
      timeInvestment: "10 min",
      difficulty: "Easy",
      icon: "Heart",
      color: "text-accent",
      bgColor: "bg-accent/10",
      requirements: ["Authentic engagement"],
      multiplier: "2x on weekends"
    },
    {
      id: 5,
      title: "Product Photography",
      description: "Submit high-quality photos of products for the marketplace",
      category: "content",
      earnings: "25-100",
      timeInvestment: "20 min",
      difficulty: "Medium",
      icon: "Camera",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      requirements: ["High resolution", "Good lighting"],
      bonus: "Featured photos get 3x coins"
    },
    {
      id: 6,
      title: "Weekly Challenge",
      description: "Complete themed challenges and compete with the community",
      category: "challenge",
      earnings: "100-1000",
      timeInvestment: "30-60 min",
      difficulty: "Hard",
      icon: "Trophy",
      color: "text-warning",
      bgColor: "bg-warning/10",
      requirements: ["Challenge completion", "Leaderboard ranking"],
      deadline: "3 days left"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Opportunities', icon: 'Grid3X3' },
    { id: 'content', name: 'Content Creation', icon: 'Video' },
    { id: 'daily', name: 'Daily Tasks', icon: 'Calendar' },
    { id: 'referral', name: 'Referrals', icon: 'Users' },
    { id: 'social', name: 'Social Engagement', icon: 'Heart' },
    { id: 'challenge', name: 'Challenges', icon: 'Trophy' }
  ];

  const filteredOpportunities = selectedCategory === 'all' 
    ? opportunities 
    : opportunities?.filter(opp => opp?.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-success bg-success/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'Hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Earning Opportunities</h2>
          <p className="text-sm text-muted-foreground">Discover ways to earn XY Coins</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-success font-medium">Live Updates</span>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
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
      {/* Opportunities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredOpportunities?.map((opportunity) => (
          <div
            key={opportunity?.id}
            className="relative bg-background rounded-xl p-4 border border-border hover:border-primary/20 hover:shadow-sm transition-all duration-200 group"
          >
            {opportunity?.trending && (
              <div className="absolute -top-2 -right-2 bg-error text-error-foreground text-xs font-medium px-2 py-1 rounded-full">
                Trending
              </div>
            )}

            <div className="flex items-start space-x-3 mb-3">
              <div className={`w-10 h-10 ${opportunity?.bgColor} rounded-lg flex items-center justify-center`}>
                <Icon name={opportunity?.icon} size={20} color={opportunity?.color?.replace('text-', 'var(--color-')} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {opportunity?.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {opportunity?.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center">
                <div className="text-lg font-bold text-accent">
                  {opportunity?.earnings}
                </div>
                <div className="text-xs text-muted-foreground">XY Coins</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-foreground">
                  {opportunity?.timeInvestment}
                </div>
                <div className="text-xs text-muted-foreground">Time</div>
              </div>
              <div className="text-center">
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(opportunity?.difficulty)}`}>
                  {opportunity?.difficulty}
                </div>
              </div>
            </div>

            {/* Special Indicators */}
            {opportunity?.streak && (
              <div className="flex items-center space-x-2 mb-3 p-2 bg-success/10 rounded-lg">
                <Icon name="Flame" size={14} color="var(--color-success)" />
                <span className="text-sm text-success font-medium">
                  {opportunity?.streak} day streak!
                </span>
              </div>
            )}

            {opportunity?.deadline && (
              <div className="flex items-center space-x-2 mb-3 p-2 bg-warning/10 rounded-lg">
                <Icon name="Clock" size={14} color="var(--color-warning)" />
                <span className="text-sm text-warning font-medium">
                  {opportunity?.deadline}
                </span>
              </div>
            )}

            <div className="space-y-2 mb-4">
              <div className="text-xs font-medium text-muted-foreground">Requirements:</div>
              <div className="flex flex-wrap gap-1">
                {opportunity?.requirements?.map((req, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                  >
                    {req}
                  </span>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              fullWidth
              iconName="ArrowRight"
              iconPosition="right"
              className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-200"
            >
              Start Earning
            </Button>
          </div>
        ))}
      </div>
      {filteredOpportunities?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No opportunities found</h3>
          <p className="text-muted-foreground">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default EarningOpportunities;