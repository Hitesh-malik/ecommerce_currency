import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const VideoFeed = ({ videos, isOpen, onClose, currentVideoIndex, onVideoChange }) => {
  const [currentIndex, setCurrentIndex] = useState(currentVideoIndex || 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [watchTime, setWatchTime] = useState(0);
  const [earnedCoins, setEarnedCoins] = useState(0);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (isOpen && currentVideoIndex !== undefined) {
      setCurrentIndex(currentVideoIndex);
    }
  }, [isOpen, currentVideoIndex]);

  useEffect(() => {
    let interval;
    if (isPlaying && isOpen) {
      interval = setInterval(() => {
        setWatchTime(prev => {
          const newTime = prev + 1;
          // Earn 1 XY Coin every 10 seconds of watching
          if (newTime % 10 === 0) {
            setEarnedCoins(prevCoins => prevCoins + 1);
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isOpen]);

  const handlePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : videos?.length - 1;
    setCurrentIndex(newIndex);
    onVideoChange?.(newIndex);
    resetWatchStats();
  };

  const handleNext = () => {
    const newIndex = currentIndex < videos?.length - 1 ? currentIndex + 1 : 0;
    setCurrentIndex(newIndex);
    onVideoChange?.(newIndex);
    resetWatchStats();
  };

  const resetWatchStats = () => {
    setWatchTime(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLike = () => {
    // Simulate like action and earn bonus coins
    setEarnedCoins(prev => prev + 2);
  };

  const handleComment = () => {
    // Simulate comment action and earn bonus coins
    setEarnedCoins(prev => prev + 5);
  };

  if (!isOpen || !videos?.length) return null;

  const currentVideo = videos?.[currentIndex];

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
      >
        <Icon name="X" size={20} color="white" />
      </button>
      {/* Earning Display */}
      <div className="absolute top-4 left-4 z-10 bg-accent/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2">
        <Icon name="Coins" size={16} color="white" />
        <span className="text-white font-medium">+{earnedCoins} XY</span>
        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
      </div>
      {/* Watch Time */}
      <div className="absolute top-16 left-4 z-10 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
        <span className="text-white text-sm">{Math.floor(watchTime / 60)}:{(watchTime % 60)?.toString()?.padStart(2, '0')}</span>
      </div>
      {/* Video Container */}
      <div ref={containerRef} className="relative w-full h-full max-w-md mx-auto bg-black">
        {/* Video Placeholder */}
        <div className="relative w-full h-full flex items-center justify-center bg-gray-900">
          <Image
            src={currentVideo?.thumbnail}
            alt={`Video by ${currentVideo?.creator}`}
            className="w-full h-full object-cover"
          />
          
          {/* Play/Pause Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="w-20 h-20 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <Icon 
                name={isPlaying ? "Pause" : "Play"} 
                size={32} 
                color="white" 
                className={isPlaying ? "" : "ml-1"}
              />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-20 left-4 right-4">
            <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-1000"
                style={{ width: `${Math.min((watchTime / 60) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Video Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <div className="flex items-end justify-between">
            {/* Creator Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                <div>
                  <p className="text-white font-medium text-sm">{currentVideo?.creator}</p>
                  <div className="flex items-center space-x-2 text-xs text-white/70">
                    <span>{currentVideo?.views} views</span>
                    <span>•</span>
                    <span>Earned ${currentVideo?.earnings}</span>
                  </div>
                </div>
              </div>
              <p className="text-white text-sm mb-3 line-clamp-2">{currentVideo?.description}</p>
              
              {/* Product Info */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden">
                  <Image
                    src={currentVideo?.product?.image}
                    alt={currentVideo?.product?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{currentVideo?.product?.name}</p>
                  <p className="text-accent font-bold">${currentVideo?.product?.price}</p>
                </div>
                <Button
                  variant="default"
                  size="sm"
                  iconName="ShoppingCart"
                  className="bg-white text-black hover:bg-white/90"
                >
                  Buy
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col space-y-4 ml-4">
              <button
                onClick={handleLike}
                className="flex flex-col items-center space-y-1 text-white hover:text-accent transition-colors"
              >
                <div className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
                  <Icon name="Heart" size={20} />
                </div>
                <span className="text-xs">{currentVideo?.likes}</span>
              </button>

              <button
                onClick={handleComment}
                className="flex flex-col items-center space-y-1 text-white hover:text-accent transition-colors"
              >
                <div className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
                  <Icon name="MessageCircle" size={20} />
                </div>
                <span className="text-xs">{currentVideo?.comments}</span>
              </button>

              <button className="flex flex-col items-center space-y-1 text-white hover:text-accent transition-colors">
                <div className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
                  <Icon name="Share2" size={20} />
                </div>
                <span className="text-xs">Share</span>
              </button>

              <button className="flex flex-col items-center space-y-1 text-white hover:text-accent transition-colors">
                <div className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center">
                  <Icon name="Bookmark" size={20} />
                </div>
                <span className="text-xs">Save</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={handlePrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
        >
          <Icon name="ChevronUp" size={24} color="white" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center transition-colors"
        >
          <Icon name="ChevronDown" size={24} color="white" />
        </button>
      </div>
      {/* Video Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
        <span className="text-white text-sm">{currentIndex + 1} / {videos?.length}</span>
      </div>
    </div>
  );
};

export default VideoFeed;