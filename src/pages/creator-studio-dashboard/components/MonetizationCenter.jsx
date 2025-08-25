import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MonetizationCenter = ({ monetizationData }) => {
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const earningOpportunities = [
    {
      id: 1,
      title: "Video Views",
      description: "Earn XY Coins for every view on your videos",
      rate: "2-5 XY per 1,000 views",
      icon: "Play",
      color: "var(--color-primary)",
      difficulty: "Easy",
      potential: "High"
    },
    {
      id: 2,
      title: "Product Referrals",
      description: "Commission on products sold through your content",
      rate: "5-15% commission",
      icon: "ShoppingBag",
      color: "var(--color-accent)",
      difficulty: "Medium",
      potential: "Very High"
    },
    {
      id: 3,
      title: "Community Engagement",
      description: "Bonus rewards for likes, comments, and shares",
      rate: "1 XY per engagement",
      icon: "Heart",
      color: "var(--color-secondary)",
      difficulty: "Easy",
      potential: "Medium"
    },
    {
      id: 4,
      title: "Bonus Challenges",
      description: "Complete weekly challenges for extra rewards",
      rate: "50-500 XY per challenge",
      icon: "Trophy",
      color: "var(--color-success)",
      difficulty: "Medium",
      potential: "High"
    },
    {
      id: 5,
      title: "Creator Partnerships",
      description: "Collaborate with brands for sponsored content",
      rate: "$100-1000 per post",
      icon: "Handshake",
      color: "var(--color-primary)",
      difficulty: "Hard",
      potential: "Very High"
    },
    {
      id: 6,
      title: "Live Streaming",
      description: "Real-time earnings from live audience engagement",
      rate: "10-50 XY per hour",
      icon: "Radio",
      color: "var(--color-error)",
      difficulty: "Medium",
      potential: "High"
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-success/10 text-success';
      case 'Medium':
        return 'bg-warning/10 text-warning';
      case 'Hard':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getPotentialColor = (potential) => {
    switch (potential) {
      case 'Very High':
        return 'bg-success/10 text-success';
      case 'High':
        return 'bg-primary/10 text-primary';
      case 'Medium':
        return 'bg-warning/10 text-warning';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Monetization Center</h2>
        <div className="flex items-center space-x-2 px-3 py-1 bg-accent/10 text-accent rounded-full">
          <Icon name="DollarSign" size={16} />
          <span className="text-sm font-medium">Earning Hub</span>
        </div>
      </div>
      {/* Current Earnings Summary */}
      <div className="bg-background rounded-lg p-4 mb-6 border border-border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">
              {monetizationData?.totalEarnings?.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">Total XY Coins</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success mb-1">
              ${monetizationData?.monthlyIncome?.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">This Month</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {monetizationData?.activeStreams}
            </div>
            <div className="text-sm text-muted-foreground">Active Streams</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary mb-1">
              {monetizationData?.conversionRate}%
            </div>
            <div className="text-sm text-muted-foreground">Conversion Rate</div>
          </div>
        </div>
      </div>
      {/* Earning Opportunities */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Earning Opportunities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {earningOpportunities?.map((opportunity) => (
            <div
              key={opportunity?.id}
              className="bg-background rounded-lg border border-border p-4 hover:shadow-md transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedOpportunity(opportunity)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Icon name={opportunity?.icon} size={20} color={opportunity?.color} />
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(opportunity?.difficulty)}`}>
                    {opportunity?.difficulty}
                  </span>
                </div>
              </div>
              
              <h4 className="font-medium text-foreground mb-2">{opportunity?.title}</h4>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {opportunity?.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-foreground">
                  {opportunity?.rate}
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPotentialColor(opportunity?.potential)}`}>
                  {opportunity?.potential}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Active Challenges */}
      <div className="bg-background rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Active Challenges</h3>
          <Button variant="outline" size="sm" iconName="RefreshCw">
            Refresh
          </Button>
        </div>

        <div className="space-y-3">
          {monetizationData?.activeChallenges?.map((challenge) => (
            <div key={challenge?.id} className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                  <Icon name="Target" size={16} color="var(--color-accent)" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{challenge?.title}</div>
                  <div className="text-sm text-muted-foreground">
                    {challenge?.progress}/{challenge?.target} completed
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-accent">+{challenge?.reward} XY</div>
                <div className="text-sm text-muted-foreground">
                  {challenge?.timeLeft} left
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Opportunity Detail Modal */}
      {selectedOpportunity && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl p-6 w-full max-w-lg mx-4 border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                  <Icon name={selectedOpportunity?.icon} size={24} color={selectedOpportunity?.color} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">{selectedOpportunity?.title}</h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setSelectedOpportunity(null)}
              />
            </div>
            
            <div className="space-y-4">
              <p className="text-muted-foreground">{selectedOpportunity?.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background rounded-lg p-3 border border-border">
                  <div className="text-sm text-muted-foreground mb-1">Earning Rate</div>
                  <div className="font-medium text-foreground">{selectedOpportunity?.rate}</div>
                </div>
                <div className="bg-background rounded-lg p-3 border border-border">
                  <div className="text-sm text-muted-foreground mb-1">Difficulty</div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(selectedOpportunity?.difficulty)}`}>
                    {selectedOpportunity?.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Lightbulb" size={16} color="var(--color-primary)" />
                  <span className="text-sm font-medium text-primary">Pro Tips</span>
                </div>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Create engaging content that resonates with your audience</li>
                  <li>• Post consistently to build a loyal following</li>
                  <li>• Use trending hashtags and topics</li>
                  <li>• Engage with your community regularly</li>
                </ul>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setSelectedOpportunity(null)}
                >
                  Close
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  iconName="ArrowRight"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MonetizationCenter;