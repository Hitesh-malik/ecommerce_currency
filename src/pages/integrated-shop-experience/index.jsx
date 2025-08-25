import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProductCard from './components/ProductCard';
import FilterSidebar from './components/FilterSidebar';
import VideoFeed from './components/VideoFeed';
import ShoppingCart from './components/ShoppingCart';
import SearchBar from './components/SearchBar';
import SortDropdown from './components/SortDropdown';

const IntegratedShopExperience = () => {
  const [filters, setFilters] = useState({
    category: [],
    price: [],
    community: [],
    creator: [],
    earning: []
  });
  const [sortBy, setSortBy] = useState('relevance');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isVideoFeedOpen, setIsVideoFeedOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [watchEarnedCoins, setWatchEarnedCoins] = useState(0);
  const [recentPurchases, setRecentPurchases] = useState([]);

  // Mock product data with video content
  const mockProducts = [
    {
      id: 1,
      name: "Wireless Noise-Canceling Headphones",
      description: "Premium audio experience with active noise cancellation and 30-hour battery life.",
      price: 299.99,
      originalPrice: 349.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      rating: 4.8,
      videoCount: 89,
      reviewCount: 234,
      purchaseCount: 1567,
      earnPotential: 15,
      featuredVideo: {
        id: 'v1',
        creator: "TechReviewer_Mike",
        thumbnail: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        earnings: "247",
        views: "12.5K",
        likes: 892,
        comments: 156,
        description: "Honest review after 30 days of daily use. Sound quality is incredible!",
        product: {
          name: "Wireless Noise-Canceling Headphones",
          price: 299.99,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
        }
      }
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      description: "Track your health and fitness goals with advanced sensors and GPS tracking.",
      price: 249.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      rating: 4.6,
      videoCount: 156,
      reviewCount: 445,
      purchaseCount: 2341,
      earnPotential: 12,
      featuredVideo: {
        id: 'v2',
        creator: "FitnessGuru_Sarah",
        thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        earnings: "189",
        views: "8.9K",
        likes: 567,
        comments: 89,
        description: "Perfect companion for my morning runs. Battery lasts for days!",
        product: {
          name: "Smart Fitness Watch",
          price: 249.99,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
        }
      }
    },
    {
      id: 3,
      name: "Organic Skincare Set",
      description: "Complete skincare routine with natural ingredients for glowing, healthy skin.",
      price: 89.99,
      originalPrice: 119.99,
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
      rating: 4.9,
      videoCount: 234,
      reviewCount: 678,
      purchaseCount: 3456,
      earnPotential: 8,
      featuredVideo: {
        id: 'v3',
        creator: "BeautyExpert_Lisa",
        thumbnail: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
        earnings: "156",
        views: "15.2K",
        likes: 1234,
        comments: 267,
        description: "My skin has never looked better! Here\'s my complete routine.",
        product: {
          name: "Organic Skincare Set",
          price: 89.99,
          image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop"
        }
      }
    },
    {
      id: 4,
      name: "Gaming Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard with tactile switches for gaming and productivity.",
      price: 159.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
      rating: 4.7,
      videoCount: 67,
      reviewCount: 189,
      purchaseCount: 892,
      earnPotential: 10,
      featuredVideo: {
        id: 'v4',
        creator: "GamerPro_Alex",
        thumbnail: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
        earnings: "134",
        views: "6.7K",
        likes: 445,
        comments: 78,
        description: "The tactile feedback is amazing! Perfect for both gaming and coding.",
        product: {
          name: "Gaming Mechanical Keyboard",
          price: 159.99,
          image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop"
        }
      }
    },
    {
      id: 5,
      name: "Portable Bluetooth Speaker",
      description: "Waterproof speaker with 360-degree sound and 24-hour battery life.",
      price: 79.99,
      originalPrice: 99.99,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
      rating: 4.5,
      videoCount: 123,
      reviewCount: 356,
      purchaseCount: 1789,
      earnPotential: 6,
      featuredVideo: {
        id: 'v5',
        creator: "MusicLover_Jake",
        thumbnail: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
        earnings: "98",
        views: "4.3K",
        likes: 289,
        comments: 45,
        description: "Perfect for beach parties! Sound quality is surprisingly good for the size.",
        product: {
          name: "Portable Bluetooth Speaker",
          price: 79.99,
          image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop"
        }
      }
    },
    {
      id: 6,
      name: "Smart Home Security Camera",
      description: "1080p HD security camera with night vision and motion detection alerts.",
      price: 129.99,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      rating: 4.4,
      videoCount: 45,
      reviewCount: 167,
      purchaseCount: 567,
      earnPotential: 9,
      featuredVideo: {
        id: 'v6',
        creator: "SmartHome_Dave",
        thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
        earnings: "87",
        views: "3.1K",
        likes: 178,
        comments: 34,
        description: "Easy setup and crystal clear video quality. Great for home security!",
        product: {
          name: "Smart Home Security Camera",
          price: 129.99,
          image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop"
        }
      }
    }
  ];

  const allVideos = mockProducts?.map(product => product?.featuredVideo);

  // Mock recent purchases for social proof
  const mockRecentPurchases = [
    { user: "Emma from New York", product: "Wireless Headphones", time: "2 minutes ago" },
    { user: "James from California", product: "Smart Watch", time: "5 minutes ago" },
    { user: "Sofia from Texas", product: "Skincare Set", time: "8 minutes ago" }
  ];

  useEffect(() => {
    setRecentPurchases(mockRecentPurchases);
    
    // Simulate real-time purchase notifications
    const interval = setInterval(() => {
      const randomPurchase = mockRecentPurchases?.[Math.floor(Math.random() * mockRecentPurchases?.length)];
      setRecentPurchases(prev => [
        { ...randomPurchase, time: "Just now" },
        ...prev?.slice(0, 2)
      ]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const handleFilterChange = (type, value, checked) => {
    setFilters(prev => ({
      ...prev,
      [type]: checked 
        ? [...prev?.[type], value]
        : prev?.[type]?.filter(item => item !== value)
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      category: [],
      price: [],
      community: [],
      creator: [],
      earning: []
    });
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev?.find(item => item?.id === product?.id);
      if (existingItem) {
        return prev?.map(item =>
          item?.id === product?.id
            ? { ...item, quantity: item?.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems(prev =>
      prev?.map(item =>
        item?.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(prev => prev?.filter(item => item?.id !== itemId));
  };

  const handleWatchVideo = (productId) => {
    const videoIndex = allVideos?.findIndex(video => 
      mockProducts?.find(p => p?.id === productId)?.featuredVideo?.id === video?.id
    );
    setCurrentVideoIndex(videoIndex);
    setIsVideoFeedOpen(true);
    
    // Simulate earning coins for watching
    setWatchEarnedCoins(prev => prev + 2);
  };

  const handleCheckout = (total, xyCoinsUsed, referralCode) => {
    // Simulate checkout process
    console.log('Checkout:', { total, xyCoinsUsed, referralCode });
    setIsCartOpen(false);
    // In a real app, this would redirect to payment processing
  };

  const cartItemCount = cartItems?.reduce((sum, item) => sum + item?.quantity, 0);

  return (
    <>
      <Helmet>
        <title>Shop - EconoSocial Hub | Social Commerce Experience</title>
        <meta name="description" content="Discover products through authentic user videos, earn XY Coins while shopping, and join a community-driven marketplace experience." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="pt-16">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 py-8">
              <div className="text-center mb-8">
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                  Shop with <span className="text-primary">Community</span> Insights
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Discover products through authentic user videos, earn XY Coins while you shop, and make informed decisions with community reviews.
                </p>
              </div>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <SearchBar 
                  onSearch={setSearchQuery}
                  onFilterToggle={() => setIsFilterOpen(true)}
                />
              </div>

              {/* Watch & Earn Banner */}
              <div className="mt-6 p-4 bg-accent/10 rounded-lg border border-accent/20 max-w-md mx-auto">
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Play" size={20} className="text-accent" />
                  <span className="font-medium text-accent">Watch & Earn</span>
                  <div className="flex items-center space-x-1">
                    <Icon name="Coins" size={16} className="text-accent" />
                    <span className="font-mono text-accent">+{watchEarnedCoins}</span>
                  </div>
                </div>
                <p className="text-sm text-center text-muted-foreground mt-1">
                  Earn XY Coins by watching product videos and leaving reviews
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex gap-8">
              {/* Filter Sidebar */}
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
              />

              {/* Main Content */}
              <div className="flex-1">
                {/* Toolbar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <p className="text-muted-foreground">
                      Showing {mockProducts?.length} products
                      {searchQuery && <span> for "{searchQuery}"</span>}
                    </p>
                    <button
                      onClick={() => setIsFilterOpen(true)}
                      className="lg:hidden flex items-center space-x-2 px-3 py-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
                    >
                      <Icon name="Filter" size={16} />
                      <span className="text-sm">Filters</span>
                    </button>
                  </div>

                  <div className="flex items-center space-x-4">
                    <SortDropdown
                      currentSort={sortBy}
                      onSortChange={setSortBy}
                    />
                    
                    {/* Cart Button */}
                    <button
                      onClick={() => setIsCartOpen(true)}
                      className="relative p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      <Icon name="ShoppingCart" size={20} />
                      {cartItemCount > 0 && (
                        <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-accent-foreground text-xs font-medium rounded-full flex items-center justify-center">
                          {cartItemCount}
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Real-time Purchase Notifications */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
                    <Icon name="Users" size={16} />
                    <span>Recent purchases from the community:</span>
                  </div>
                  <div className="space-y-1">
                    {recentPurchases?.slice(0, 3)?.map((purchase, index) => (
                      <div key={index} className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                        <span>{purchase?.user} bought {purchase?.product} • {purchase?.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockProducts?.map((product) => (
                    <ProductCard
                      key={product?.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      onWatchVideo={handleWatchVideo}
                    />
                  ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="RotateCcw"
                    iconPosition="left"
                  >
                    Load More Products
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Feed Modal */}
        <VideoFeed
          videos={allVideos}
          isOpen={isVideoFeedOpen}
          onClose={() => setIsVideoFeedOpen(false)}
          currentVideoIndex={currentVideoIndex}
          onVideoChange={setCurrentVideoIndex}
        />

        {/* Shopping Cart Modal */}
        <ShoppingCart
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
      </div>
    </>
  );
};

export default IntegratedShopExperience;