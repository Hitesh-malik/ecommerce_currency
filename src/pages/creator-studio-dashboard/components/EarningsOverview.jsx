import React from 'react';
import Icon from '../../../components/AppIcon';

const EarningsOverview = ({ xyCoins, monthlyIncome, projectedEarnings, growthRate }) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Earnings Overview</h2>
        <div className="flex items-center space-x-2 text-success">
          <Icon name="TrendingUp" size={20} />
          <span className="text-sm font-medium">+{growthRate}% this month</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Current Balance */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Coins" size={24} color="var(--color-accent)" />
          </div>
          <div className="text-2xl font-bold text-accent mb-1">
            {xyCoins?.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">XY Coins Balance</div>
        </div>

        {/* Monthly Income */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon name="DollarSign" size={24} color="var(--color-success)" />
          </div>
          <div className="text-2xl font-bold text-success mb-1">
            ${monthlyIncome?.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">This Month</div>
        </div>

        {/* Projected Earnings */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Target" size={24} color="var(--color-primary)" />
          </div>
          <div className="text-2xl font-bold text-primary mb-1">
            ${projectedEarnings?.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground">Projected Next Month</div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-border">
        <button className="flex items-center space-x-2 px-4 py-2 bg-accent/10 hover:bg-accent/20 text-accent rounded-lg transition-colors">
          <Icon name="ArrowUpRight" size={16} />
          <span className="text-sm font-medium">Withdraw</span>
        </button>
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors">
          <Icon name="BarChart3" size={16} />
          <span className="text-sm font-medium">View Analytics</span>
        </button>
      </div>
    </div>
  );
};

export default EarningsOverview;