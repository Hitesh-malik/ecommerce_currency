import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import EarningsOverview from './components/EarningsOverview';
import VideoUploadInterface from './components/VideoUploadInterface';
import ContentLibrary from './components/ContentLibrary';
import AnalyticsSection from './components/AnalyticsSection';
import OptimizationSuggestions from './components/OptimizationSuggestions';
import ReferralTracking from './components/ReferralTracking';
import MonetizationCenter from './components/MonetizationCenter';
import CreatorVerification from './components/CreatorVerification';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CreatorStudioDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [xyCoins, setXyCoins] = useState(12847);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  const mockVideos = [
    {
      id: 1,
      title: "iPhone 15 Pro Max Review - Is It Worth The Upgrade?",
      thumbnail: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
      duration: "12:34",
      views: 45230,
      engagementRate: 8.5,
      earnings: 1250,
      referrals: 23,
      uploadDate: "2025-01-20",
      status: "published"
    },
    {
      id: 2,
      title: "Best Budget Smartphones Under $300 in 2025",
      thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      duration: "8:45",
      views: 28940,
      engagementRate: 12.3,
      earnings: 890,
      referrals: 18,
      uploadDate: "2025-01-18",
      status: "published"
    },
    {
      id: 3,
      title: "Wireless Earbuds Comparison - AirPods vs Galaxy Buds",
      thumbnail: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
      duration: "15:22",
      views: 67120,
      engagementRate: 9.8,
      earnings: 1680,
      referrals: 31,
      uploadDate: "2025-01-15",
      status: "published"
    },
    {
      id: 4,
      title: "Gaming Setup Tour 2025 - My Complete Battlestation",
      thumbnail: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400",
      duration: "10:18",
      views: 15670,
      engagementRate: 15.2,
      earnings: 420,
      referrals: 12,
      uploadDate: "2025-01-12",
      status: "draft"
    },
    {
      id: 5,
      title: "Smart Home Gadgets That Actually Work",
      thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
      duration: "9:56",
      views: 32450,
      engagementRate: 11.7,
      earnings: 980,
      referrals: 19,
      uploadDate: "2025-01-10",
      status: "published"
    },
    {
      id: 6,
      title: "Camera Gear for Content Creators - Budget vs Premium",
      thumbnail: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400",
      duration: "13:41",
      views: 41230,
      engagementRate: 10.4,
      earnings: 1150,
      referrals: 25,
      uploadDate: "2025-01-08",
      status: "processing"
    }
  ];

  const mockAnalyticsData = {
    totalViews: 230640,
    avgEngagement: 11.2,
    totalEarnings: 6370,
    referralConversions: 128,
    viewsOverTime: [
      { date: "Jan 1", views: 12000 },
      { date: "Jan 8", views: 18500 },
      { date: "Jan 15", views: 25300 },
      { date: "Jan 22", views: 31200 }
    ],
    ageDemographics: [
      { age: "18-24", percentage: 35 },
      { age: "25-34", percentage: 42 },
      { age: "35-44", percentage: 18 },
      { age: "45+", percentage: 5 }
    ],
    topLocations: [
      { country: "United States", percentage: 45 },
      { country: "United Kingdom", percentage: 18 },
      { country: "Canada", percentage: 12 },
      { country: "Australia", percentage: 8 },
      { country: "Germany", percentage: 7 }
    ],
    peakTimes: [
      { hour: "6 AM", engagement: 15 },
      { hour: "12 PM", engagement: 45 },
      { hour: "6 PM", engagement: 78 },
      { hour: "9 PM", engagement: 92 },
      { hour: "12 AM", engagement: 35 }
    ],
    topVideos: [
      { id: 3, title: "Wireless Earbuds Comparison", views: 67120, engagement: 9.8, earnings: 1680, growth: 25 },
      { id: 1, title: "iPhone 15 Pro Max Review", views: 45230, engagement: 8.5, earnings: 1250, growth: 18 },
      { id: 6, title: "Camera Gear for Content Creators", views: 41230, engagement: 10.4, earnings: 1150, growth: 15 }
    ],
    earningsBreakdown: [
      { name: "Video Views", value: 3200 },
      { name: "Product Referrals", value: 2100 },
      { name: "Engagement Bonus", value: 750 },
      { name: "Challenges", value: 320 }
    ],
    monthlyEarnings: [
      { month: "Oct", earnings: 4200 },
      { month: "Nov", earnings: 5100 },
      { month: "Dec", earnings: 5800 },
      { month: "Jan", earnings: 6370 }
    ]
  };

  const mockSuggestions = [
    {
      id: 1,
      type: "trending",
      title: "Review Trending Gaming Accessories",
      description: "Gaming peripherals are trending 45% higher this week. Consider reviewing popular gaming mice, keyboards, or headsets.",
      priority: "high",
      potentialIncrease: 35,
      confidence: 87,
      dataPoints: 1250,
      actionItems: [
        "Research top 5 gaming mice under $100",
        "Create comparison video format",
        "Include affiliate links in description"
      ]
    },
    {
      id: 2,
      type: "timing",
      title: "Optimize Posting Schedule",
      description: "Your audience is most active on Tuesdays and Thursdays at 7 PM EST. Adjust your upload schedule for maximum reach.",
      priority: "medium",
      potentialIncrease: 22,
      confidence: 92,
      dataPoints: 890,
      actionItems: [
        "Schedule uploads for Tuesday 7 PM EST",
        "Prepare content 24 hours in advance",
        "Use scheduling tools for consistency"
      ]
    },
    {
      id: 3,
      type: "content",
      title: "Add More Tutorial Content",
      description: "How-to videos in your niche have 40% higher engagement rates. Consider creating setup guides and tutorials.",
      priority: "medium",
      potentialIncrease: 28,
      confidence: 78,
      dataPoints: 650,
      actionItems: [
        "Plan 3 tutorial videos for next month",
        "Focus on beginner-friendly content",
        "Include step-by-step graphics"
      ]
    }
  ];

  const mockReferralData = {
    activeLinks: 12,
    conversionRate: 8.5,
    totalEarnings: 3420,
    earningsGrowth: 23,
    recentReferrals: [
      { id: 1, userName: "TechEnthusiast92", joinDate: "2025-01-22", earnings: 50, status: "Active" },
      { id: 2, userName: "GamerGirl2025", joinDate: "2025-01-21", earnings: 75, status: "Active" },
      { id: 3, userName: "PhotoPro", joinDate: "2025-01-20", earnings: 25, status: "Pending" }
    ],
    referralLinks: [
      {
        id: 1,
        name: "iPhone 15 Pro Max",
        description: "Latest iPhone review video",
        url: "https://econosocial.com/ref/tech-reviewer/iphone15",
        clicks: 1250,
        conversions: 89,
        conversionRate: 7.1,
        earnings: 890,
        status: "active"
      },
      {
        id: 2,
        name: "Gaming Setup Bundle",
        description: "Complete gaming setup recommendation",
        url: "https://econosocial.com/ref/tech-reviewer/gaming-setup",
        clicks: 890,
        conversions: 67,
        conversionRate: 7.5,
        earnings: 1250,
        status: "active"
      }
    ]
  };

  const mockMonetizationData = {
    totalEarnings: 12847,
    monthlyIncome: 2340,
    activeStreams: 6,
    conversionRate: 8.5,
    activeChallenges: [
      { id: 1, title: "Upload 5 Videos This Week", progress: 3, target: 5, reward: 100, timeLeft: "3 days" },
      { id: 2, title: "Reach 1000 Views", progress: 750, target: 1000, reward: 50, timeLeft: "5 days" },
      { id: 3, title: "Get 50 New Referrals", progress: 32, target: 50, reward: 200, timeLeft: "12 days" }
    ]
  };

  const mockVerificationData = {
    verificationLevel: "in-progress",
    completedSteps: 2,
    identityVerified: true,
    contentReviewed: true,
    guidelinesCompleted: false,
    expertiseBadges: ["Tech Reviewer", "Fitness Coach", "Beauty Guru"]
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'content', label: 'Content', icon: 'Video' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'monetization', label: 'Monetization', icon: 'DollarSign' },
    { id: 'verification', label: 'Verification', icon: 'Shield' }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleVideoUpload = (file) => {
    console.log('Video uploaded:', file?.name);
    // Handle video upload logic here
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'content':
        return (
          <div className="space-y-8">
            <VideoUploadInterface onVideoUpload={handleVideoUpload} />
            <ContentLibrary videos={mockVideos} />
          </div>
        );
      case 'analytics':
        return <AnalyticsSection analyticsData={mockAnalyticsData} />;
      case 'monetization':
        return <MonetizationCenter monetizationData={mockMonetizationData} />;
      case 'verification':
        return <CreatorVerification verificationData={mockVerificationData} />;
      default:
        return (
          <div className="space-y-8">
            <EarningsOverview 
              xyCoins={xyCoins}
              monthlyIncome={2340}
              projectedEarnings={2850}
              growthRate={23}
            />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <OptimizationSuggestions suggestions={mockSuggestions} />
              <ReferralTracking referralData={mockReferralData} />
            </div>
          </div>
        );
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading Creator Studio...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Creator Studio</h1>
              <p className="text-muted-foreground">
                Manage your content, track earnings, and grow your creator business
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 sm:mt-0">
              <div className="flex items-center space-x-2 px-4 py-2 bg-accent/10 rounded-lg">
                <Icon name="Coins" size={20} color="var(--color-accent)" />
                <span className="font-mono text-lg font-semibold text-accent">
                  {xyCoins?.toLocaleString()}
                </span>
                <span className="text-sm text-muted-foreground">XY Coins</span>
              </div>
              <Button variant="default" iconName="Plus" iconPosition="left">
                Create Content
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-border">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-3 rounded-t-lg transition-all duration-200 ${
                  activeTab === tab?.id
                    ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={tab?.icon} size={18} />
                <span className="font-medium">{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default CreatorStudioDashboard;