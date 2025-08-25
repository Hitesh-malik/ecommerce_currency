import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onAddToCart, onWatchVideo }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const handleVideoClick = () => {
    setIsVideoPlaying(!isVideoPlaying);
    onWatchVideo(product?.id);
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 group">
      {/* Video/Image Section */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {product?.featuredVideo && !isVideoPlaying ? (
          <div className="relative w-full h-full">
            <Image
              src={product?.featuredVideo?.thumbnail}
              alt={`${product?.name} video thumbnail`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleVideoClick}
                className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <Icon name="Play" size={24} className="text-primary ml-1" />
              </button>
            </div>
            {/* Creator Badge */}
            <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
              <span className="text-white text-xs font-medium">{product?.featuredVideo?.creator}</span>
            </div>
            {/* Earnings Badge */}
            <div className="absolute top-3 right-3 bg-accent/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
              <Icon name="Coins" size={12} color="white" />
              <span className="text-white text-xs font-medium">{product?.featuredVideo?.earnings}</span>
            </div>
          </div>
        ) : (
          <Image
            src={product?.image}
            alt={product?.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        )}
        
        {/* Quick Actions */}
        <div className="absolute bottom-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <Icon name="Heart" size={16} className="text-muted-foreground" />
          </button>
          <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <Icon name="Share2" size={16} className="text-muted-foreground" />
          </button>
        </div>
      </div>
      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground line-clamp-2 flex-1">{product?.name}</h3>
          <div className="ml-2 flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-accent fill-current" />
            <span className="text-sm font-medium text-foreground">{product?.rating}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product?.description}</p>

        {/* Community Stats */}
        <div className="flex items-center space-x-4 mb-3 text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Video" size={12} />
            <span>{product?.videoCount} videos</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="MessageCircle" size={12} />
            <span>{product?.reviewCount} reviews</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={12} />
            <span>{product?.purchaseCount} bought</span>
          </div>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-foreground">${product?.price}</span>
            {product?.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">${product?.originalPrice}</span>
            )}
          </div>
          <Button
            variant="default"
            size="sm"
            iconName="ShoppingCart"
            iconPosition="left"
            onClick={() => onAddToCart(product)}
            className="px-3"
          >
            Add
          </Button>
        </div>

        {/* XY Coin Earning Potential */}
        {product?.earnPotential && (
          <div className="mt-3 p-2 bg-accent/10 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Icon name="Coins" size={14} className="text-accent" />
              <span className="text-xs font-medium text-accent">Earn up to {product?.earnPotential} XY</span>
            </div>
            <span className="text-xs text-muted-foreground">Watch & Review</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;