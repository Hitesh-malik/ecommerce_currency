import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const TransactionHistory = () => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const transactions = [
    {
      id: 1,
      type: 'earning',
      title: 'Video Review Upload',
      description: 'Product review for "Wireless Headphones Pro"',
      amount: 150,
      timestamp: new Date('2025-01-24T14:30:00'),
      status: 'completed',
      icon: 'Video',
      category: 'Content Creation'
    },
    {
      id: 2,
      type: 'spending',
      title: '20% Discount Redeemed',
      description: 'Applied to order #ESH-2024-001',
      amount: -500,
      timestamp: new Date('2025-01-24T10:15:00'),
      status: 'completed',
      icon: 'Percent',
      category: 'Discount'
    },
    {
      id: 3,
      type: 'earning',
      title: 'Daily Check-in Streak',
      description: '7-day streak bonus achieved',
      amount: 25,
      timestamp: new Date('2025-01-24T09:00:00'),
      status: 'completed',
      icon: 'Calendar',
      category: 'Daily Task',
      streak: 7
    },
    {
      id: 4,
      type: 'earning',
      title: 'Referral Bonus',
      description: 'Friend Sarah completed first purchase',
      amount: 300,
      timestamp: new Date('2025-01-23T16:45:00'),
      status: 'completed',
      icon: 'Users',
      category: 'Referral'
    },
    {
      id: 5,
      type: 'spending',
      title: 'Premium Account Upgrade',
      description: '1-month premium subscription',
      amount: -800,
      timestamp: new Date('2025-01-23T12:20:00'),
      status: 'completed',
      icon: 'Crown',
      category: 'Premium'
    },
    {
      id: 6,
      type: 'earning',
      title: 'Community Engagement',
      description: 'Likes and comments on creator content',
      amount: 15,
      timestamp: new Date('2025-01-23T11:30:00'),
      status: 'completed',
      icon: 'Heart',
      category: 'Social'
    },
    {
      id: 7,
      type: 'spending',
      title: 'Cash Withdrawal',
      description: 'Bank transfer to account ending in 4567',
      amount: -1000,
      timestamp: new Date('2025-01-22T15:10:00'),
      status: 'processing',
      icon: 'DollarSign',
      category: 'Cash Out'
    },
    {
      id: 8,
      type: 'earning',
      title: 'Product Photography',
      description: 'High-quality images for "Smart Watch Series"',
      amount: 75,
      timestamp: new Date('2025-01-22T13:45:00'),
      status: 'completed',
      icon: 'Camera',
      category: 'Content Creation'
    },
    {
      id: 9,
      type: 'earning',
      title: 'Weekly Challenge Winner',
      description: 'Best product showcase video of the week',
      amount: 500,
      timestamp: new Date('2025-01-21T18:00:00'),
      status: 'completed',
      icon: 'Trophy',
      category: 'Challenge',
      rank: 1
    },
    {
      id: 10,
      type: 'spending',
      title: 'Exclusive Merchandise',
      description: 'Limited edition creator toolkit bundle',
      amount: -1200,
      timestamp: new Date('2025-01-20T14:25:00'),
      status: 'completed',
      icon: 'ShoppingBag',
      category: 'Product'
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Transactions' },
    { value: 'earning', label: 'Earnings Only' },
    { value: 'spending', label: 'Spending Only' },
    { value: 'completed', label: 'Completed' },
    { value: 'processing', label: 'Processing' }
  ];

  const sortOptions = [
    { value: 'date', label: 'Date (Newest First)' },
    { value: 'amount', label: 'Amount (Highest First)' },
    { value: 'type', label: 'Transaction Type' }
  ];

  const filteredTransactions = transactions?.filter(transaction => {
    if (filter === 'all') return true;
    if (filter === 'earning' || filter === 'spending') return transaction?.type === filter;
    if (filter === 'completed' || filter === 'processing') return transaction?.status === filter;
    return true;
  });

  const sortedTransactions = [...filteredTransactions]?.sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(b.timestamp) - new Date(a.timestamp);
      case 'amount':
        return Math.abs(b?.amount) - Math.abs(a?.amount);
      case 'type':
        return a?.type?.localeCompare(b?.type);
      default:
        return 0;
    }
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success bg-success/10';
      case 'processing': return 'text-warning bg-warning/10';
      case 'failed': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getTypeColor = (type) => {
    return type === 'earning' ? 'text-success' : 'text-error';
  };

  const formatDate = (date) => {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    return date?.toLocaleDateString();
  };

  const totalEarnings = transactions?.filter(t => t?.type === 'earning' && t?.status === 'completed')?.reduce((sum, t) => sum + t?.amount, 0);

  const totalSpending = transactions?.filter(t => t?.type === 'spending' && t?.status === 'completed')?.reduce((sum, t) => sum + Math.abs(t?.amount), 0);

  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Transaction History</h2>
          <p className="text-sm text-muted-foreground">Track all your XY Coin activities</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export
          </Button>
          <Button variant="outline" iconName="Filter" iconPosition="left">
            Advanced
          </Button>
        </div>
      </div>
      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-success/10 rounded-lg p-4 border border-success/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} color="var(--color-success)" />
            <span className="text-sm font-medium text-success">Total Earned</span>
          </div>
          <div className="text-2xl font-bold text-success">
            +{totalEarnings?.toLocaleString()}
          </div>
        </div>
        <div className="bg-error/10 rounded-lg p-4 border border-error/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingDown" size={16} color="var(--color-error)" />
            <span className="text-sm font-medium text-error">Total Spent</span>
          </div>
          <div className="text-2xl font-bold text-error">
            -{totalSpending?.toLocaleString()}
          </div>
        </div>
        <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Activity" size={16} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">Net Change</span>
          </div>
          <div className={`text-2xl font-bold ${totalEarnings - totalSpending >= 0 ? 'text-success' : 'text-error'}`}>
            {totalEarnings - totalSpending >= 0 ? '+' : ''}{(totalEarnings - totalSpending)?.toLocaleString()}
          </div>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Select
            label="Filter by"
            options={filterOptions}
            value={filter}
            onChange={setFilter}
          />
        </div>
        <div className="flex-1">
          <Select
            label="Sort by"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
        </div>
      </div>
      {/* Transaction List */}
      <div className="space-y-3">
        {sortedTransactions?.map((transaction) => (
          <div
            key={transaction?.id}
            className="flex items-center space-x-4 p-4 bg-background rounded-lg border border-border hover:border-primary/20 transition-all duration-200"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              transaction?.type === 'earning' ? 'bg-success/10' : 'bg-error/10'
            }`}>
              <Icon 
                name={transaction?.icon} 
                size={20} 
                color={transaction?.type === 'earning' ? 'var(--color-success)' : 'var(--color-error)'} 
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <h3 className="font-semibold text-foreground">{transaction?.title}</h3>
                {transaction?.streak && (
                  <span className="inline-flex items-center px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                    <Icon name="Flame" size={12} className="mr-1" />
                    {transaction?.streak} days
                  </span>
                )}
                {transaction?.rank && (
                  <span className="inline-flex items-center px-2 py-1 bg-warning/10 text-warning text-xs font-medium rounded-full">
                    <Icon name="Award" size={12} className="mr-1" />
                    #{transaction?.rank}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{transaction?.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-xs text-muted-foreground">{formatDate(transaction?.timestamp)}</span>
                <span className="text-xs text-muted-foreground">{transaction?.category}</span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction?.status)}`}>
                  {transaction?.status}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className={`text-lg font-bold ${getTypeColor(transaction?.type)}`}>
                {transaction?.type === 'earning' ? '+' : ''}{transaction?.amount?.toLocaleString()}
              </div>
              <div className="flex items-center space-x-1 mt-1">
                <Icon name="Coins" size={12} color="var(--color-accent)" />
                <span className="text-xs text-muted-foreground">XY Coins</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {sortedTransactions?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Receipt" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No transactions found</h3>
          <p className="text-muted-foreground">Try adjusting your filters</p>
        </div>
      )}
      {/* Load More */}
      {sortedTransactions?.length > 0 && (
        <div className="text-center mt-6">
          <Button variant="outline" iconName="ChevronDown" iconPosition="right">
            Load More Transactions
          </Button>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;