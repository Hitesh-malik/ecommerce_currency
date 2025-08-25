import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ onSearch, onFilterToggle }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([
    'Wireless headphones',
    'Smart watch',
    'Gaming keyboard',
    'Skincare routine'
  ]);
  const searchRef = useRef(null);

  const trendingSearches = [
    { query: 'iPhone 15 Pro', trend: '+125%', videos: 89 },
    { query: 'Stanley Cup', trend: '+89%', videos: 156 },
    { query: 'Air Fryer recipes', trend: '+67%', videos: 234 },
    { query: 'Workout gear', trend: '+45%', videos: 123 },
    { query: 'Home decor', trend: '+34%', videos: 98 }
  ];

  const quickFilters = [
    { label: 'Most Videos', icon: 'Video', active: false },
    { label: 'Top Earners', icon: 'Coins', active: false },
    { label: 'Trending', icon: 'TrendingUp', active: true },
    { label: 'New Arrivals', icon: 'Sparkles', active: false }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (query) => {
    if (query?.trim()) {
      onSearch(query);
      setSearchQuery(query);
      setShowSuggestions(false);
      
      // Add to recent searches
      setRecentSearches(prev => {
        const filtered = prev?.filter(item => item !== query);
        return [query, ...filtered]?.slice(0, 5);
      });
    }
  };

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    setShowSuggestions(value?.length > 0);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch(searchQuery);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setShowSuggestions(false);
    onSearch('');
  };

  return (
    <div className="relative" ref={searchRef}>
      {/* Search Input */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
          <Icon name="Search" size={20} className="text-muted-foreground" />
        </div>
        <Input
          type="search"
          placeholder="Search products, creators, or videos..."
          value={searchQuery}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          onFocus={() => setShowSuggestions(true)}
          className="pl-10 pr-20 h-12 text-base"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="p-1 hover:bg-muted rounded-full transition-colors"
            >
              <Icon name="X" size={16} className="text-muted-foreground" />
            </button>
          )}
          <button
            onClick={onFilterToggle}
            className="p-2 hover:bg-muted rounded-lg transition-colors lg:hidden"
          >
            <Icon name="Filter" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      {/* Search Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* Quick Filters */}
          <div className="p-4 border-b border-border">
            <p className="text-sm font-medium text-foreground mb-3">Quick Filters</p>
            <div className="flex flex-wrap gap-2">
              {quickFilters?.map((filter) => (
                <button
                  key={filter?.label}
                  className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm transition-colors ${
                    filter?.active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <Icon name={filter?.icon} size={14} />
                  <span>{filter?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Searches */}
          {recentSearches?.length > 0 && (
            <div className="p-4 border-b border-border">
              <p className="text-sm font-medium text-foreground mb-3">Recent Searches</p>
              <div className="space-y-2">
                {recentSearches?.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="w-full flex items-center space-x-3 p-2 hover:bg-muted rounded-lg transition-colors text-left"
                  >
                    <Icon name="Clock" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{search}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches */}
          <div className="p-4">
            <p className="text-sm font-medium text-foreground mb-3">Trending Searches</p>
            <div className="space-y-2">
              {trendingSearches?.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleSearch(item?.query)}
                  className="w-full flex items-center justify-between p-2 hover:bg-muted rounded-lg transition-colors text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Icon name="TrendingUp" size={16} className="text-success" />
                    <div>
                      <p className="text-sm text-foreground">{item?.query}</p>
                      <p className="text-xs text-muted-foreground">{item?.videos} videos</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-success">{item?.trend}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;