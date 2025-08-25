import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [xyCoins, setXyCoins] = useState(1250);
  const [showCoinAnimation, setShowCoinAnimation] = useState(false);
  const [liveStats, setLiveStats] = useState({
    activeUsers: 28540,
    totalEarned: 4567890,
    contentCreated: 156780
  });

  // Hero slides data
  const heroSlides = [
    {
      id: 1,
      title: "Social Commerce Revolution",
      subtitle: "Shop, Create, Earn & Connect",
      description: "Transform your social experience into earning opportunities. Discover products, create content, and get rewarded for every interaction.",
      backgroundImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1920&h=1080&fit=crop",
      cta: "Start Earning Today",
      coinReward: 100,
      link: "/xy-coin-ecosystem-center"
    },
    {
      id: 2,
      title: "Create & Get Discovered",
      subtitle: "Your Content, Your Revenue",
      description: "Join thousands of creators earning real money through engaging content. Share your passion and build your community.",
      backgroundImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&h=1080&fit=crop",
      cta: "Join Creator Studio",
      coinReward: 150,
      link: "/creator-studio-dashboard"
    },
    {
      id: 3,
      title: "Shop Social, Shop Smart",
      subtitle: "Video-First Shopping Experience",
      description: "Discover products through engaging video content. Shop while you watch and earn XY Coins with every purchase.",
      backgroundImage: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1920&h=1080&fit=crop",
      cta: "Explore Marketplace",
      coinReward: 75,
      link: "/integrated-shop-experience"
    }
  ];

  // Featured sections data
  const featuredSections = [
    {
      id: 'community',
      title: 'Community Content Hub',
      description: 'Discover trending content, connect with creators, and earn rewards through engagement.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      stats: { users: '25K+', content: '500+', earnings: '2.5M' },
      link: '/community-content-hub',
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 'creator',
      title: 'Creator Studio',
      description: 'Professional tools for content creation, analytics, and monetization opportunities.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      stats: { creators: '15K+', videos: '1.2M', revenue: '$5.8M' },
      link: '/creator-studio-dashboard',
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 'shopping',
      title: 'Social Shopping',
      description: 'Shop through video content and discover products recommended by your favorite creators.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      stats: { products: '50K+', sales: '850K', savings: '$12M' },
      link: '/integrated-shop-experience',
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'coins',
      title: 'XY Coin Ecosystem',
      description: 'Earn, spend, and grow your digital currency through platform activities and achievements.',
      image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&h=400&fit=crop',
      stats: { coins: '100M+', users: '45K+', rewards: '2.8M' },
      link: '/xy-coin-ecosystem-center',
      color: 'from-yellow-500 to-orange-600'
    }
  ];

  // Live video content preview
  const liveContent = [
    {
      id: 'live-1',
      title: 'Tech Setup Review - RTX 4090 Build',
      creator: 'Alex Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      viewers: 1250,
      thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
      category: 'Tech',
      isLive: true
    },
    {
      id: 'live-2',
      title: 'Summer Fashion Haul & Try-On',
      creator: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      viewers: 890,
      thumbnail: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=225&fit=crop',
      category: 'Fashion',
      isLive: true
    },
    {
      id: 'trending-1',
      title: 'DIY Smart Home Setup Under $200',
      creator: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      views: '245K',
      thumbnail: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=225&fit=crop',
      category: 'DIY',
      isLive: false
    }
  ];

  // Interactive features
  const interactiveFeatures = [
    {
      icon: 'Video',
      title: 'Interactive Videos',
      description: 'Shop directly from videos with clickable product tags'
    },
    {
      icon: 'Coins',
      title: 'Earn While You Browse',
      description: 'Get XY Coins for every interaction and purchase'
    },
    {
      icon: 'Users',
      title: 'Social Discovery',
      description: 'Find products through trusted community recommendations'
    },
    {
      icon: 'TrendingUp',
      title: 'Real-time Trends',
      description: 'Stay updated with the latest trending products and creators'
    }
  ];

  // Auto-slide hero content
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides?.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroSlides?.length]);

  // Live stats animation
  useEffect(() => {
    const statsInterval = setInterval(() => {
      setLiveStats(prev => ({
        activeUsers: prev?.activeUsers + Math.floor(Math.random() * 10),
        totalEarned: prev?.totalEarned + Math.floor(Math.random() * 100),
        contentCreated: prev?.contentCreated + Math.floor(Math.random() * 5)
      }));
    }, 3000);
    return () => clearInterval(statsInterval);
  }, []);

  // Coin earning simulation
  useEffect(() => {
    const coinInterval = setInterval(() => {
      const earnAmount = Math.floor(Math.random() * 5) + 1;
      setXyCoins(prev => prev + earnAmount);
      setShowCoinAnimation(true);
      setTimeout(() => setShowCoinAnimation(false), 1000);
    }, 15000);
    return () => clearInterval(coinInterval);
  }, []);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  const handleEarnCoins = (amount) => {
    setXyCoins(prev => prev + amount);
    setShowCoinAnimation(true);
    setTimeout(() => setShowCoinAnimation(false), 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>EconoSocial Hub - Shop, Create, Earn & Connect</title>
        <meta name="description" content="Transform your social experience into earning opportunities. Discover products, create content, and get rewarded for every interaction on EconoSocial Hub." />
      </Helmet>
      <Header />
      {/* Floating XY Coins Display */}
      <motion.div
        className="fixed top-20 right-4 z-50 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-full shadow-lg"
        animate={{
          scale: showCoinAnimation ? [1, 1.2, 1] : 1,
          y: showCoinAnimation ? [0, -10, 0] : 0
        }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center space-x-2">
          <Icon name="Coins" size={20} />
          <span className="font-bold">{xyCoins?.toLocaleString()}</span>
        </div>
      </motion.div>
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-screen overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${heroSlides?.[currentSlide]?.backgroundImage})` }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-50" />
              
              <div className="relative z-10 h-full flex items-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-4xl">
                    <motion.h1 
                      className="text-5xl lg:text-7xl font-bold text-white mb-4"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                    >
                      {heroSlides?.[currentSlide]?.title}
                    </motion.h1>
                    
                    <motion.h2 
                      className="text-2xl lg:text-3xl text-yellow-400 font-semibold mb-6"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                    >
                      {heroSlides?.[currentSlide]?.subtitle}
                    </motion.h2>
                    
                    <motion.p 
                      className="text-xl text-gray-200 mb-8 max-w-2xl"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.8 }}
                    >
                      {heroSlides?.[currentSlide]?.description}
                    </motion.p>
                    
                    <motion.div
                      className="flex flex-col sm:flex-row gap-4"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.9, duration: 0.8 }}
                    >
                      <Link to={heroSlides?.[currentSlide]?.link}>
                        <Button 
                          size="lg" 
                          className="text-lg px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                          onClick={() => handleEarnCoins(heroSlides?.[currentSlide]?.coinReward)}
                        >
                          {heroSlides?.[currentSlide]?.cta}
                          <Icon name="ArrowRight" size={20} className="ml-2" />
                        </Button>
                      </Link>
                      
                      <div className="flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-6 py-3">
                        <Icon name="Gift" size={24} className="text-yellow-400 mr-2" />
                        <span className="text-white font-semibold">
                          Earn {heroSlides?.[currentSlide]?.coinReward} XY Coins
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
            <div className="flex space-x-3">
              {heroSlides?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleSlideChange(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'bg-white scale-125' :'bg-white bg-opacity-50 hover:bg-opacity-75'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Live Stats Banner */}
        <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 py-8">
          <div className="container mx-auto px-4">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div>
                <motion.div 
                  className="text-4xl font-bold mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {liveStats?.activeUsers?.toLocaleString()}
                </motion.div>
                <div className="text-lg opacity-90">Active Users Online</div>
              </div>
              
              <div>
                <motion.div 
                  className="text-4xl font-bold mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  ${liveStats?.totalEarned?.toLocaleString()}
                </motion.div>
                <div className="text-lg opacity-90">Total Earned by Community</div>
              </div>
              
              <div>
                <motion.div 
                  className="text-4xl font-bold mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  {liveStats?.contentCreated?.toLocaleString()}
                </motion.div>
                <div className="text-lg opacity-90">Content Created Today</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Interactive Features */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Interactive Shopping Experience
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the future of social commerce with our innovative features that make shopping fun, rewarding, and social
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {interactiveFeatures?.map((feature, index) => (
                <motion.div
                  key={feature?.title}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon name={feature?.icon} size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{feature?.title}</h3>
                    <p className="text-gray-600">{feature?.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Live & Trending Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Live & Trending Content
              </h2>
              <p className="text-xl text-gray-600">
                Watch live creators and discover trending content that's earning rewards right now
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {liveContent?.map((content, index) => (
                <motion.div
                  key={content?.id}
                  className="relative bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="relative">
                    <img 
                      src={content?.thumbnail} 
                      alt={content?.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {content?.isLive && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                        <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
                        LIVE
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                      {content?.isLive ? `${content?.viewers} watching` : `${content?.views} views`}
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                      {content?.title}
                    </h3>
                    
                    <div className="flex items-center space-x-3">
                      <img 
                        src={content?.avatar} 
                        alt={content?.creator}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{content?.creator}</p>
                        <p className="text-sm text-gray-500">{content?.category}</p>
                      </div>
                      {content?.isLive && (
                        <motion.div 
                          className="text-red-500"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          <Icon name="Play" size={20} />
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Sections */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Explore Platform Features
              </h2>
              <p className="text-xl text-gray-600">
                Discover all the ways to earn, create, and connect on EconoSocial Hub
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredSections?.map((section, index) => (
                <motion.div
                  key={section?.id}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Link to={section?.link}>
                    <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                      <div className="relative h-64 overflow-hidden">
                        <img 
                          src={section?.image} 
                          alt={section?.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${section?.color} opacity-80`} />
                        
                        <div className="absolute top-4 left-4 right-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-2xl font-bold text-white mb-2">
                                {section?.title}
                              </h3>
                              <p className="text-white opacity-90 text-sm">
                                {section?.description}
                              </p>
                            </div>
                            <motion.div 
                              className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-2"
                              whileHover={{ rotate: 360 }}
                              transition={{ duration: 0.5 }}
                            >
                              <Icon name="ArrowRight" size={20} className="text-white" />
                            </motion.div>
                          </div>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex justify-between text-white text-sm">
                            {Object.entries(section?.stats)?.map(([key, value]) => (
                              <div key={key} className="text-center">
                                <div className="font-bold text-lg">{value}</div>
                                <div className="opacity-75 capitalize">{key}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* XY Coin Promotion */}
        <section className="py-16 bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-500">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center text-white"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="w-32 h-32 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-8"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Icon name="Coins" size={64} className="text-white" />
              </motion.div>

              <h2 className="text-5xl font-bold mb-6">
                Start Earning XY Coins Today!
              </h2>
              
              <p className="text-2xl mb-8 max-w-3xl mx-auto opacity-90">
                Join millions of users earning real rewards for shopping, creating, and engaging with content
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/xy-coin-ecosystem-center">
                  <Button 
                    size="lg" 
                    className="text-xl px-10 py-5 bg-white text-orange-600 hover:bg-gray-100 font-bold"
                    onClick={() => handleEarnCoins(200)}
                  >
                    Claim 200 Free XY Coins
                    <Icon name="Gift" size={24} className="ml-3" />
                  </Button>
                </Link>
                
                <div className="text-white text-lg">
                  Limited time offer - No purchase required!
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="ShoppingBag" size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Shop & Earn</h3>
                  <p className="opacity-90">Get XY Coins with every purchase</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Video" size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Create & Profit</h3>
                  <p className="opacity-90">Monetize your content creation</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Users" size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Engage & Grow</h3>
                  <p className="opacity-90">Build your community rewards</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gray-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Ready to Transform Your Social Experience?
              </h2>
              
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Join the social commerce revolution where every interaction has value. 
                Start earning, creating, and connecting today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/social-account-center">
                  <Button 
                    size="lg" 
                    className="text-lg px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    Create Account
                    <Icon name="UserPlus" size={20} className="ml-2" />
                  </Button>
                </Link>
                
                <Link to="/community-content-hub">
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-gray-900"
                  >
                    Explore Community
                    <Icon name="Compass" size={20} className="ml-2" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;