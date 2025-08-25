import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, isOpen, onClose }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    community: true,
    creator: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (type, value, checked) => {
    onFilterChange(type, value, checked);
  };

  const filterSections = [
    {
      id: 'category',
      title: 'Categories',
      icon: 'Grid3X3',
      options: [
        { value: 'electronics', label: 'Electronics', count: 234 },
        { value: 'fashion', label: 'Fashion & Style', count: 189 },
        { value: 'home', label: 'Home & Garden', count: 156 },
        { value: 'beauty', label: 'Beauty & Care', count: 143 },
        { value: 'sports', label: 'Sports & Fitness', count: 98 },
        { value: 'books', label: 'Books & Media', count: 76 }
      ]
    },
    {
      id: 'price',
      title: 'Price Range',
      icon: 'DollarSign',
      options: [
        { value: '0-25', label: 'Under $25', count: 145 },
        { value: '25-50', label: '$25 - $50', count: 198 },
        { value: '50-100', label: '$50 - $100', count: 167 },
        { value: '100-200', label: '$100 - $200', count: 89 },
        { value: '200+', label: 'Over $200', count: 45 }
      ]
    },
    {
      id: 'community',
      title: 'Community Features',
      icon: 'Users',
      options: [
        { value: 'most-reviewed', label: 'Most Reviewed by Community', count: 89 },
        { value: 'highest-earnings', label: 'Highest Creator Earnings', count: 67 },
        { value: 'trending-videos', label: 'Trending in Videos', count: 123 },
        { value: 'verified-creators', label: 'Verified Creator Content', count: 156 },
        { value: 'recent-uploads', label: 'Recent Video Uploads', count: 234 }
      ]
    },
    {
      id: 'creator',
      title: 'Creator Metrics',
      icon: 'Video',
      options: [
        { value: 'high-engagement', label: 'High Engagement Videos', count: 78 },
        { value: 'top-earners', label: 'Top Earning Creators', count: 45 },
        { value: 'rising-stars', label: 'Rising Creator Stars', count: 92 },
        { value: 'community-choice', label: 'Community Choice Awards', count: 34 }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-full lg:h-auto w-80 bg-card border-r border-border z-50 lg:z-auto
        transform transition-transform duration-300 lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border lg:border-none">
          <h2 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Filter" size={20} />
            <span>Filters</span>
          </h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear All
            </Button>
            <button
              onClick={onClose}
              className="lg:hidden p-1 hover:bg-muted rounded-lg transition-colors"
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        {/* Filter Sections */}
        <div className="p-4 space-y-6">
          {filterSections?.map((section) => (
            <div key={section?.id} className="space-y-3">
              <button
                onClick={() => toggleSection(section?.id)}
                className="w-full flex items-center justify-between text-left"
              >
                <div className="flex items-center space-x-2">
                  <Icon name={section?.icon} size={16} className="text-muted-foreground" />
                  <span className="font-medium text-foreground">{section?.title}</span>
                </div>
                <Icon 
                  name={expandedSections?.[section?.id] ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                  className="text-muted-foreground"
                />
              </button>

              {expandedSections?.[section?.id] && (
                <div className="space-y-2 pl-6">
                  {section?.options?.map((option) => (
                    <div key={option?.value} className="flex items-center justify-between">
                      <Checkbox
                        label={option?.label}
                        checked={filters?.[section?.id]?.includes(option?.value) || false}
                        onChange={(e) => handleFilterChange(section?.id, option?.value, e?.target?.checked)}
                        className="flex-1"
                      />
                      <span className="text-xs text-muted-foreground ml-2">
                        ({option?.count})
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* XY Coin Earning Filter */}
          <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Coins" size={16} className="text-accent" />
              <span className="font-medium text-accent">Earning Opportunities</span>
            </div>
            <div className="space-y-2">
              <Checkbox
                label="Watch & Earn Available"
                checked={filters?.earning?.includes('watch-earn') || false}
                onChange={(e) => handleFilterChange('earning', 'watch-earn', e?.target?.checked)}
              />
              <Checkbox
                label="High Referral Rewards"
                checked={filters?.earning?.includes('high-referral') || false}
                onChange={(e) => handleFilterChange('earning', 'high-referral', e?.target?.checked)}
              />
              <Checkbox
                label="Creator Bonus Eligible"
                checked={filters?.earning?.includes('creator-bonus') || false}
                onChange={(e) => handleFilterChange('earning', 'creator-bonus', e?.target?.checked)}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;