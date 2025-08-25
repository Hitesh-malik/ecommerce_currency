import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import ProfileOverview from './components/ProfileOverview';
import ActivityTimeline from './components/ActivityTimeline';
import SocialConnections from './components/SocialConnections';
import AchievementsGallery from './components/AchievementsGallery';
import OrderManagement from './components/OrderManagement';
import PreferenceSettings from './components/PreferenceSettings';
import ReputationSystem from './components/ReputationSystem';
import Icon from '../../components/AppIcon';

const SocialAccountCenter = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [preferences, setPreferences] = useState({
    privacy: {
      profileVisibility: 'public',
      showEarnings: true,
      showPurchases: false,
      allowMessages: 'followers'
    },
    notifications: {
      push: true,
      email: true,
      orders: true,
      earnings: true
    },
    content: {
      algorithm: 'personalized',
      adultContent: false,
      autoplay: true
    },
    earning: {
      notifications: 'all',
      autoInvest: false,
      referrals: true
    }
  });

  // Mock user data
  const userData = {
    id: 1,
    name: "Sarah Chen",
    username: "sarahcreates",
    email: "sarah.chen@email.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
    bio: "Content creator passionate about sustainable fashion and lifestyle. Sharing authentic reviews and style inspiration.",
    location: "San Francisco, CA",
    isVerified: true,
    joinDate: "March 2023"
  };

  const userStats = {
    followers: 12847,
    following: 342,
    contentCount: 156,
    totalEarnings: 8924,
    reputation: 847,
    totalOrders: 23,
    achievementsUnlocked: 12
  };

  // Mock activities data
  const activitiesData = [
    {
      id: 1,
      type: 'earning',
      title: 'XY Coins Earned',
      description: 'Earned 150 XY Coins from video views and engagement',
      timestamp: new Date(Date.now() - 3600000),
      details: { amount: '150 XY Coins', views: '2.3K' }
    },
    {
      id: 2,
      type: 'content',
      title: 'New Video Published',
      description: 'Uploaded "Sustainable Fashion Haul - Spring 2024"',
      timestamp: new Date(Date.now() - 7200000),
      thumbnail: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      details: { views: '1.2K', likes: '89' }
    },
    {
      id: 3,
      type: 'purchase',
      title: 'Order Completed',
      description: 'Purchased 3 items from EcoStyle Collection',
      timestamp: new Date(Date.now() - 14400000),
      details: { amount: '$127.50' }
    },
    {
      id: 4,
      type: 'social',
      title: 'New Followers',
      description: 'Gained 23 new followers this week',
      timestamp: new Date(Date.now() - 86400000),
      details: { followers: '23' }
    },
    {
      id: 5,
      type: 'achievement',
      title: 'Achievement Unlocked',
      description: 'Earned "Content Creator" badge for 100+ uploads',
      timestamp: new Date(Date.now() - 172800000)
    }
  ];

  // Mock connections data
  const connectionsData = {
    followers: [
      {
        id: 1,
        name: "Emma Wilson",
        username: "emmastyle",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
        followers: { count: 5420 },
        mutualFollowers: 12,
        isVerified: true,
        isOnline: true,
        isFollowing: false
      },
      {
        id: 2,
        name: "Alex Rodriguez",
        username: "alexcreates",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
        followers: { count: 2180 },
        mutualFollowers: 8,
        isVerified: false,
        isOnline: false,
        isFollowing: true
      }
    ],
    following: [
      {
        id: 3,
        name: "Maya Patel",
        username: "mayafashion",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
        followers: { count: 15600 },
        mutualFollowers: 25,
        isVerified: true,
        isOnline: true,
        isFollowing: true
      }
    ],
    collaborators: [
      {
        id: 4,
        name: "Green Living Co",
        username: "greenliving",
        avatar: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop",
        followers: { count: 45200 },
        mutualFollowers: 156,
        isVerified: true,
        isOnline: false,
        isFollowing: true
      }
    ]
  };

  // Mock achievements data
  const achievementsData = [
    {
      id: 1,
      title: "First Upload",
      description: "Upload your first video to the platform",
      category: "creator",
      type: "milestone",
      rarity: "common",
      unlocked: true,
      unlockedDate: "Mar 15, 2023",
      progress: 100
    },
    {
      id: 2,
      title: "Earning Milestone",
      description: "Earn your first 1,000 XY Coins",
      category: "earning",
      type: "earning",
      rarity: "rare",
      unlocked: true,
      unlockedDate: "Apr 22, 2023",
      progress: 100
    },
    {
      id: 3,
      title: "Community Builder",
      description: "Reach 10,000 followers",
      category: "community",
      type: "community",
      rarity: "epic",
      unlocked: true,
      unlockedDate: "Nov 8, 2024",
      progress: 100
    },
    {
      id: 4,
      title: "Shopping Enthusiast",
      description: "Complete 50 purchases through the platform",
      category: "shopping",
      type: "shopping",
      rarity: "rare",
      unlocked: false,
      progress: 46
    },
    {
      id: 5,
      title: "Content Master",
      description: "Upload 200 videos",
      category: "creator",
      type: "creator",
      rarity: "legendary",
      unlocked: false,
      progress: 78
    }
  ];

  // Mock orders data
  const ordersData = [
    {
      id: "ORD-2024-001",
      date: "Dec 18, 2024",
      status: "delivered",
      total: "127.50",
      xyCoinsEarned: 25,
      items: [
        {
          name: "Organic Cotton T-Shirt",
          image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
          quantity: 2,
          price: "29.99"
        },
        {
          name: "Sustainable Jeans",
          image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
          quantity: 1,
          price: "67.52"
        }
      ],
      shippingAddress: {
        name: "Sarah Chen",
        street: "123 Green Street",
        city: "San Francisco",
        state: "CA",
        zip: "94102"
      },
      trackingNumber: "1Z999AA1234567890",
      relatedContent: {
        title: "Sustainable Fashion Haul - Winter 2024"
      }
    },
    {
      id: "ORD-2024-002",
      date: "Dec 10, 2024",
      status: "shipped",
      total: "89.99",
      xyCoinsEarned: 18,
      items: [
        {
          name: "Eco-Friendly Water Bottle",
          image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
          quantity: 1,
          price: "24.99"
        },
        {
          name: "Bamboo Phone Case",
          image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop",
          quantity: 1,
          price: "65.00"
        }
      ],
      shippingAddress: {
        name: "Sarah Chen",
        street: "123 Green Street",
        city: "San Francisco",
        state: "CA",
        zip: "94102"
      },
      trackingNumber: "1Z999AA1234567891"
    }
  ];

  // Mock reputation data
  const reputationData = {
    score: 847,
    factors: [
      { name: "Content Quality", points: 95, icon: "Video", color: "var(--color-secondary)" },
      { name: "Community Engagement", points: 88, icon: "Users", color: "var(--color-success)" },
      { name: "Purchase History", points: 76, icon: "ShoppingBag", color: "var(--color-primary)" },
      { name: "Earning Consistency", points: 82, icon: "Coins", color: "var(--color-accent)" }
    ],
    verifications: [
      { name: "Email Address", verified: true },
      { name: "Phone Number", verified: true },
      { name: "Identity Document", verified: true },
      { name: "Payment Method", verified: false }
    ],
    recentReviews: [
      {
        rating: 5,
        comment: "Great content creator with authentic reviews!",
        reviewer: "Emma W.",
        date: "2 days ago"
      },
      {
        rating: 4,
        comment: "Helpful product recommendations and honest opinions.",
        reviewer: "Alex R.",
        date: "1 week ago"
      }
    ],
    benefits: [
      "Priority customer support",
      "Early access to new features",
      "Higher earning rates",
      "Verified creator badge",
      "Advanced analytics",
      "Collaboration opportunities"
    ]
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'User' },
    { id: 'activity', label: 'Activity', icon: 'Activity' },
    { id: 'social', label: 'Social', icon: 'Users' },
    { id: 'achievements', label: 'Achievements', icon: 'Award' },
    { id: 'orders', label: 'Orders', icon: 'Package' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
    { id: 'reputation', label: 'Reputation', icon: 'Shield' }
  ];

  const handleUpdatePreferences = (newPreferences) => {
    setPreferences(newPreferences);
    console.log('Preferences updated:', newPreferences);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <ProfileOverview user={userData} stats={userStats} />;
      case 'activity':
        return <ActivityTimeline activities={activitiesData} />;
      case 'social':
        return <SocialConnections connections={connectionsData} />;
      case 'achievements':
        return <AchievementsGallery achievements={achievementsData} />;
      case 'orders':
        return <OrderManagement orders={ordersData} />;
      case 'settings':
        return <PreferenceSettings preferences={preferences} onUpdatePreferences={handleUpdatePreferences} />;
      case 'reputation':
        return <ReputationSystem reputation={reputationData} />;
      default:
        return <ProfileOverview user={userData} stats={userStats} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Account Center</h1>
            <p className="text-muted-foreground">
              Manage your profile, track your activity, and customize your experience
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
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

export default SocialAccountCenter;