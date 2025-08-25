import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ContentCard from './components/ContentCard';
import CreatorSpotlight from './components/CreatorSpotlight';
import ContentFilters from './components/ContentFilters';
import TrendingTopics from './components/TrendingTopics';
import CommunityStats from './components/CommunityStats';
import FeaturedContent from './components/FeaturedContent';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CommunityContentHub = () => {
  const [activeFilters, setActiveFilters] = useState({
    contentType: 'all',
    category: '',
    sort: 'trending',
    earning: 'any',
    search: '',
    verified: false,
    topCreators: false,
    newCreators: false
  });

  const [xyCoins, setXyCoins] = useState(2847);
  const [showEarningNotification, setShowEarningNotification] = useState(false);

  // Mock data for community stats
  const communityStats = {
    activeCreators: 15420,
    creatorsChange: 12,
    contentPublished: 89650,
    contentChange: 8,
    coinsEarned: 2847392,
    coinsChange: 15,
    engagementRate: 87,
    engagementChange: 5
  };

  // Mock data for featured content
  const featuredContent = [
    {
      id: 'featured-1',
      title: 'Ultimate Tech Setup Guide 2025',
      description: 'Discover the latest tech gadgets and create your perfect workspace setup. Learn from top creators and earn XY Coins while exploring cutting-edge technology.',
      category: 'Tech & Gadgets',
      backgroundImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=225&fit=crop',
      creator: {
        name: 'Alex Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        followers: '125K'
      },
      views: '2.4M',
      likes: '89K',
      earnPotential: 150
    },
    {
      id: 'featured-2',
      title: 'Fashion Trends That Pay',
      description: 'Explore the latest fashion trends while earning rewards for your engagement.',
      category: 'Fashion & Style',
      backgroundImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=225&fit=crop',
      creator: {
        name: 'Emma Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        followers: '98K'
      },
      views: '1.8M',
      likes: '67K',
      earnPotential: 120
    },
    {
      id: 'featured-3',
      title: 'Home Decor on a Budget',
      description: 'Transform your space without breaking the bank with these creative ideas.',
      category: 'Home & Living',
      backgroundImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=225&fit=crop',
      creator: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        followers: '156K'
      },
      views: '3.1M',
      likes: '112K',
      earnPotential: 180
    }
  ];

  // Mock data for trending topics
  const trendingTopics = [
    {
      id: 'topic-1',
      hashtag: 'TechReview2025',
      category: 'Technology',
      posts: 15420,
      growth: 25
    },
    {
      id: 'topic-2',
      hashtag: 'SustainableFashion',
      category: 'Fashion',
      posts: 12890,
      growth: 18
    },
    {
      id: 'topic-3',
      hashtag: 'HomeWorkspace',
      category: 'Lifestyle',
      posts: 9876,
      growth: 32
    },
    {
      id: 'topic-4',
      hashtag: 'FitnessMotivation',
      category: 'Health',
      posts: 8765,
      growth: 15
    },
    {
      id: 'topic-5',
      hashtag: 'CookingHacks',
      category: 'Food',
      posts: 7654,
      growth: 22
    }
  ];

  // Mock data for creators
  const topCreators = [
    {
      id: 'creator-1',
      name: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      specialty: 'Tech Reviews & Tutorials',
      followers: '125K',
      contentCount: 342,
      totalEarned: '45,890',
      growth: 15,
      isVerified: true,
      isFollowing: false,
      badge: 'Top Creator',
      isLive: false
    },
    {
      id: 'creator-2',
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      specialty: 'Fashion & Lifestyle',
      followers: '98K',
      contentCount: 289,
      totalEarned: '38,750',
      growth: 22,
      isVerified: true,
      isFollowing: true,
      badge: 'Rising Star',
      isLive: true
    },
    {
      id: 'creator-3',
      name: 'Marcus Thompson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      specialty: 'Gaming & Entertainment',
      followers: '156K',
      contentCount: 456,
      totalEarned: '52,340',
      growth: 8,
      isVerified: true,
      isFollowing: false,
      badge: 'Gaming Pro',
      isLive: false
    },
    {
      id: 'creator-4',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      specialty: 'Home & DIY Projects',
      followers: '87K',
      contentCount: 198,
      totalEarned: '29,680',
      growth: 35,
      isVerified: false,
      isFollowing: false,
      badge: 'DIY Expert',
      isLive: false
    },
    {
      id: 'creator-5',
      name: 'David Park',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      specialty: 'Fitness & Wellness',
      followers: '134K',
      contentCount: 367,
      totalEarned: '41,250',
      growth: 12,
      isVerified: true,
      isFollowing: true,
      badge: 'Fitness Guru',
      isLive: false
    }
  ];

  // Mock data for content
  const contentData = [
    {
      id: 'content-1',
      type: 'video',
      title: 'iPhone 16 Pro Max Complete Review - Is It Worth the Upgrade?',
      description: `After using the iPhone 16 Pro Max for 2 weeks, here's my honest review covering camera improvements, battery life, and new features.\n\nKey highlights:\n• Camera system upgrades\n• Performance benchmarks\n• Real-world usage scenarios`,
      thumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=225&fit=crop',
      duration: 847,
      creator: {
        name: 'Alex Chen',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',followers: '125K',
        isVerified: true
      },
      views: 245000,
      likes: 12400,
      comments: 892,
      shares: 456,
      engagement: 15,
      earnAmount: 85,
      timeAgo: '2 hours ago',
      tags: ['tech', 'iphone', 'review', 'apple'],
      category: 'Tech & Gadgets',
      isNew: true,
      isLiked: false
    },
    {
      id: 'content-2',type: 'blog',title: 'Sustainable Fashion: Building a Capsule Wardrobe That Lasts',description: `Learn how to create a timeless wardrobe with sustainable fashion choices. This comprehensive guide covers ethical brands, quality materials, and styling tips.\n\nWhat you'll discover:\n• Top sustainable fashion brands\n• Quality vs. quantity approach\n• Mix and match strategies`,
      featuredImage: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=225&fit=crop',
      creator: {
        name: 'Emma Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        followers: '98K',
        isVerified: true
      },
      views: 89000,
      likes: 3400,
      comments: 234,
      shares: 189,
      engagement: 22,
      earnAmount: 65,
      timeAgo: '5 hours ago',
      tags: ['fashion', 'sustainable', 'wardrobe', 'style'],
      category: 'Fashion & Style',
      isNew: false,
      isLiked: true
    },
    {
      id: 'content-3',
      type: 'video',
      title: 'Gaming Setup Tour 2025 - $5000 Budget Build',
      description: `Complete gaming setup tour featuring the latest hardware and peripherals. Perfect for content creators and competitive gamers.\n\nSetup includes:\n• RTX 4090 gaming rig\n• Dual monitor configuration\n• Professional streaming equipment`,
      thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
      duration: 1245,
      creator: {
        name: 'Marcus Thompson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        followers: '156K',
        isVerified: true
      },
      views: 456000,
      likes: 28900,
      comments: 1567,
      shares: 892,
      engagement: 18,
      earnAmount: 120,
      timeAgo: '1 day ago',
      tags: ['gaming', 'setup', 'tech', 'streaming'],
      category: 'Gaming',
      isNew: false,
      isLiked: false
    },
    {
      id: 'content-4',
      type: 'blog',
      title: 'DIY Home Office Makeover Under $500',
      description: `Transform your workspace on a budget with these creative DIY solutions. Step-by-step guide with before and after photos.\n\nProject highlights:\n• Budget-friendly furniture hacks\n• Organization solutions\n• Lighting improvements`,
      featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=225&fit=crop',
      creator: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        followers: '87K',
        isVerified: false
      },
      views: 123000,
      likes: 5600,
      comments: 445,
      shares: 234,
      engagement: 28,
      earnAmount: 75,
      timeAgo: '3 days ago',
      tags: ['diy', 'home', 'office', 'budget'],
      category: 'Home & Living',
      isNew: false,
      isLiked: true
    },
    {
      id: 'content-5',
      type: 'video',
      title: '30-Day Fitness Challenge Results - Complete Transformation',
      description: `My complete 30-day fitness journey with daily workouts, meal prep, and progress tracking. Real results and honest insights.\n\nChallenge included:\n• Daily workout routines\n• Nutrition planning\n• Progress measurements`,
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=225&fit=crop',
      duration: 956,
      creator: {
        name: 'David Park',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
        followers: '134K',
        isVerified: true
      },
      views: 334000,
      likes: 19800,
      comments: 1234,
      shares: 567,
      engagement: 25,
      earnAmount: 95,
      timeAgo: '1 week ago',
      tags: ['fitness', 'challenge', 'transformation', 'health'],
      category: 'Sports & Fitness',
      isNew: false,
      isLiked: false
    },
    {
      id: 'content-6',
      type: 'blog',
      title: 'Meal Prep Mastery: 20 Recipes for Busy Professionals',
      description: `Save time and eat healthy with these meal prep recipes designed for busy schedules. Includes shopping lists and prep schedules.\n\nRecipe categories:\n• Quick breakfast options\n• Lunch containers\n• Dinner solutions`,
      featuredImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=225&fit=crop',
      creator: {
        name: 'Lisa Wong',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
        followers: '76K',
        isVerified: false
      },
      views: 198000,
      likes: 8900,
      comments: 567,
      shares: 345,
      engagement: 32,
      earnAmount: 80,
      timeAgo: '4 days ago',
      tags: ['cooking', 'mealprep', 'healthy', 'recipes'],
      category: 'Food & Cooking',
      isNew: false,
      isLiked: true
    }
  ];

  const handleFilterChange = (newFilters) => {
    setActiveFilters(newFilters);
  };

  const handleLike = (contentId, isLiked) => {
    console.log(`Content ${contentId} ${isLiked ? 'liked' : 'unliked'}`);
  };

  const handleShare = (contentId) => {
    console.log(`Sharing content ${contentId}`);
  };

  const handleEarn = (contentId, amount) => {
    setXyCoins(prev => prev + amount);
    setShowEarningNotification(true);
    setTimeout(() => setShowEarningNotification(false), 3000);
    console.log(`Earned ${amount} XY Coins from content ${contentId}`);
  };

  const handleTopicClick = (topic) => {
    setActiveFilters(prev => ({ ...prev, search: topic?.hashtag }));
  };

  useEffect(() => {
    // Simulate real-time coin earning
    const interval = setInterval(() => {
      setXyCoins(prev => prev + Math.floor(Math.random() * 3));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Community Content Hub - EconoSocial Hub</title>
        <meta name="description" content="Discover trending content, connect with creators, and earn XY Coins through community engagement on EconoSocial Hub." />
      </Helmet>
      <Header />
      {/* Earning Notification */}
      {showEarningNotification && (
        <div className="fixed top-20 right-4 z-50 bg-accent text-accent-foreground px-4 py-2 rounded-lg shadow-lg animate-slide-up">
          <div className="flex items-center space-x-2">
            <Icon name="Coins" size={16} />
            <span className="font-medium">XY Coins earned!</span>
          </div>
        </div>
      )}
      <main className="pt-16">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  Community Content Hub
                </h1>
                <p className="text-lg text-muted-foreground">
                  Discover trending content, connect with creators, and earn XY Coins through engagement
                </p>
              </div>
              
              {/* Quick Stats */}
              <div className="flex items-center space-x-6 mt-4 lg:mt-0">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">{xyCoins?.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">Your XY Coins</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">Live</p>
                  <p className="text-sm text-muted-foreground">Community</p>
                </div>
              </div>
            </div>

            {/* Community Stats */}
            <CommunityStats stats={communityStats} />
          </div>

          {/* Featured Content */}
          <FeaturedContent featuredItems={featuredContent} />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-3">
              {/* Content Filters */}
              <ContentFilters 
                onFilterChange={handleFilterChange}
                activeFilters={activeFilters}
              />

              {/* Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contentData?.map((content) => (
                  <ContentCard
                    key={content?.id}
                    content={content}
                    onLike={handleLike}
                    onShare={handleShare}
                    onEarn={handleEarn}
                  />
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  <Icon name="RefreshCw" size={18} className="mr-2" />
                  Load More Content
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Creator Spotlight */}
              <CreatorSpotlight creators={topCreators} />

              {/* Trending Topics */}
              <TrendingTopics 
                topics={trendingTopics}
                onTopicClick={handleTopicClick}
              />

              {/* Quick Actions */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button variant="outline" fullWidth iconName="Video" iconPosition="left">
                    Create Video
                  </Button>
                  <Button variant="outline" fullWidth iconName="FileText" iconPosition="left">
                    Write Blog Post
                  </Button>
                  <Button variant="outline" fullWidth iconName="MessageSquare" iconPosition="left">
                    Start Discussion
                  </Button>
                  <Button variant="secondary" fullWidth iconName="Users" iconPosition="left">
                    Join Community
                  </Button>
                </div>
              </div>

              {/* Earning Tips */}
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 border border-accent/20 rounded-lg p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Icon name="Lightbulb" size={20} className="text-accent" />
                  <h3 className="font-semibold text-foreground">Earning Tips</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Engage with content daily to maximize earnings</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Share quality content to earn referral bonuses</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Complete weekly challenges for extra rewards</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span>Follow top creators for exclusive opportunities</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CommunityContentHub;