import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import CoinBalance from './components/CoinBalance';
import EarningOpportunities from './components/EarningOpportunities';
import SpendingMarketplace from './components/SpendingMarketplace';
import TransactionHistory from './components/TransactionHistory';
import ReferralCenter from './components/ReferralCenter';
import AchievementBadges from './components/AchievementBadges';
import EarningCalculator from './components/EarningCalculator';

const XYCoinEcosystemCenter = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userBalance] = useState(2847);
  const [nextMilestone] = useState(5000);
  const [progress] = useState(56.9);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'LayoutDashboard' },
    { id: 'earn', name: 'Earn Coins', icon: 'TrendingUp' },
    { id: 'spend', name: 'Spend Coins', icon: 'ShoppingCart' },
    { id: 'history', name: 'History', icon: 'Receipt' },
    { id: 'referrals', name: 'Referrals', icon: 'Users' },
    { id: 'achievements', name: 'Achievements', icon: 'Award' },
    { id: 'calculator', name: 'Calculator', icon: 'Calculator' }
  ];

  const quickStats = [
    {
      title: 'Today\'s Earnings',
      value: '+47',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'This Week',
      value: '+312',
      icon: 'Calendar',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Active Referrals',
      value: '18',
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      title: 'Achievements',
      value: '12/25',
      icon: 'Award',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <CoinBalance 
              balance={userBalance} 
              nextMilestone={nextMilestone} 
              progress={progress} 
            />
            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {quickStats?.map((stat, index) => (
                <div key={index} className="bg-card rounded-xl p-4 border border-border">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 ${stat?.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon name={stat?.icon} size={20} color={stat?.color?.replace('text-', 'var(--color-')} />
                    </div>
                    <div>
                      <div className={`text-lg font-bold ${stat?.color}`}>{stat?.value}</div>
                      <div className="text-xs text-muted-foreground">{stat?.title}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Recent Activity Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Recent Earnings</h3>
                  <Button variant="ghost" size="sm" iconName="ArrowRight">
                    View All
                  </Button>
                </div>
                <div className="space-y-3">
                  {[
                    { title: 'Video Review Upload', amount: '+150', time: '2 hours ago', icon: 'Video' },
                    { title: 'Daily Check-in Streak', amount: '+25', time: 'Today', icon: 'Calendar' },
                    { title: 'Referral Bonus', amount: '+300', time: 'Yesterday', icon: 'Users' }
                  ]?.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-background rounded-lg">
                      <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                        <Icon name={item?.icon} size={16} color="var(--color-success)" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{item?.title}</div>
                        <div className="text-xs text-muted-foreground">{item?.time}</div>
                      </div>
                      <div className="text-success font-bold">{item?.amount}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-xl p-6 border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">Top Opportunities</h3>
                  <Button variant="ghost" size="sm" iconName="ArrowRight">
                    Explore
                  </Button>
                </div>
                <div className="space-y-3">
                  {[
                    { title: 'Weekly Challenge', reward: '100-1000', difficulty: 'Hard', icon: 'Trophy' },
                    { title: 'Product Photography', reward: '25-100', difficulty: 'Medium', icon: 'Camera' },
                    { title: 'Community Engagement', reward: '2-10', difficulty: 'Easy', icon: 'Heart' }
                  ]?.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-background rounded-lg">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name={item?.icon} size={16} color="var(--color-primary)" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">{item?.title}</div>
                        <div className="text-xs text-muted-foreground">{item?.difficulty} • {item?.reward} coins</div>
                      </div>
                      <Button variant="outline" size="sm">
                        Start
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 'earn':
        return <EarningOpportunities />;
      case 'spend':
        return <SpendingMarketplace />;
      case 'history':
        return <TransactionHistory />;
      case 'referrals':
        return <ReferralCenter />;
      case 'achievements':
        return <AchievementBadges />;
      case 'calculator':
        return <EarningCalculator />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/80 rounded-xl flex items-center justify-center xy-coin-glow">
                <Icon name="Coins" size={24} color="white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">XY Coin Ecosystem Center</h1>
                <p className="text-muted-foreground">Manage your digital currency and maximize your earnings</p>
              </div>
            </div>

            {/* Live Stats Bar */}
            <div className="flex items-center space-x-6 p-4 bg-card rounded-xl border border-border">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm text-success font-medium">Live Market</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="TrendingUp" size={16} color="var(--color-success)" />
                <span className="text-sm text-foreground">1 XY Coin = $0.01 USD</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} color="var(--color-primary)" />
                <span className="text-sm text-foreground">2,847 active earners today</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Activity" size={16} color="var(--color-secondary)" />
                <span className="text-sm text-foreground">156,432 coins earned in last hour</span>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-xl">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeTab === tab?.id
                      ? 'bg-card text-foreground shadow-sm border border-border'
                      : 'text-muted-foreground hover:text-foreground hover:bg-card/50'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span className="hidden sm:inline">{tab?.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="animate-slide-up">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default XYCoinEcosystemCenter;