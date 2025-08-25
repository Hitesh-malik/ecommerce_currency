import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SortDropdown = ({ currentSort, onSortChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const sortOptions = [
    { 
      value: 'relevance', 
      label: 'Most Relevant', 
      icon: 'Target',
      description: 'Best match for your search'
    },
    { 
      value: 'most-videos', 
      label: 'Most Videos', 
      icon: 'Video',
      description: 'Products with most user videos'
    },
    { 
      value: 'highest-earnings', 
      label: 'Highest Creator Earnings', 
      icon: 'Coins',
      description: 'Top earning creator content'
    },
    { 
      value: 'trending', 
      label: 'Trending in Videos', 
      icon: 'TrendingUp',
      description: 'Popular in recent videos'
    },
    { 
      value: 'price-low', 
      label: 'Price: Low to High', 
      icon: 'ArrowUp',
      description: 'Lowest prices first'
    },
    { 
      value: 'price-high', 
      label: 'Price: High to Low', 
      icon: 'ArrowDown',
      description: 'Highest prices first'
    },
    { 
      value: 'rating', 
      label: 'Highest Rated', 
      icon: 'Star',
      description: 'Best community ratings'
    },
    { 
      value: 'newest', 
      label: 'Newest First', 
      icon: 'Clock',
      description: 'Recently added products'
    },
    { 
      value: 'most-purchased', 
      label: 'Most Purchased', 
      icon: 'ShoppingBag',
      description: 'Popular with buyers'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentOption = sortOptions?.find(option => option?.value === currentSort) || sortOptions?.[0];

  const handleSortSelect = (sortValue) => {
    onSortChange(sortValue);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors min-w-[200px] justify-between"
      >
        <div className="flex items-center space-x-2">
          <Icon name={currentOption?.icon} size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{currentOption?.label}</span>
        </div>
        <Icon 
          name={isOpen ? "ChevronUp" : "ChevronDown"} 
          size={16} 
          className="text-muted-foreground"
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="py-2">
            {sortOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => handleSortSelect(option?.value)}
                className={`w-full flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-colors text-left ${
                  currentSort === option?.value ? 'bg-muted' : ''
                }`}
              >
                <Icon 
                  name={option?.icon} 
                  size={16} 
                  className={currentSort === option?.value ? 'text-primary' : 'text-muted-foreground'}
                />
                <div className="flex-1">
                  <p className={`text-sm font-medium ${
                    currentSort === option?.value ? 'text-primary' : 'text-foreground'
                  }`}>
                    {option?.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{option?.description}</p>
                </div>
                {currentSort === option?.value && (
                  <Icon name="Check" size={16} className="text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SortDropdown;