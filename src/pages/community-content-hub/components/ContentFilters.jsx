import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ContentFilters = ({ onFilterChange, activeFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const contentTypes = [
    { id: 'all', label: 'All Content', icon: 'Grid3X3' },
    { id: 'video', label: 'Videos', icon: 'Video' },
    { id: 'blog', label: 'Blog Posts', icon: 'FileText' },
    { id: 'discussion', label: 'Discussions', icon: 'MessageSquare' },
    { id: 'tutorial', label: 'Tutorials', icon: 'BookOpen' }
  ];

  const categories = [
    'Fashion & Style', 'Tech & Gadgets', 'Home & Living', 'Beauty & Wellness',
    'Sports & Fitness', 'Food & Cooking', 'Travel & Adventure', 'Gaming',
    'Art & Crafts', 'Business & Finance'
  ];

  const sortOptions = [
    { id: 'trending', label: 'Trending', icon: 'TrendingUp' },
    { id: 'recent', label: 'Most Recent', icon: 'Clock' },
    { id: 'popular', label: 'Most Popular', icon: 'Heart' },
    { id: 'earning', label: 'Highest Earning', icon: 'Coins' },
    { id: 'engagement', label: 'Most Engaging', icon: 'MessageCircle' }
  ];

  const earningRanges = [
    { id: 'any', label: 'Any Amount' },
    { id: '1-10', label: '1-10 XY Coins' },
    { id: '11-50', label: '11-50 XY Coins' },
    { id: '51-100', label: '51-100 XY Coins' },
    { id: '100+', label: '100+ XY Coins' }
  ];

  const handleFilterChange = (filterType, value) => {
    onFilterChange?.({ ...activeFilters, [filterType]: value });
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    onFilterChange?.({ ...activeFilters, search: searchQuery });
  };

  const clearFilters = () => {
    setSearchQuery('');
    onFilterChange?.({
      contentType: 'all',
      category: '',
      sort: 'trending',
      earning: 'any',
      search: ''
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="relative">
          <Input
            type="search"
            placeholder="Search content, creators, or topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="pl-10 pr-4"
          />
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
        </div>
      </form>
      {/* Quick Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {contentTypes?.map((type) => (
          <Button
            key={type?.id}
            variant={activeFilters?.contentType === type?.id ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterChange('contentType', type?.id)}
            iconName={type?.icon}
            iconPosition="left"
            iconSize={14}
          >
            {type?.label}
          </Button>
        ))}
      </div>
      {/* Sort Options */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className="text-sm font-medium text-muted-foreground mr-2">Sort by:</span>
        {sortOptions?.map((option) => (
          <Button
            key={option?.id}
            variant={activeFilters?.sort === option?.id ? "secondary" : "ghost"}
            size="sm"
            onClick={() => handleFilterChange('sort', option?.id)}
            iconName={option?.icon}
            iconPosition="left"
            iconSize={14}
          >
            {option?.label}
          </Button>
        ))}
      </div>
      {/* Advanced Filters Toggle */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          Advanced Filters
        </Button>
        
        {(activeFilters?.category || activeFilters?.earning !== 'any' || activeFilters?.search) && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            Clear All
          </Button>
        )}
      </div>
      {/* Advanced Filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border space-y-4">
          {/* Categories */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Categories</h4>
            <div className="flex flex-wrap gap-2">
              {categories?.map((category) => (
                <Button
                  key={category}
                  variant={activeFilters?.category === category ? "secondary" : "outline"}
                  size="xs"
                  onClick={() => handleFilterChange('category', 
                    activeFilters?.category === category ? '' : category
                  )}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Earning Potential */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Earning Potential</h4>
            <div className="flex flex-wrap gap-2">
              {earningRanges?.map((range) => (
                <Button
                  key={range?.id}
                  variant={activeFilters?.earning === range?.id ? "secondary" : "outline"}
                  size="xs"
                  onClick={() => handleFilterChange('earning', range?.id)}
                  iconName="Coins"
                  iconPosition="left"
                  iconSize={12}
                >
                  {range?.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Creator Filters */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Creator Type</h4>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={activeFilters?.verified ? "secondary" : "outline"}
                size="xs"
                onClick={() => handleFilterChange('verified', !activeFilters?.verified)}
                iconName="CheckCircle"
                iconPosition="left"
                iconSize={12}
              >
                Verified Only
              </Button>
              <Button
                variant={activeFilters?.topCreators ? "secondary" : "outline"}
                size="xs"
                onClick={() => handleFilterChange('topCreators', !activeFilters?.topCreators)}
                iconName="Crown"
                iconPosition="left"
                iconSize={12}
              >
                Top Creators
              </Button>
              <Button
                variant={activeFilters?.newCreators ? "secondary" : "outline"}
                size="xs"
                onClick={() => handleFilterChange('newCreators', !activeFilters?.newCreators)}
                iconName="Sparkles"
                iconPosition="left"
                iconSize={12}
              >
                New Creators
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      {Object.values(activeFilters)?.some(value => value && value !== 'all' && value !== 'trending' && value !== 'any') && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Filter" size={14} />
            <span>
              {Object.entries(activeFilters)?.filter(([key, value]) => 
                value && value !== 'all' && value !== 'trending' && value !== 'any'
              )?.length} filters active
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentFilters;