import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedContent = ({ featuredItems }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredItems?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredItems?.length) % featuredItems?.length);
  };

  const currentItem = featuredItems?.[currentSlide];

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden mb-6">
      {/* Featured Content Carousel */}
      <div className="relative">
        <div className="aspect-[16/9] lg:aspect-[21/9] relative overflow-hidden">
          <Image 
            src={currentItem?.backgroundImage} 
            alt={currentItem?.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          
          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6">
              <div className="max-w-2xl">
                {/* Category Badge */}
                <div className="flex items-center space-x-2 mb-4">
                  <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                  <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm">
                    {currentItem?.category}
                  </span>
                </div>

                {/* Title */}
                <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  {currentItem?.title}
                </h1>

                {/* Description */}
                <p className="text-lg text-white/90 mb-6 leading-relaxed">
                  {currentItem?.description}
                </p>

                {/* Creator Info */}
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center space-x-3">
                    <Image 
                      src={currentItem?.creator?.avatar} 
                      alt={currentItem?.creator?.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                    />
                    <div>
                      <p className="font-semibold text-white">{currentItem?.creator?.name}</p>
                      <p className="text-sm text-white/70">{currentItem?.creator?.followers} followers</p>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="hidden sm:flex items-center space-x-6 text-white/80">
                    <span className="flex items-center space-x-1">
                      <Icon name="Eye" size={16} />
                      <span>{currentItem?.views}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Heart" size={16} />
                      <span>{currentItem?.likes}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Coins" size={16} color="var(--color-accent)" />
                      <span className="text-accent font-medium">{currentItem?.earnPotential} XY</span>
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <Link to={`/content/${currentItem?.id}`}>
                    <Button variant="default" size="lg">
                      <Icon name="Play" size={18} className="mr-2" />
                      Watch Now
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                    <Icon name="Coins" size={18} className="mr-2" />
                    Earn {currentItem?.earnPotential} XY
                  </Button>
                  <Button variant="ghost" size="lg" className="text-white hover:bg-white/10">
                    <Icon name="Share2" size={18} className="mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <Icon name="ChevronLeft" size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <Icon name="ChevronRight" size={24} />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {featuredItems?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      {/* Featured Content Grid */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground">More Featured Content</h2>
          <Link to="/featured">
            <Button variant="ghost" size="sm">
              View All
              <Icon name="ArrowRight" size={16} className="ml-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredItems?.slice(1, 4)?.map((item) => (
            <Link key={item?.id} to={`/content/${item?.id}`} className="group">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                <Image 
                  src={item?.thumbnail} 
                  alt={item?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                    <Icon name="Play" size={20} className="text-primary ml-1" />
                  </div>
                </div>
                <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                  Featured
                </div>
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-1">
                {item?.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item?.creator?.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedContent;