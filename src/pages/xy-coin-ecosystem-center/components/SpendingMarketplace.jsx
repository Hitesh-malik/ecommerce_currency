import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const SpendingMarketplace = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userBalance] = useState(2847);

  const rewardCategories = [
    { id: 'all', name: 'All Rewards', icon: 'Gift' },
    { id: 'discounts', name: 'Discounts', icon: 'Percent' },
    { id: 'products', name: 'Exclusive Products', icon: 'ShoppingBag' },
    { id: 'cash', name: 'Cash Out', icon: 'DollarSign' },
    { id: 'premium', name: 'Premium Features', icon: 'Crown' }
  ];

  const rewards = [
    {
      id: 1,
      title: "20% Off Next Purchase",
      description: "Get 20% discount on any product in our marketplace",
      category: "discounts",
      cost: 500,
      originalValue: "$25",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=300&h=200&fit=crop",
      icon: "Percent",
      color: "text-success",
      bgColor: "bg-success/10",
      popular: true,
      validUntil: "30 days",
      canAfford: true
    },
    {
      id: 2,
      title: "Exclusive Creator Toolkit",
      description: "Premium video editing tools and templates for creators",
      category: "products",
      cost: 1200,
      originalValue: "$60",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop",
      icon: "Video",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      limited: "50 left",
      canAfford: true
    },
    {
      id: 3,
      title: "Cash Withdrawal",
      description: "Convert your XY Coins to real money in your bank account",
      category: "cash",
      cost: 1000,
      originalValue: "$10",
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=300&h=200&fit=crop",
      icon: "DollarSign",
      color: "text-primary",
      bgColor: "bg-primary/10",
      processingTime: "2-3 business days",
      canAfford: true
    },
    {
      id: 4,
      title: "Premium Account (1 Month)",
      description: "Unlock advanced analytics, priority support, and exclusive features",
      category: "premium",
      cost: 800,
      originalValue: "$40",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=200&fit=crop",
      icon: "Crown",
      color: "text-accent",
      bgColor: "bg-accent/10",
      features: ["Advanced Analytics", "Priority Support", "Exclusive Content"],
      canAfford: true
    },
    {
      id: 5,
      title: "50% Off Electronics",
      description: "Massive discount on all electronics and gadgets",
      category: "discounts",
      cost: 1500,
      originalValue: "$75",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop",
      icon: "Smartphone",
      color: "text-warning",
      bgColor: "bg-warning/10",
      validUntil: "7 days",
      canAfford: true
    },
    {
      id: 6,
      title: "Limited Edition Merchandise",
      description: "Exclusive EconoSocial Hub branded merchandise collection",
      category: "products",
      cost: 2000,
      originalValue: "$100",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
      icon: "Shirt",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      limited: "25 left",
      canAfford: true
    },
    {
      id: 7,
      title: "VIP Creator Status",
      description: "Get verified badge and access to exclusive creator events",
      category: "premium",
      cost: 5000,
      originalValue: "$250",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=300&h=200&fit=crop",
      icon: "Award",
      color: "text-accent",
      bgColor: "bg-accent/10",
      exclusive: true,
      canAfford: false
    },
    {
      id: 8,
      title: "Instant Cash $50",
      description: "Quick cash withdrawal with instant processing",
      category: "cash",
      cost: 5500,
      originalValue: "$50",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop",
      icon: "Zap",
      color: "text-primary",
      bgColor: "bg-primary/10",
      processingTime: "Instant",
      canAfford: false
    }
  ];

  const filteredRewards = selectedCategory === 'all' 
    ? rewards 
    : rewards?.filter(reward => reward?.category === selectedCategory);

  const handleRedeem = (reward) => {
    if (reward?.canAfford) {
      // Handle redemption logic
      console.log(`Redeeming ${reward?.title} for ${reward?.cost} XY Coins`);
    }
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Spending Marketplace</h2>
          <p className="text-sm text-muted-foreground">Redeem your XY Coins for amazing rewards</p>
        </div>
        <div className="flex items-center space-x-2 px-3 py-2 bg-accent/10 rounded-lg">
          <Icon name="Coins" size={16} color="var(--color-accent)" />
          <span className="font-mono text-sm font-medium text-accent">
            {userBalance?.toLocaleString()} available
          </span>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {rewardCategories?.map((category) => (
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
      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRewards?.map((reward) => (
          <div
            key={reward?.id}
            className={`relative bg-background rounded-xl border transition-all duration-200 overflow-hidden group ${
              reward?.canAfford 
                ? 'border-border hover:border-primary/20 hover:shadow-sm' 
                : 'border-muted opacity-75'
            }`}
          >
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col space-y-1">
              {reward?.popular && (
                <span className="bg-success text-success-foreground text-xs font-medium px-2 py-1 rounded-full">
                  Popular
                </span>
              )}
              {reward?.limited && (
                <span className="bg-warning text-warning-foreground text-xs font-medium px-2 py-1 rounded-full">
                  {reward?.limited}
                </span>
              )}
              {reward?.exclusive && (
                <span className="bg-secondary text-secondary-foreground text-xs font-medium px-2 py-1 rounded-full">
                  Exclusive
                </span>
              )}
            </div>

            {/* Image */}
            <div className="relative h-40 overflow-hidden">
              <Image
                src={reward?.image}
                alt={reward?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            <div className="p-4">
              <div className="flex items-start space-x-3 mb-3">
                <div className={`w-8 h-8 ${reward?.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon name={reward?.icon} size={16} color={reward?.color?.replace('text-', 'var(--color-')} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {reward?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {reward?.description}
                  </p>
                </div>
              </div>

              {/* Cost and Value */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-accent">
                    {reward?.cost?.toLocaleString()}
                  </span>
                  <Icon name="Coins" size={16} color="var(--color-accent)" />
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Value</div>
                  <div className="font-semibold text-foreground">{reward?.originalValue}</div>
                </div>
              </div>

              {/* Additional Info */}
              {reward?.validUntil && (
                <div className="flex items-center space-x-2 mb-3 text-sm text-muted-foreground">
                  <Icon name="Clock" size={14} />
                  <span>Valid for {reward?.validUntil}</span>
                </div>
              )}

              {reward?.processingTime && (
                <div className="flex items-center space-x-2 mb-3 text-sm text-muted-foreground">
                  <Icon name="Zap" size={14} />
                  <span>Processing: {reward?.processingTime}</span>
                </div>
              )}

              {reward?.features && (
                <div className="mb-3">
                  <div className="text-xs font-medium text-muted-foreground mb-1">Includes:</div>
                  <div className="flex flex-wrap gap-1">
                    {reward?.features?.slice(0, 2)?.map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                      >
                        {feature}
                      </span>
                    ))}
                    {reward?.features?.length > 2 && (
                      <span className="text-xs text-muted-foreground">
                        +{reward?.features?.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              )}

              <Button
                variant={reward?.canAfford ? "default" : "outline"}
                fullWidth
                disabled={!reward?.canAfford}
                iconName={reward?.canAfford ? "ShoppingCart" : "Lock"}
                iconPosition="left"
                onClick={() => handleRedeem(reward)}
                className={!reward?.canAfford ? "opacity-50" : ""}
              >
                {reward?.canAfford ? "Redeem Now" : "Insufficient Coins"}
              </Button>
            </div>
          </div>
        ))}
      </div>
      {filteredRewards?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Gift" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No rewards found</h3>
          <p className="text-muted-foreground">Try selecting a different category</p>
        </div>
      )}
    </div>
  );
};

export default SpendingMarketplace;